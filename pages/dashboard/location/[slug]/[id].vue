<script lang="ts" setup>
const route = useRoute();
const locationStore = useLocationStore();

const {
  currentLocationLog: locationLog,
  currentLocationLogError: error,
  currentLocationLogStatus: status,
} = storeToRefs(locationStore);

const loading = computed(() => status.value === "pending");
const errorMessage = computed(() => error.value?.statusText);
onMounted(() => {
  locationStore.refreshCurrentLocationLog();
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
    <div v-if=" route.name === 'dashboard-location-slug-id' && locationLog && !loading">
      <h2 class="text-xl">
        {{ locationLog.name }}
      </h2>

      <p class="text-sm">
        {{ locationLog.description }}
      </p>
    </div>
  </div>
</template>
