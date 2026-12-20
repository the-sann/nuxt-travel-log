<script lang="ts" setup>
import { CENTER_PHNOM_PEHNH } from "~/lib/db/constanst";
import { InsertLocationLog } from "~/lib/db/schema";

const props = defineProps<{
  initialValues?: InsertLocationLog;
  onSubmit: (location: InsertLocationLog) => Promise<any>;
  onSubmitComplete: () => void;
  submitLabel: string;
  submitIcon: string;

}>();

const initialValues = {
  name: "",
  startedAt: Date.now() - (24 * 60 * 60 * 1000),
  endedAt: Date.now(),
  description: "",
  long: (CENTER_PHNOM_PEHNH as [number, number])[0],
  lat: (CENTER_PHNOM_PEHNH as [number, number])[1],
};
</script>

<template>
  <location-base-form
    v-slot="{ errors, loading }"
    :schema="InsertLocationLog"
    :zoom="16"
    :on-submit
    :on-submit-complete
    :submit-label
    :submit-icon
    :initial-values="props.initialValues || initialValues"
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
    <app-date-form-field
      :value="initialValues.startedAt"
      :disabled="loading"
      name="startedAt"
      label="Started At"
      :error="errors.startedAt"
    />
    <app-date-form-field
      :value="initialValues.endedAt"
      :disabled="loading"
      name="endedAt"
      label="Ended At"
      :error="errors.endedAt"
    />
  </location-base-form>
</template>
