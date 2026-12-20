import type { MapPoint } from "~/lib/types";

import { CENTER_PHNOM_PEHNH } from "~/lib/db/constanst";

export const useMapStore = defineStore("useMapStore", () => {
  const mapPoints = ref<MapPoint[]>([]);
  const selectedPoint = ref<MapPoint | null>(null);

  const addedPoint = ref<MapPoint & { centerMap?: boolean; zoom?: number } | null>(null);

  async function init() {
    const { useMap } = await import ("@indoorequal/vue-maplibre-gl");
    const { LngLatBounds } = await import ("maplibre-gl");
    const map = useMap();

    let bounds: InstanceType<typeof LngLatBounds> | null = null;
    const padding = 80;
    const maxZoom = 14;

    effect(() => {
      const firstPoint = mapPoints.value[0];
      if (!firstPoint) {
        return;
      }
      bounds = mapPoints.value.reduce((bounds, point) => {
        return bounds.extend([point.long, point.lat]);
      }, new LngLatBounds(
        [firstPoint.long, firstPoint.lat],
        [firstPoint.long, firstPoint.lat],
      ));
      map.map?.fitBounds(bounds, {
        padding,
        maxZoom,

      });
    });

    watch(addedPoint, (newValue, oldValue) => {
      if ((newValue && !oldValue) || newValue?.centerMap) {
        map.map?.flyTo({
          center: [newValue.long, newValue.lat],
          zoom: newValue.zoom || 12,
          speed: 0.9,

        });
      }
    }, { immediate: true });
  }

  return {
    init,
    mapPoints,
    addedPoint,
    selectedPoint,

  };
});
