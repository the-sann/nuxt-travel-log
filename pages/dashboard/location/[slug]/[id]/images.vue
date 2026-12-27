<script setup lang="ts">
import { FetchError } from "ofetch";

import type { SelectLocationLogImage } from "~/lib/db/schema";

const image = ref<File | null>(null);
const previewUrl = ref<string | undefined>(undefined);
const locationStore = useLocationStore();
const loading = ref(false);
const isOpen = ref(false);
const deletingImage = ref<SelectLocationLogImage | null>(null);
const isDeleting = ref(false);

const imageInput = useTemplateRef("imageInput");
const { $csrfFetch } = useNuxtApp();
const route = useRoute();
const errorMessage = ref("");
const {
  currentLocationLog: locationLog,
} = storeToRefs(locationStore);

function selectImage(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (file) {
    image.value = file;
    previewUrl.value = URL.createObjectURL(file);
  }
}

function deleteImage(image: SelectLocationLogImage) {
  deletingImage.value = image;
  isOpen.value = true;
}

function onDialogClose() {
  deletingImage.value = null;
  isOpen.value = false;
}
async function confirmDelete() {
  if (!deletingImage.value)
    return;
  isOpen.value = false;
  try {
    isDeleting.value = true;
    errorMessage.value = "";
    await $fetch(`/api/locations/${route.params.slug}/${route.params.id}/image/${deletingImage.value.id}`, { method: "DELETE" });
    await locationStore.refreshCurrentLocationLog();
  }
  catch (e) {
    const error = e as FetchError;
    errorMessage.value = getFetchErrorMessage(error);
  }
  isDeleting.value = false;
  deletingImage.value = null;
}
async function getChecksum(blob: Blob) {
  const arrayBuffer = await blob.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest("SHA-256", arrayBuffer);
  return btoa(String.fromCharCode(...new Uint8Array(hashBuffer)));
}
async function uploadImage() {
  if (!image.value || !previewUrl.value)
    return;
  loading.value = true;
  errorMessage.value = "";
  const previewImage = new Image();
  previewImage.addEventListener("load", async () => {
    const width = Math.min(1000, previewImage.width);
    const resized = await createImageBitmap(previewImage, {
      resizeWidth: width,
    });
    const canvas = new OffscreenCanvas(width, resized.height);
    canvas.getContext("bitmaprenderer")?.transferFromImageBitmap(resized);
    const blob = await canvas.convertToBlob({
      type: "image/jpeg",
      quality: 0.8,
    });
    const checksum = await getChecksum(blob);

    try {
      const { fields, key, url } = await $csrfFetch(`/api/locations/${route.params.slug}/${route.params.id}/sign-image`, {
        method: "POST",
        body: {
          contentLength: blob.size,
          checksum,
        },
      });
      const formData = new FormData();
      Object.entries(fields).forEach(([key, value]) => {
        formData.append(key, value as string);
      });
      formData.append("file", blob);
      await $fetch(url, {
        method: "POST",
        body: formData,
        headers: {
          "x-amz-checksum-algorithm": "SHA-256",
        },
      });
      await $csrfFetch(`/api/locations/${route.params.slug}/${route.params.id}/image`, {
        method: "POST",
        body: {
          key,
        },
      });
      await locationStore.refreshCurrentLocationLog();
      image.value = null;
      previewUrl.value = undefined;
      if (imageInput.value) {
        imageInput.value.value = "";
      }
    }
    catch (e) {
      if (e instanceof FetchError) {
        errorMessage.value = e.data?.statusMessage || e.data?.message || e.statusMessage || e.message;
      }
      else if (e instanceof Error) {
        errorMessage.value = e.message;
      }
      else {
        errorMessage.value = "unkown error";
      }
    }
    loading.value = false;
  });
  previewImage.src = previewUrl.value;
}
</script>

<template>
  <div>
    <h2 class="text-xl mb-3">
      manage "{{ locationLog?.name || "loading" }}" image
    </h2>
    <div class="flex">
      <div class="flex flex-col gap-1 w-72">
        <div class="bg-gray-500 h-30 w-full flex justify-center items-center relative">
          <p v-if="!previewUrl" class="text-center text-white">
            Select an image
          </p>
          <img
            v-else
            :src="previewUrl"
            alt="upload preview"
            class="h-full object-cover"
          >
          <div v-if="loading || errorMessage" class="size-full absolute flex justify-center items-center bg-black opacity-50">
            <div v-if="loading" class="loading loading-lg" />
            <div v-else-if="errorMessage" class="error">
              {{ errorMessage }}
            </div>
          </div>
        </div>
        <input
          ref="imageInput"
          type="file"
          class="file-input"
          :disabled="loading"
          @change="selectImage"
        >
        <button
          class="btn btn-accent"
          :disabled="!image || loading"
          @click="uploadImage"
        >
          <Icon name="tabler:photo-share" size="24" />
          Upload
        </button>
      </div>
      <image-list
        :images="locationLog?.images || []"
      >
        <template #default="{ image: item }">
          <button
            :disabled="deletingImage === item && isDeleting"
            class="btn btn-error btn-xs"
            @click="deleteImage(item)"
          >
            <div v-if="deletingImage === item && isDeleting" class="loading loading-xs" />
            <Icon
              v-else
              name="tabler:trash-x-filled"
              size="18"
            />
            Delete
          </button>
        </template>
      </image-list>
    </div>
    <app-dialog
      :is-open="isOpen"
      title="Are you sure?"
      confirm-lable="I am sure"
      confirm-class="btn-warning"
      description="Deleting this location log cannot be undone. Delete this location log ?"
      @on-closed="onDialogClose"
      @on-confirmed="confirmDelete"
    />
  </div>
</template>
