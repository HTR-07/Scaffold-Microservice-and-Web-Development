import { createProduct, listProducts } from "./products";
import { Elysia, t } from "elysia";
import { getCatalogProducts } from "./catalog";
import { authDemoRoutes } from "./auth";

const CatalogProductSchema = t.Object({
  id: t.String(),
  name: t.String(),
  priceSatang: t.Number({ minimum: 0 }),
  available: t.Boolean(),
});

const CatalogListSchema = t.Object({
  data: t.Array(CatalogProductSchema),
});

const CatalogValidationErrorSchema = t.Object({
  error: t.Object({
    code: t.Literal("VALIDATION_ERROR"),
    message: t.Literal("available must be true or false"),
    details: t.Array(
      t.Object({
        field: t.Literal("available"),
        reason: t.Literal("invalid_value"),
      }),
    ),
  }),
});

const ProductSchema = t.Object({
  id: t.String(),
  sku: t.String(),
  name: t.String(),
  priceSatang: t.Number(),
  createdAt: t.Date(),
});

const ConflictErrorSchema = t.Object({
  error: t.Object({
    code: t.Literal("SKU_ALREADY_EXISTS"),
    message: t.Literal("SKU already exists"),
  }),
});

export const app = new Elysia()
  .use(authDemoRoutes)
  .get(
    "/health",
    () => ({ status: "ok" as const }),
    {
      response: t.Object({ status: t.Literal("ok") }),
    },
  )
  .get(
    "/api/v1/catalog/products",
    ({ query, set }) => {
      const value = query.available;
      if (value !== undefined && value !== "true" && value !== "false") {
        set.status = 422;
        return {
          error: {
            code: "VALIDATION_ERROR",
            message: "available must be true or false",
            details: [{ field: "available", reason: "invalid_value" }],
          },
        };
      }

      const available =
        value === undefined ? undefined : value === "true";
      return { data: getCatalogProducts(available) };
    },
    {
      query: t.Object({ available: t.Optional(t.String()) }),
      response: {
        200: CatalogListSchema,
        422: CatalogValidationErrorSchema,
      },
    },
  )
  .get(
    "/api/v1/products",
    async () => {
      const data = await listProducts();
      return { data };
    },
    {
      response: {
        200: t.Object({ data: t.Array(ProductSchema) }),
      },
    },
  )
.post(
    "/api/v1/products",
    async ({ body, set }) => {
      try {
        const created = await createProduct(body);
        set.status = 201;
        return { data: created };
      } catch (err) {
        if (err instanceof Error && err.message === "SKU_ALREADY_EXISTS") {
          set.status = 409;
          return {
            error: {
              code: "SKU_ALREADY_EXISTS" as const,
              message: "SKU already exists" as const,
            },
          };
        }
        throw err;
      }
    },
    {
      body: t.Object({
        id: t.String(),
        sku: t.String(),
        name: t.String(),
        priceSatang: t.Number({ minimum: 0 }),
        createdAt: t.Optional(t.Date()),
      }),
      response: {
        201: t.Object({ data: ProductSchema }),
        409: ConflictErrorSchema,
      },
    },
  );