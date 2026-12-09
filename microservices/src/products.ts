import { asc, eq } from "drizzle-orm";
import { db } from "./db/client";
import { products } from "./db/schema";

export async function listProducts() {
  return await db
    .select()
    .from(products)
    .orderBy(asc(products.sku));
}

export async function createProduct(input: {
  id: string;
  sku: string;
  name: string;
  priceSatang: number;
  createdAt?: Date;
}) {
  const existing = await db
    .select()
    .from(products)
    .where(eq(products.sku, input.sku))
    .get();

  if (existing) {
    throw new Error("SKU_ALREADY_EXISTS");
  }

  const [created] = await db
    .insert(products)
    .values({
      id: input.id,
      sku: input.sku,
      name: input.name,
      priceSatang: input.priceSatang,
      createdAt: input.createdAt ?? new Date(),
    })
    .returning();

  return created;
}