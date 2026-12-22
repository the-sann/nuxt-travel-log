<script lang="ts" setup>
import type { InsertLocationLog } from "~/lib/db/schema";

const route = useRoute();
const locationStore = useLocationStore();
const { $csrfFetch } = useNuxtApp();
const {
  currentLocationLog: locationLog,

} = storeToRefs(locationStore);
async function onSubmit(values: InsertLocationLog) {
  await $csrfFetch(`/api/locations/${route.params.slug}/${route.params.id}`, {
    method: "put",
    body: values,
  });
}
function onSubmitComplete() {
  navigateTo({
    name: "dashboard-location-slug-id",
    params: { slug: route.params.slug, id: route.params.id },
  });
}
</script>

<template>
  <location-log-form
    v-if="locationLog"
    submit-label="Edit Location Log"
    submit-icon="tabler:target-arrow"
    :on-submit="onSubmit"
    :on-submit-complete="onSubmitComplete"
    :initial-values="locationLog"
  />
</template>
