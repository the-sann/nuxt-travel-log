<script lang="ts" setup>
import { CENTER_PHNOM_PEHNH } from "~/lib/db/constanst";

// const style = "https://tiles.openfreemap.org/styles/liberty";

const zoom = 8;
const colorMode = useColorMode();
const style = computed(() => colorMode.value === "dark"
  ? "/styles/dark.json"
  : "https://tiles.openfreemap.org/styles/liberty");
</script>

<template>
  <MglMap
    :map-style="style"
    :center="CENTER_PHNOM_PEHNH"
    :zoom="zoom"
  >
    <MglNavigationControl />
  </MglMap>
</template>
