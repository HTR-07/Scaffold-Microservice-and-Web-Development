import { createResource, listResources } from "./resources";
import { Elysia, t } from "elysia";
import { getCatalogProducts } from "./catalog";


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
    details: t.Array(t.Object({
      field: t.Literal("available"),
      reason: t.Literal("invalid_value"),
    })),
  }),
});

const ResourceSchema = t.Object({
  id: t.String(),
  code: t.String(),
  name: t.String(),
  isActive: t.Boolean(),
  createdAt: t.Date(),
});

const ConflictErrorSchema = t.Object({
  error: t.Object({
    code: t.Literal("CODE_ALREADY_EXISTS"),
    message: t.Literal("Code already exists"),
  }),
});

export const app = new Elysia()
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
  // --- เพิ่ม 2 route นี้ต่อลงมา ---
  .get(
    "/api/v1/resources",
    async () => {
      const data = await listResources();
      return { data };
    },
    {
      response: {
        200: t.Object({ data: t.Array(ResourceSchema) }),
      },
    },
  )
  .post(
    "/api/v1/resources",
    async ({ body, set }) => {
      try {
        const created = await createResource(body);
        set.status = 201;
        return { data: created };
      } catch (err) {
        if (err instanceof Error && err.message === "CODE_ALREADY_EXISTS") {
          set.status = 409;
          return {
            error: {
              code: "CODE_ALREADY_EXISTS" as const,
              message: "Code already exists" as const,
            },
          };
        }
        throw err;
      }
    },
    {
      body: t.Object({
        id: t.String(),
        code: t.String(),
        name: t.String(),
        isActive: t.Optional(t.Boolean()),
      }),
      response: {
        201: t.Object({ data: ResourceSchema }),
        409: ConflictErrorSchema,
      },
    },
  );