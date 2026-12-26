import type { NoinatimResult } from "~/lib/types";

import { SearchSchema } from "~/lib/zod-schemas";
import defineAuthenticatedEventHandler from "~/utils/define-authenticated-event-handler";
import sendZodError from "~/utils/send-zod-error";

export default defineAuthenticatedEventHandler(defineCachedEventHandler (async (event) => {
  const result = await getValidatedQuery(event, SearchSchema.safeParse);

  if (!result.success) {
    return sendZodError(event, result.error);
  }

  try {
    const response = await fetch (`https://nominatim.openstreetmap.org/?q=${result.data.q}&format=json`, {
      signal: AbortSignal.timeout(50000),
      headers: {
        "User-Agent": "nuxt-travel-log | kimsann@null.computer",
      },

    });
    if (!response.ok) {
      return sendError(event, createError({
        statusCode: 504,
        statusMessage: "Unable to reach search API engine",
      }));
    }
    return await response.json() as NoinatimResult[];
  }
  catch {
    return sendError(event, createError({
      statusCode: 504,
      statusMessage: "Unable to reach search API engine",
    }));
  }
}, {
  maxAge: 60 * 60 * 24,
  name: "search-nominatim",
  getKey: async (event) => {
    const query = await getQuery(event);
    return query.q?.toString() || "";
  },
}));
