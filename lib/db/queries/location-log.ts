import { and, eq } from "drizzle-orm";

import type { InsertLocationLog } from "../schema";

import db from "..";
import { locationLog } from "../schema";

export async function findLocationLog(id: number, userId: number) {
  const [foundLog] = await db.select().from(locationLog).where(and(eq(locationLog.id, id), eq(locationLog.userId, userId))).limit(1);
  return foundLog;
}
export async function insertLocationLog(locationId: number, insertable: InsertLocationLog, userId: number) {
  const [inserted] = await db.insert(locationLog).values({ ...insertable, locationId, userId }).returning();
  return inserted;
}
