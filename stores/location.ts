import type { SelectLocation } from "~/lib/db/schema";
import type { MapPoint } from "~/lib/types";
import type { SidebarItem } from "~/stores/sidebar";

import { useSidebarStore } from "~/stores/sidebar";

export const useLocationStore = defineStore("useLocationStore", () => {
  const { data, status, refresh } = useFetch("/api/locations", {
    lazy: true,
  });

  const sidebarStore = useSidebarStore();
  const mapStore = useMapStore();

  effect(() => {
    if (data.value) {
      const mapPoints: MapPoint[] = [];
      const sibebarItems: SidebarItem[] = [];

      data.value.forEach((location) => {
        const mapPoint = createMapPointFromLocation(location);
        sibebarItems.push({
          id: `location-${location.id}`,
          label: location.name,
          icon: "tabler:map-pin-filled",
          to: {
            name: "dashboard-location-slug",
            params: { slug: location.slug },
          },
          mapPoint,
        });
        mapPoints.push(mapPoint);
      });
      sidebarStore.loading = false;
      sidebarStore.sidebarItems = sibebarItems;
      mapStore.mapPoints = mapPoints;
    }

    sidebarStore.loading = status.value === "pending";
  });

  return {
    locations: data,
    status,
    refresh,
  };
});
