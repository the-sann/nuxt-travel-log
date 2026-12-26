import type { DrizzleError } from "drizzle-orm";

import { findLocationByName, findUniqueSlug, insertLocation } from "~/lib/db/queries/location";
import { InsertLocation } from "~/lib/db/schema";
import defineAuthenticatedEventHandler from "~/utils/define-authenticated-event-handler";
import sendZodError from "~/utils/send-zod-error";
import toBaseSlug from "~/utils/to-base-slug";

export default defineAuthenticatedEventHandler(async (event) => {
  const result = await readValidatedBody(event, InsertLocation.safeParse);

  if (!result.success) {
    return sendZodError(event, result.error);
  }

  const [existingLocation] = await findLocationByName(result.data, event.context.user.id);
  if (existingLocation) {
    return sendError(event, createError({
      statusCode: 409,
      statusMessage: "A location on that name already exist",

    }));
  }

  const slug = await findUniqueSlug(toBaseSlug(result.data.name));

  try {
    return insertLocation(result.data, slug, event.context.user.id);
  }
  catch (e) {
    const error = e as DrizzleError;
    if (error.message?.includes("UNIQUE constraint failed: location.slug")) {
      return sendError(event, createError({
        statusCode: 409,
        statusMessage: "Slug must be unique",
      }));
    }
    throw error;
  }
});
