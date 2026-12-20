<script lang="ts" setup>
import type { FetchError } from "ofetch";

const locationStore = useLocationStore();
const route = useRoute();
const mapStore = useMapStore();

const {
  currentLocation: location,
  currentLocationError: error,
  currentLocationStatus: status,
} = storeToRefs(locationStore);
const isOpen = ref(false);
const deleteError = ref("");
const isDeleting = ref(false);

watchEffect(() => {
  if (location.value && status.value !== "pending") {
    mapStore.mapPoints = [location.value];
  }
});

function openDialog() {
  isOpen.value = true;
  (document.activeElement as HTMLCanvasElement).blur();
}
const loading = computed(() => status.value === "pending" || isDeleting.value);
const errorMessage = computed(() => error.value?.statusText || deleteError.value);
async function confirmDelete() {
  try {
    isOpen.value = false;
    deleteError.value = "";
    isDeleting.value = true;
    await $fetch(`/api/locations/${route.params.slug}`, {
      method: "DELETE",
    });
    await navigateTo("/dashboard");
  }
  catch (e) {
    const error = e as FetchError;

    deleteError.value = getFetchErrorMessage(error);
  }
  isDeleting.value = false;
}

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
  <div class="page-content-top">
    <div v-if="loading">
      <div class="loading" />
    </div>
    <div v-if="errorMessage && !loading" class="">
      <div role="alert" class="alert alert-warning">
        <Icon name="tabler:alert-triangle" />
        <span>{{ errorMessage }}</span>
      </div>
    </div>
    <div v-if=" route.name === 'dashboard-location-slug' && location && !loading">
      <h2 class="tex-xl">
        {{ location.name }}
        <div class="dropdown dropdown-start">
          <div
            tabindex="0"
            role="button"
            class="btn m-1 btn-sm p-0"
          >
            <Icon name="tabler:dots-vertical" size="20" />
          </div>
          <ul tabindex="-1" class="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
            <li>
              <NuxtLink @click="openDialog">
                <Icon name="tabler:trash-x-filled" size="20" />Delete
              </NuxtLink>
            </li>
            <li>
              <NuxtLink :to="{ name: 'dashboard-location-slug-edit', params: { slug: route.params.slug } }">
                <Icon name="tabler:edit" size="20" />Edit
              </NuxtLink>
            </li>
          </ul>
        </div>
      </h2>

      <p class="text-sm">
        {{ location.description }}
      </p>

      <div v-if="!location.locationLogs.length" class="flex flex-col gap-2 mt-4">
        <p class="text-sm italic">
          Add location to get start
        </p>
        <NuxtLink :to="{ name: 'dashboard-location-slug-add', params: { slug: route.params.slug } }" class="btn btn-primary w-fit">
          <Icon name="tabler:circle-plus-filled" size="24" />
          Add Location Log
        </NuxtLink>
      </div>
    </div>
    <div v-if="route.name === 'dashboard-location-slug' && !loading && location?.locationLogs.length" class="location-list">
      <location-card
        v-for="log in location?.locationLogs"
        :key="log.id"
        :map-point="createMapPointFromLocationLog(log)"
      >
        <template #top>
          <p class="text-sm italic text-gray-500">
            <span v-if="formatDate(log.startedAt) !== formatDate(log.endedAt)">
              {{ formatDate(log.startedAt) }} / {{ formatDate(log.endedAt) }}
            </span>
            <span v-else>
              {{ formatDate(log.startedAt) }}
            </span>
          </p>
        </template>
      </location-card>
    </div>
    <div v-if="route.name !== 'dashboard-location-slug' && !loading">
      <NuxtPage />
    </div>
    <app-dialog
      :is-open="isOpen"
      title="Are you sure?"
      confirm-lable="I am sure"
      confirm-class="btn-warning"
      description="Deleting this location will also delete all of the associated logs. This cannot be undone. Delete this location ?"
      @on-closed="isOpen = false"
      @on-confirmed="confirmDelete"
    />
  </div>
</template>
