<script lang="ts" setup>
const locationStore = useLocationStore();
const route = useRoute();
const mapStore = useMapStore();
const {
  currentLocation: location,
  currentLocationError: error,
  currentLocationStatus: status,
} = storeToRefs(locationStore);
watchEffect(() => {
  if (location.value && status.value !== "pending") {
    mapStore.mapPoints = [location.value];
  }
});

onMounted(() => {
  locationStore.refreshCurrentLocation();
});
onUnmounted(() => {
  location.value = undefined;
});

onBeforeRouteUpdate((to) => {
  if (to.name === "dashboard-location-slug") {
    locationStore.refreshCurrentLocation();
  }
});
</script>

<template>
  <div class="min-h-64 p-4">
    <div v-if="status === 'pending'">
      <div class="loading" />
    </div>
    <div v-if="error && status !== 'pending'" class="">
      <div role="alert" class="alert alert-warning">
        <Icon name="tabler:alert-triangle" />
        <span>{{ error.statusText }}</span>
      </div>
    </div>
    <div v-if=" route.name === 'dashboard-location-slug' && location && status !== 'pending'">
      <h2 class="tex-xl">
        {{ location.name }}
      </h2>
      <p class="text-sm">
        {{ location.description }}
      </p>

      <div v-if="!location.locationLogs.length" class="flex flex-col gap-2 mt-4">
        <p class="text-sm italic">
          Add location to get start
        </p>
        <NuxtLink to="/dashboard/add" class="btn btn-primary w-fit">
          <Icon name="tabler:circle-plus-filled" size="24" />
          Add Location Log
        </NuxtLink>
      </div>
    </div>
    <div v-if="route.name !== 'dashboard-location-slug'">
      <NuxtPage />
    </div>
  </div>
</template>
