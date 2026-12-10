<script lang="ts" setup>
import { CENTER_PHNOM_PEHNH } from "~/lib/db/constanst";

// const style = "https://tiles.openfreemap.org/styles/liberty";

const zoom = 7;
const colorMode = useColorMode();
const mapStore = useMapStore();
const style = computed(() => colorMode.value === "dark"
  ? "/styles/dark.json"
  : "https://tiles.openfreemap.org/styles/liberty");

onMounted(() => {
  mapStore.init();
});
</script>

<template>
  <mgl-map
    :map-style="style"
    :center="CENTER_PHNOM_PEHNH"
    :zoom="zoom"
  >
    <MglNavigationControl />
    <mgl-marker
      v-for="point in mapStore.mapPoints"
      :key="point.id"
      :coordinates="[point.long, point.lat]"
    >
      <template #marker>
        <div class="tooltip" :data-tip="point.label">
          <Icon
            name="tabler:map-pin-filled"
            size="38"
            class="text-info"
          />
        </div>
      </template>
    </mgl-marker>
  </mgl-map>
</template>
