<script lang="ts" setup>
import type { FetchError } from "ofetch";

const route = useRoute();
const locationStore = useLocationStore();
const isOpen = ref(false);
const deleteError = ref("");
const isDeleting = ref(false);
const {
  currentLocationLog: locationLog,
  currentLocationLogError: error,
  currentLocationLogStatus: status,
} = storeToRefs(locationStore);

onMounted(() => {
  locationStore.refreshCurrentLocationLog();
});
onBeforeRouteUpdate((to) => {
  if (to.name === "dashboard-location-slug-id") {
    locationStore.refreshCurrentLocationLog();
  }
});
const loading = computed(() => status.value === "pending" || isDeleting.value);
const errorMessage = computed(() => error.value?.statusText || deleteError.value);

async function confirmDelete() {
  try {
    isOpen.value = false;
    deleteError.value = "";
    isDeleting.value = true;
    await $fetch(`/api/locations/${route.params.slug}/${route.params.id}`, {
      method: "DELETE",
    });
    await navigateTo({
      name: "dashboard-location-slug",
      params: {
        slug: route.params.slug,
      },
    });
  }
  catch (e) {
    const error = e as FetchError;

    deleteError.value = getFetchErrorMessage(error);
  }
  isDeleting.value = false;
}
function openDialog() {
  isOpen.value = true;
  (document.activeElement as HTMLCanvasElement).blur();
}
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
    <div v-if=" route.name === 'dashboard-location-slug-id' && locationLog && !loading">
      <p class="text-sm italic text-gray-500">
        <span v-if="formatDate(locationLog.startedAt) !== formatDate(locationLog.endedAt)">
          {{ formatDate(locationLog.startedAt) }} / {{ formatDate(locationLog.endedAt) }}
        </span>
        <span v-else>
          {{ formatDate(locationLog.startedAt) }}
        </span>
      </p>
      <h2 class="text-xl">
        {{ locationLog.name }}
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
              <NuxtLink :to="{ name: 'dashboard-location-slug-id-edit', params: { slug: route.params.slug, id: route.params.id } }">
                <Icon name="tabler:edit" size="20" />Edit
              </NuxtLink>
            </li>
          </ul>
        </div>
      </h2>

      <p class="text-sm">
        {{ locationLog.description }}
      </p>
      <div v-if="!locationLog?.images?.length" class="flex flex-col gap-2 mt-4">
        <p>Add location log images to get started</p>
        <NuxtLink
          :to="{ name: 'dashboard-location-slug-id-images', params: { slug: route.params.slug, id: route.params.id } }"
          class="btn btn-primary w-fit"
        >
          <Icon name="tabler:circle-plus-filled" size="24" />
          Add Location Log Images
        </NuxtLink>
      </div>
      <image-list :images="locationLog?.images" />
    </div>
    <div v-else>
      <nuxt-page />
    </div>
    <app-dialog
      :is-open="isOpen"
      title="Are you sure?"
      confirm-lable="I am sure"
      confirm-class="btn-warning"
      description="Deleting this location log cannot be undone. Delete this location log ?"
      @on-closed="isOpen = false"
      @on-confirmed="confirmDelete"
    />
  </div>
</template>
