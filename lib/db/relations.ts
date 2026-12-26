import { defineRelations } from "drizzle-orm";

import * as schema from "./schema";

export const relations = defineRelations(schema, r => ({
  location: {
    locationLogs: r.many.locationLog({
      from: r.location.id,
      to: r.locationLog.locationId,
    }),
  },
  locationLog: {
    location: r.one.location({
      from: r.locationLog.locationId,
      to: r.location.id,
    }),
    images: r.many.locationLogImage({
      from: r.locationLog.id,
      to: r.locationLogImage.locationLogId,
    }),
  },
  locationLogImage: {
    locationLog: r.one.locationLog({
      from: r.locationLogImage.locationLogId,
      to: r.locationLog.id,
    }),
  },

}));
