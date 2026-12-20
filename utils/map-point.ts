import type { SelectLocation, SelectLocationLog } from "~/lib/db/schema";
import type { MapPoint } from "~/lib/types";

export function createMapPointFromLocation(location: SelectLocation): MapPoint {
  return {
    ...location,
    to: {
      name: "dashboard-location-slug",
      params: { slug: location.slug },
    },
    toLabel: "view",
  };
}

export function createMapPointFromLocationLog(locationLog: SelectLocationLog) {
  return {
    ...locationLog,
    to: {
      name: "dashboard-location-slug-id",
      params: { id: locationLog.id },
    },
    toLabel: "view",
  };
}
export function isPointSelected(item: Pick<MapPoint, "id" | "lat" | "long"> | null | undefined, selectedPoint: MapPoint | null | undefined) {
  if (!item || !selectedPoint)
    return false;
  return item.id === selectedPoint.id && item.lat === selectedPoint.lat && item.long === selectedPoint.long;
}
