<script lang="ts" setup generic="T extends LatLongItem">
import type { FetchError } from "ofetch";
import type { z } from "zod";

import { toTypedSchema } from "@vee-validate/zod";

import type { LatLongItem, NoinatimResult } from "~/lib/types";

import { CENTER_PHNOM_PEHNH } from "~/lib/db/constanst";

const props = defineProps<{
  initialValues: T | null;
  schema: z.ZodType<T>;
  onSubmit: (location: T) => Promise<any>;
  onSubmitComplete: () => void;
  submitLabel: string;
  submitIcon: string;
  zoom: number;

}>();

const router = useRouter();
const mapStore = useMapStore();
const submitError = ref("");
const submitted = ref(false);
const loading = ref(false);

const { handleSubmit, errors, meta, setErrors, setFieldValue, controlledValues } = useForm({
  validationSchema: toTypedSchema(props.schema),
  initialValues: props.initialValues,
});

const onSubmit = handleSubmit(async (values: T) => {
  try {
    submitError.value = "";
    loading.value = true;
    await props.onSubmit(values);
    submitted.value = true;
    props.onSubmitComplete();
  }
  catch (e) {
    const error = e as FetchError;

    if (error.data?.data) {
      setErrors(error.data?.data);
    }
    submitError.value = getFetchErrorMessage(error);
  }
  loading.value = false;
});
function searchResultSelected(result: NoinatimResult) {
  setFieldValue("name", result.display_name);
  mapStore.addedPoint = {
    id: 1,
    name: "Added Point",
    description: "",
    long: Number(result.lon),
    lat: Number(result.lat),
    centerMap: true,
  };
}
onMounted(() => {
  mapStore.addedPoint = {
    id: 1,
    name: "Added Point",
    description: "",
    long: props.initialValues?.long || (CENTER_PHNOM_PEHNH as [number, number])[0],
    lat: props.initialValues?.lat || (CENTER_PHNOM_PEHNH as [number, number])[1],
    zoom: props.zoom,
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

effect(() => {
  if (mapStore.addedPoint) {
    setFieldValue("long", mapStore.addedPoint.long);
    setFieldValue("lat", mapStore.addedPoint.lat);
  }
});

function formatNumber(value?: number) {
  if (!value) {
    return 0;
  }
  return value.toFixed(5);
}
</script>

<template>
  <div
    v-if="submitError"
    role="alert"
    class="alert alert-error"
  >
    <span>{{ submitError }}</span>
  </div>
  <div class="flex flex-col gap-4">
    <form @submit.prevent="onSubmit">
      <slot :errors="errors" :loading />
      <p class="text-xs text-gray-400">
        Current Coordinate: {{ formatNumber(controlledValues.lat) }},{{ formatNumber(controlledValues.long) }}
      </p>
      <div class="mt-4">
        <p>To set coordinate:</p>
        <ul class="ml-4 list-disc text-sm mt-3">
          <li>Drag the <Icon name="tabler:map-pin-filled text-warning " size="24" /> marker to your desired location</li>
          <li>Double click on the map</li>
          <li>Search to Coordinate</li>
        </ul>
      </div>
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
            :name="props.submitIcon"
            size="24"
          />

          {{ props.submitLabel }}
        </button>
      </div>
    </form>
    <div class="divider" />
    <app-place-search @result-selected="searchResultSelected" />
  </div>
</template>
