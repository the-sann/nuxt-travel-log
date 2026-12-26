import type { SelectLocationLogWithImages, SelectLocationWithLogs } from "~/lib/db/schema";
import type { MapPoint } from "~/lib/types";
import type { SidebarItem } from "~/stores/sidebar";

import { CURRENT_LOCATION_LOG_PAGES, CURRENT_LOCATION_PAGES, LOCATION_PAGES } from "~/lib/db/constanst";
import { useSidebarStore } from "~/stores/sidebar";

export const useLocationStore = defineStore("useLocationStore", () => {
  const router = useRouter();

  const { data: locations, status: locationsStatus, refresh: refreshLocations } = useFetch("/api/locations", {
    lazy: true,
  });
  const locationUrlWithSlug = computed(() => `/api/locations/${router.currentRoute.value.params.slug}`);
  const locationLogUrlWithSlugAndId = computed(
    () => `/api/locations/${router.currentRoute.value.params.slug}/${router.currentRoute.value.params.id}`,
  );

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

  const {
    data: currentLocationLog,
    status: currentLocationLogStatus,
    error: currentLocationLogError,
    refresh: refreshCurrentLocationLog,
  } = useFetch<SelectLocationLogWithImages>(locationLogUrlWithSlugAndId, {
    lazy: true,
    immediate: false,
    watch: false,
  });

  const sidebarStore = useSidebarStore();
  const mapStore = useMapStore();

  effect(() => {
    if (locations.value && LOCATION_PAGES.has(router.currentRoute.value.name?.toString() || "")) {
      const mapPoints: MapPoint[] = [];
      const sidebarItems: SidebarItem[] = [];

      locations.value.forEach((location) => {
        const mapPoint = createMapPointFromLocation(location);
        sidebarItems.push({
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
      sidebarStore.sidebarItems = sidebarItems;
      if (router.currentRoute.value.path === "/dashboard") {
        mapStore.mapPoints = mapPoints;
      }
    }
    else if (CURRENT_LOCATION_PAGES.has(router.currentRoute.value.name?.toString() || "")) {
      const mapPoints: MapPoint[] = [];
      const sidebarItems: SidebarItem[] = [];

      currentLocation.value?.locationLogs.forEach((log) => {
        const mapPoint = createMapPointFromLocationLog(log);
        sidebarItems.push({
          id: `location-log-${log.id}`,
          label: log.name,
          icon: "tabler:map-pin-filled",
          to: {
            name: "dashboard-location-slug-id",
            params: {
              slug: router.currentRoute.value.params.slug,
              id: log.id,
            },
          },
          mapPoint,
        });
        mapPoints.push(mapPoint);
      });
      sidebarStore.sidebarItems = sidebarItems;
      if (currentLocation.value && currentLocationStatus.value !== "pending") {
        mapStore.mapPoints = mapPoints.length
          ? mapPoints
          : [currentLocation.value];
      }
    }
    else if (currentLocationLog.value && CURRENT_LOCATION_LOG_PAGES.has(router.currentRoute.value.name?.toString() || "")) {
      sidebarStore.sidebarItems = [];
      mapStore.mapPoints = [currentLocationLog.value];
    }

    sidebarStore.loading = locationsStatus.value === "pending" || currentLocationStatus.value === "pending";
  });

  return {
    locations,
    locationsStatus,
    refreshLocations,
    currentLocation,
    currentLocationStatus,
    currentLocationError,
    refreshCurrentLocation,
    currentLocationLog,
    currentLocationLogStatus,
    currentLocationLogError,
    refreshCurrentLocationLog,
  };
});
