<script lang="ts" setup>
import type { SelectLocationLogImage } from "~/lib/db/schema";

const props = defineProps<{
  images: SelectLocationLogImage[];
}>();

const config = useRuntimeConfig();

const visible = ref(false);
const index = ref(0);

const lightboxImgs = computed(() => props.images.map(image => `${config.public.s3BucketUrl}/${image.key}`));
function showImg(i: number) {
  index.value = i;
  visible.value = true;
}
function onHide() {
  visible.value = false;
}
</script>

<template>
  <div class="flex mt-2 gap-2 overflow-auto">
    <div
      v-for="(image, i) in props.images"
      :key="image.id"
      class="card card-compact h-40 w-64 shrink-0 flex items-center justify-center bg-base-300"
    >
      <div class="card-body size-full">
        <img
          class="size-full object-cover cursor-pointer"
          :src="`${config.public.s3BucketUrl}/${image.key}`"
          @click="showImg(i)"
        >
        <slot :image />
      </div>
    </div>
    <VueEasyLightbox
      :visible="visible"
      :imgs="lightboxImgs"
      :index="index"
      :loop="true"
      @hide="onHide"
    />
  </div>
</template>
