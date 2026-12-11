<script lang="ts" setup>
import { CENTER_PHNOM_PEHNH } from "~/lib/db/constanst";

// const style = "https://tiles.openfreemap.org/styles/liberty";

const zoom = 16;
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
    :max-zoom="22"
  >
    <MglNavigationControl />
    <mgl-marker
      v-for="point in mapStore.mapPoints"
      :key="point.id"
      :coordinates="[point.long, point.lat]"
    >
      <template #marker>
        <div
          class="tooltip hover:cursor-pointer"
          :class="{
            'tooltip-open': mapStore.selectedPoint === point,
          }"
          :data-tip="point.name"
          @mouseenter="mapStore.selectPoinWithoutFlyTo(point)"
          @mouseleave="mapStore.selectPoinWithoutFlyTo(null)"
        >
          <Icon
            name="tabler:map-pin-filled"
            size="38"
            :class="mapStore.selectedPoint === point ? 'text-secondary' : 'text-info' "
          />
        </div>
      </template>
      <mgl-popup>
        <h3 class="text-xl">
          {{ point.name }}
        </h3>
        <p v-if="point.description">
          {{ point.description }}
        </p>
      </mgl-popup>
    </mgl-marker>
  </mgl-map>
</template>
