import type { DrizzleError } from "drizzle-orm";
import type { H3Event } from "h3";
import type { ZodSafeParseSuccess } from "zod";

import { and, eq } from "drizzle-orm";
import slugify from "slug";

import db from "~/lib/db";
import { findLocationByName, findUniqueSlug, insertLocation } from "~/lib/db/queries/location";
import { InsertLocation, location } from "~/lib/db/schema";

export default defineEventHandler(async (event) => {
  if (!event.context.user) {
    return sendError(event, createError({
      statusCode: 401,
      statusMessage: "Unauthorized",
    }));
  }
  const result = await readValidatedBody(event, InsertLocation.safeParse);

  if (!result.success) {
    const statusMessage = result.error?.issues.map(issue => `${issue.path.join("")}: ${issue.message}`).join("; ");
    const data = result.error?.issues.reduce((errors, issue) => {
      errors[issue.path.join("")] = issue.message;
      return errors;
    }, {} as Record<string, string>);
    return sendError(event, createError({
      statusCode: 422,
      statusMessage,
      data,
    }));
  }

  const [existingLocation] = await findLocationByName(result.data, event.context.user.id);
  if (existingLocation) {
    return sendError(event, createError({
      statusCode: 409,
      statusMessage: "A location on that name already exist",

    }));
  }

  const slug = await findUniqueSlug(slugify(result.data.name));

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
