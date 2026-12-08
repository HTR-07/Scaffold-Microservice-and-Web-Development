import { asc, eq } from "drizzle-orm";
import { db } from "./db/client";
import { resources } from "./db/schema";

export async function listResources() {
  return await db
    .select()
    .from(resources)
    .orderBy(asc(resources.code));
}

export async function createResource(input: {
  id: string;
  code: string;
  name: string;
  isActive?: boolean;
}) {
  // เช็กก่อนว่ามี code นี้อยู่แล้วหรือไม่
  const existing = await db
    .select()
    .from(resources)
    .where(eq(resources.code, input.code))
    .get();

  if (existing) {
    throw new Error("CODE_ALREADY_EXISTS");
  }

  const [created] = await db
    .insert(resources)
    .values({
      id: input.id,
      code: input.code,
      name: input.name,
      isActive: input.isActive ?? true,
      createdAt: new Date(),
    })
    .returning();

  return created;
}