import { betterAuth } from "better-auth";

import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import  db  from "./db/index"; // your drizzle instance

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "sqlite",
        
    }),
});