<script lang="ts" setup>
import { CENTER_PHNOM_PEHNH } from "~/lib/db/constanst";
import { InsertLocation } from "~/lib/db/schema";

const props = defineProps<{
  initialValues?: InsertLocation;
  onSubmit: (location: InsertLocation) => Promise<any>;
  onSubmitComplete: () => void;
  submitLabel: string;
  submitIcon: string;
  zoom?: number;

}>();
</script>

<template>
  <location-base-form
    v-slot="{ errors, loading }"
    :zoom="props.zoom || 12"
    :schema="InsertLocation"
    :on-submit
    :on-submit-complete
    :submit-label
    :submit-icon
    :initial-values="props.initialValues
      || {
        name: '',
        description: '',
        long: (CENTER_PHNOM_PEHNH as [number, number])[0],
        lat: (CENTER_PHNOM_PEHNH as [number, number])[1] }"
  >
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
  </location-base-form>
</template>
