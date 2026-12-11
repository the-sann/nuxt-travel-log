<script setup lang="ts">
import type { FetchError } from "ofetch";
import type { z } from "zod";

import { toTypedSchema } from "@vee-validate/zod";

import { CENTER_PHNOM_PEHNH } from "~/lib/db/constanst";
import { InsertLocation } from "~/lib/db/schema";

const { $csrfFetch } = useNuxtApp();

const mapStore = useMapStore();
const router = useRouter();
const submitError = ref("");
const submitted = ref(false);
const loading = ref(false);
type InsertLocationType = z.infer<typeof InsertLocation>;
const { handleSubmit, errors, meta, setErrors, setFieldValue, controlledValues } = useForm<InsertLocationType>({
  validationSchema: toTypedSchema(InsertLocation),
  initialValues: {
    name: "",
    description: "",
    long: (CENTER_PHNOM_PEHNH as [number, number])[0],
    lat: (CENTER_PHNOM_PEHNH as [number, number])[1],
  },
});

function formatNumber(value?: number) {
  if (!value) {
    return 0;
  }
  return value.toFixed(5);
}
const onSubmit = handleSubmit(async (values) => {
  try {
    submitError.value = "";
    loading.value = true;
    await $csrfFetch("/api/locations", {
      method: "post",
      body: values,
    });
    submitted.value = true;
    navigateTo("/dashboard");
  }
  catch (e) {
    const error = e as FetchError;

    if (error.data?.data) {
      setErrors(error.data?.data);
    }
    submitError.value = error.data?.statusMessage || error.statusMessage || "unknow error accured";
  }
  loading.value = false;
});

effect(() => {
  if (mapStore.addedPoint) {
    setFieldValue("long", mapStore.addedPoint.long);
    setFieldValue("lat", mapStore.addedPoint.lat);
  }
});

onMounted(() => {
  mapStore.addedPoint = {
    id: 1,
    name: "Added Point",
    description: "",
    long: (CENTER_PHNOM_PEHNH as [number, number])[0],
    lat: (CENTER_PHNOM_PEHNH as [number, number])[1],
  };
});

onBeforeRouteLeave(() => {
  if (!submitted.value && meta.value.dirty) {
    // eslint-disable-next-line no-alert
    const confirm = window.confirm("Are you sure you want to leave? All unsaved changes will lose.");
    if (!confirm) {
      return false;
    }
  }
  mapStore.addedPoint = null;
  return true;
});
</script>

<template>
  <div class="container max-w-md mx-auto p-4">
    <div class="my-4">
      <h1 class="text-lg ">
        Add Location
      </h1>
      <p class="text-sm">
        A location is a place you have traveled or will travel to. It can be a city, country,
        state or point of interest. You can add specific times you visited this location after adding it.
      </p>
    </div>
    <div
      v-if="submitError"
      role="alert"
      class="alert alert-error"
    >
      <span>{{ submitError }}</span>
    </div>
    <div class="flex flex-col gap-4">
      <form @submit.prevent="onSubmit">
        <app-form-field
          :disabled="loading"
          name="name"
          label="Name"
          :error="errors.name"
        />
        <app-form-field
          :disabled="loading"
          type="textarea"
          name="description"
          label="Description"
          :error="errors.description"
        />
        <p>Drag the <Icon name="tabler:map-pin-filled text-warning " size="24" /> marker to your desired location</p>
        <p>Or double click on the map</p>
        <p class="text-xs text-gray-400">
          {{ formatNumber(controlledValues.lat) }},{{ formatNumber(controlledValues.long) }}
        </p>
        <div class="flex justify-end gap-2 mt-4">
          <button
            :disabled="loading"
            type="button"
            class="btn btn-soft"
            @click="router.back()"
          >
            <Icon name="tabler:arrow-left" size="24" />
            Cancel
          </button>
          <button
            :disabled="loading"
            type="submit"
            class="btn btn-primary"
          >
            <span v-if="loading" class="loading loading-spinner loading-sm" />
            <Icon
              v-else
              name="tabler:circle-plus-filled"
              size="24"
            />

            Add
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
