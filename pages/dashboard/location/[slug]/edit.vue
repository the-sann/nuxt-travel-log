<script lang="ts" setup>
import type { InsertLocation } from "~/lib/db/schema";

const route = useRoute();
const locationStore = useLocationStore();
const { $csrfFetch } = useNuxtApp();
async function onSubmit(values: InsertLocation) {
  await $csrfFetch(`/api/locations/${route.params.slug}`, {
    method: "put",
    body: values,
  });
}
function onSubmitComplete() {
  navigateTo({
    name: "dashboard-location-slug",
    params: { slug: route.params.slug },
  });
}
</script>

<template>
  <location-form
    v-if="locationStore.currentLocationStatus !== 'pending'"
    :zoom="16"
    :on-submit
    :on-submit-complete
    :initial-values="locationStore.currentLocation"
    submit-icon="tabler:target-arrow"
    submit-label="Update"
  />
</template>
