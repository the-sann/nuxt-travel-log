import type { SelectLocationWithLogs } from "~/lib/db/schema";
import type { MapPoint } from "~/lib/types";
import type { SidebarItem } from "~/stores/sidebar";

import { useSidebarStore } from "~/stores/sidebar";

const listLocationsInsidebar = new Set(["dashboard", "dashboard-add"]);
const listCurrentLocationsInsidebar = new Set(["dashboard-location-slug", "dashboard-location-slug-edit", "dashboard-location-slug-add"]);

export const useLocationStore = defineStore("useLocationStore", () => {
  const router = useRouter();

  const { data: locations, status: locationsStatus, refresh: refreshLocations } = useFetch("/api/locations", {
    lazy: true,
  });
  const locationUrlWithSlug = computed(() => `/api/locations/${router.currentRoute.value.params.slug}`);
  const {
    data: currentLocation,
    status: currentLocationStatus,
    error: currentLocationError,
    refresh: refreshCurrentLocation,
  } = useFetch<SelectLocationWithLogs>(locationUrlWithSlug, {
    lazy: true,
    immediate: false,
    watch: false,
  });

  const sidebarStore = useSidebarStore();
  const mapStore = useMapStore();

  effect(() => {
    if (locations.value && listLocationsInsidebar.has(router.currentRoute.value.name?.toString() || "")) {
      const mapPoints: MapPoint[] = [];
      const sibebarItems: SidebarItem[] = [];

      locations.value.forEach((location) => {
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
      if (router.currentRoute.value.path === "/dashboard") {
        mapStore.mapPoints = mapPoints;
      }
    }
    else if (currentLocation.value && listCurrentLocationsInsidebar.has(router.currentRoute.value.name?.toString() || "")) {
      sidebarStore.sidebarItems = [];
      mapStore.mapPoints = [currentLocation.value];
    }

    sidebarStore.loading = locationsStatus.value === "pending";
  });

  return {
    locations,
    locationsStatus,
    refreshLocations,
    currentLocation,
    currentLocationStatus,
    currentLocationError,
    refreshCurrentLocation,
  };
});
