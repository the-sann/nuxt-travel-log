import { and, eq } from "drizzle-orm";
import { customAlphabet } from "nanoid";

import type { InsertLocation } from "../schema";

import db from "..";
import { location, user } from "../schema";

const nanoid = customAlphabet("1234567890abcdefghijklmnopqrstuvwxyz", 5);

export async function findLocations(userId: number) {
  return db.select().from(location).where(eq(location.userId, userId));
}
export async function findLocation(slug: string, userId: number) {
  return db.query.location.findFirst({
    where: {
      slug,
      userId,
    },
    with: {
      locationLogs: {
        orderBy: {
          startedAt: "desc",
        },
      },
    },
  });
}

export async function findLocationByName(
  existing: InsertLocation,
  userId: number,
) {
  return db
    .select()
    .from(location)
    .where(and(eq(location.name, existing.name), eq(location.userId, userId)))
    .limit(1);
}
export async function findLocationBySlug(slug: string) {
  return db.select().from(location).where(eq(location.slug, slug)).limit(1);
}
export async function findUniqueSlug(slug: string) {
  let [existing] = await findLocationBySlug(slug);
  while (existing) {
    const id = nanoid();
    const idSlug = `${slug}-${id}`;
    [existing] = await findLocationBySlug(idSlug);
    if (!existing) {
      return idSlug;
    }
  }
  return slug;
}

export async function insertLocation(insertable: InsertLocation, slug: string, userId: number) {
  const [created] = await db.insert(location).values({
    ...insertable,
    slug,
    userId,
  }).returning();
  return created;
}

export async function updateLocatonBySlug(updates: InsertLocation, slug: string, userId: number) {
  const [updated] = await db.update(location).set(updates).where(and(eq(location.slug, slug), eq(location.userId, userId))).returning();
  return updated;
}

export async function removeLocationBySlug(slug: string, userId: number) {
  const [removed] = await db.delete(location).where(and(eq(location.slug, slug), eq(location.userId, userId))).returning();
  return removed;
}
