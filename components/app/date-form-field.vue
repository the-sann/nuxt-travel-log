<script lang="ts" setup>
const props = defineProps<{
  error?: string;
  label: string;
  value: number;
  name: string;
  type?: "text" | "textarea";
  disabled?: boolean;
}>();

const { handleBlur, value: inputValue, handleChange } = useField<number>(props.name, {
  initialvalue: props.value,
});

function dateChanged(event: Event) {
  const target = event.target as HTMLInputElement;
  handleChange(new Date(target.value).getTime());
}
</script>

<template>
  <fieldset class="fieldset">
    <legend class="fieldset-legend">
      {{ props.label }}
    </legend>
    <input
      :disabled="disabled"
      :name="props.name"
      :value="formatDate(inputValue)"
      type="date"
      class="w-full input"
      :class="{ 'input-error': props.error }"
      @change="dateChanged"
      @blur="handleBlur"
    >
    <p v-if="props.error" class="fieldset-label text-error">
      {{ props.error }}
    </p>
  </fieldset>
</template>
