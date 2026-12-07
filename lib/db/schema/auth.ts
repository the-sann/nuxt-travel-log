import { sql } from "drizzle-orm";
import { relations } from "drizzle-orm/_relations";
import { index, int, integer, snakeCase, text } from "drizzle-orm/sqlite-core";

export const user = snakeCase.table("user", {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  email: text().notNull().unique(),
  emailVerified: integer({ mode: "boolean" })
    .default(false)
    .notNull(),
  image: text(),
  createdAt: integer()
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .notNull(),
  updatedAt: integer()
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)

    .notNull(),
});

export const session = snakeCase.table(
  "session",
  {
    id: int().primaryKey({ autoIncrement: true }),
    expiresAt: integer().notNull(),
    token: text().notNull().unique(),
    createdAt: integer()
      .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
      .notNull(),
    updatedAt: integer()

      .notNull(),
    ipAddress: text(),
    userAgent: text(),
    userId: int()
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  table => [
    index("session_userId_idx").on(table.userId),
  ],
);

export const account = snakeCase.table(
  "account",
  {
    id: int().primaryKey({ autoIncrement: true }),
    accountId: text().notNull(),
    providerId: text().notNull(),
    userId: int()
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text(),
    refreshToken: text(),
    idToken: text(),
    accessTokenExpiresAt: integer(),
    refreshTokenExpiresAt: integer(),
    scope: text(),
    password: text(),
    createdAt: integer()
      .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
      .notNull(),
    updatedAt: integer()

      .notNull(),
  },
  table => [
    index("account_userId_idx").on(table.userId),
  ],
);

export const verification = snakeCase.table(
  "verification",
  {
    id: int().primaryKey({ autoIncrement: true }),
    identifier: text().notNull(),
    value: text().notNull(),
    expiresAt: integer().notNull(),
    createdAt: integer()
      .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
      .notNull(),
    updatedAt: integer()
      .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)

      .notNull(),
  },
  table => [
    index("verification_identifier_idx").on(table.identifier),
  ],
);

export const userRelations = relations(user, ({ many }) => ({
  sessions: many(session),
  accounts: many(account),
}));

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, {
    fields: [session.userId],
    references: [user.id],
  }),
}));

export const accountRelations = relations(account, ({ one }) => ({
  user: one(user, {
    fields: [account.userId],
    references: [user.id],
  }),
}));
