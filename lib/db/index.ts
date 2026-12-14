import { drizzle } from "drizzle-orm/libsql";

import env from "../env";
import { relations } from "./relations";
import * as schema from "./schema";

export const db = drizzle({
  connection: {
    url: env.TURSO_DATABASE_URL,
    ...(env.TURSO_AUTH_TOKEN
      ? { authToken: env.TURSO_AUTH_TOKEN }
      : {}),
    intMode: "number",
  },
  relations,
});

export default db;
