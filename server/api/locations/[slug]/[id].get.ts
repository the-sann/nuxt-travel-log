import z from "zod";

import { findLocationLog } from "~/lib/db/queries/location-log";
import defineAuthenticatedEventHandler from "~/utils/define-authenticated-event-handler";

export default defineAuthenticatedEventHandler(async (event) => {
  const id = getRouterParam(event, "id") as string;
  if (!z.coerce.number().safeParse(id).success) {
    return sendError(event, createError({
      statusCode: 422,
      statusMessage: "Invalid Id",
    }));
  }
  const locationLog = await findLocationLog(Number(id), event.context.user.id);
  if (!locationLog) {
    return sendError(event, createError({
      statusCode: 404,
      statusMessage: "Location not found",
    }));
  }
  return locationLog;
});
