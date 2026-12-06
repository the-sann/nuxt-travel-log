import { betterAuth } from "better-auth";
import env from "./env";
import * as schema from "./db/schema/index";
import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import { createAuthMiddleware } from "better-auth/api";
import db from "./db/index";

export const auth = betterAuth({
    hooks: {
    after: createAuthMiddleware(async (ctx) => {
      if (ctx.path === "/get-session") {
        if (!ctx.context.session) {
          return ctx.json({
            session: null,
            user: null,
          });
        }
        return ctx.json(ctx.context.session);
      }
    }),
  },
    database: drizzleAdapter(db, {
        provider: "sqlite",
        schema
    }),
    advanced: {
        database:{
            generateId:"serial",
        }
    },
    socialProviders: {
        github: {
            clientId: env.AUTH_GITHUB_CLIENT_ID,
            clientSecret: env.AUTH_GITHUB_CLIENT_SECRET,
        },
    },
});