<script lang="ts" setup>
import type { MglEvent } from "@indoorequal/vue-maplibre-gl";
import type { LngLat } from "maplibre-gl";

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

function updatedAddedPoint(location: LngLat) {
  if (mapStore.addedPoint) {
    mapStore.addedPoint.lat = location.lat;
    mapStore.addedPoint.long = location.lng;
  }
}

function onDoubleClick(mglEvent: MglEvent<"dblclick">) {
  console.log(mglEvent);
  if (mapStore.addedPoint) {
    mapStore.addedPoint.lat = mglEvent.event.lngLat.lat;
    mapStore.addedPoint.long = mglEvent.event.lngLat.lng;
  }
}
</script>

<template>
  <mgl-map
    :map-style="style"
    :center="CENTER_PHNOM_PEHNH"
    :zoom="zoom"
    :max-zoom="22"
    @map:dblclick="onDoubleClick"
  >
    <MglNavigationControl />
    <mgl-marker
      v-if="mapStore.addedPoint"
      class-name="z-50"
      draggable
      :coordinates="[mapStore.addedPoint.long, mapStore.addedPoint.lat]"
      @update:coordinates="updatedAddedPoint"
    >
      <template #marker>
        <div
          class="tooltip tooltip-top tooltip-open hover:cursor-pointer"
          data-tip="Drag to your desired location"
        >
          <Icon
            name="tabler:map-pin-filled"
            size="38"
            class="text-warning"
          />
        </div>
      </template>
    </mgl-marker>
    <mgl-marker
      v-for="point in mapStore.mapPoints"
      :key="point.id"
      :coordinates="[point.long, point.lat]"
    >
      <template #marker>
        <div
          class="tooltip hover:cursor-pointer"
          :class="{
            'tooltip-open': isPointSelected(point, mapStore.selectedPoint),
          }"
          :data-tip="point.name"
          @mouseenter="mapStore.selectedPoint = point"
          @mouseleave="mapStore.selectedPoint = null"
        >
          <Icon
            name="tabler:map-pin-filled"
            size="38"
            :class="isPointSelected(point, mapStore.selectedPoint) ? 'text-secondary' : 'text-info' "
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
        <div class="flex justify-end mt-3">
          <NuxtLink
            v-if="point.to"
            :to="point.to"
            class="btn btn-sm btn-outline"
          >
            {{ point.toLabel }}
          </NuxtLink>
        </div>
      </mgl-popup>
    </mgl-marker>
  </mgl-map>
</template>
