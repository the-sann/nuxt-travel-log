<script lang="ts" setup>
import type { InsertLocationLog } from "~/lib/db/schema";

import { CENTER_PHNOM_PEHNH } from "~/lib/db/constanst";

const { $csrfFetch } = useNuxtApp();
const route = useRoute();
const { currentLocation } = useLocationStore();

async function onSubmit(values: InsertLocationLog) {
  await $csrfFetch(`/api/locations/${route.params.slug}/add`, {
    method: "post",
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
  <location-log-form
    submit-label="Add Location Log"
    submit-icon="tabler:map-pin-plus"
    :on-submit="onSubmit"
    :on-submit-complete="onSubmitComplete"
    :initial-values="
      {
        name: '',
        startedAt: Date.now() - (24 * 60 * 60 * 1000),
        endedAt: Date.now(),
        description: '',
        long: currentLocation?.long || (CENTER_PHNOM_PEHNH as [number, number])[0],
        lat: currentLocation?.lat || (CENTER_PHNOM_PEHNH as [number, number])[1],
      }"
  />
</template>
