<script lang="ts" setup>
import type { MapPoint } from "~/lib/types";

defineProps<{
  mapPoint: MapPoint;
}>();
const mapStore = useMapStore();
</script>

<template>
  <NuxtLink
    :to="mapPoint.to"
    class="card card-compact bg-base-300 border min-h-40 w-72 shrink-0 hover:cursor-pointer"
    :class="{
      'border-secondary': isPointSelected(mapPoint, mapStore.selectedPoint),
      'border-transparent': !isPointSelected(mapPoint, mapStore.selectedPoint),
    }"
    @mouseenter="mapStore.selectedPoint = mapPoint"
    @mouseleave="mapStore.selectedPoint = null"
  > <div class="card-body">
    <slot name="top" />
    <h3 class="text-xl">
      {{ mapPoint.name }}
    </h3>
    <p class="truncate">
      {{ mapPoint.description }}
    </p>
  </div>
  </NuxtLink>
</template>
