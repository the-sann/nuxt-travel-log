<script lang="ts" setup>
import type { FetchError } from "ofetch";

import { toTypedSchema } from "@vee-validate/zod";

import type { NoinatimResult } from "~/lib/types";

import { SearchSchema } from "~/lib/zod-schemas";

import getFetchErrorMessage from "../../utils/get-fetch-error-message";

const emit = defineEmits<{
  resultSelected: [result: NoinatimResult];
}>();
const searchResults = ref<NoinatimResult[]>([]);
const loading = ref(false);
const errorMessage = ref("");
const hasSearched = ref(false);

const form = useTemplateRef("form");

async function onSubmit(query: Record<string, string>) {
  try {
    loading.value = true;
    hasSearched.value = true;
    searchResults.value = [];
    errorMessage.value = "";
    const result = await $fetch("/api/search", {
      query,
    });
    searchResults.value = result;
  }
  catch (e) {
    const error = e as FetchError;
    errorMessage.value = getFetchErrorMessage(error);
  }
  loading.value = false;
}
function setLocation(result: NoinatimResult) {
  emit("resultSelected", result);
  hasSearched.value = false;
  searchResults.value = [];
  errorMessage.value = "";
  if (form.value) {
    form.value.resetForm();
  }
}
</script>

<template>
  <div class="flex flex-col gap-2">
    <div class="text-xs italic flex justify-start gap-1">
      <span> Search results provided by:</span> <a
        target="_blank"
        class="link"
        rel="noopener nofollow"
        href="https://nominatim.openstreetmap.org/ui/search.html"
      >nominatim</a>
    </div>
    <Form
      ref="form"
      v-slot="{ errors }"
      class="join"
      :validation-schema="toTypedSchema(SearchSchema)"
      :initial-values="{ q: '' }"
      @submit="onSubmit"
    >
      <div>
        <label class="input join-item" :class="{ 'input-error': errors.q }">
          <Icon name="tabler:search" />
          <Field
            name="q"
            type="text"
            required
            placeholder="Search for a location"
            :disabled="loading"
          /></label>
        <div v-if="errors.q" class="text-error">
          {{ errors.q }}
        </div>
      </div>
      <button
        type="submit"
        class="btn btn-neutral join-item"
        :disabled="loading"
      >
        Search
      </button>
    </Form>

    <div
      v-if="!loading && errorMessage"
      role="alert"
      class="alert alert-error"
    >
      <Icon name="tabler:alert-triangle" />
      <span>{{ errorMessage }}</span>
    </div>
    <div v-if="loading" class="flex justify-center mt-3">
      <div class="loading loading-lg" />
    </div>
    <div
      v-if="!loading && hasSearched && !searchResults.length"
      role="alert"
      class="alert alert-warning"
    >
      <Icon name="tabler:alert-triangle" />
      <span>No result found !</span>
    </div>
    <div class="flex flex-col gap-2 overflow-auto max-h-60 ">
      <div
        v-for="result in searchResults"
        :key="result.place_id"
        class="card card-sm bg-base-100"
      >
        <div class="card-body">
          <h5 class="card-title">
            {{ result.display_name }}
          </h5>
          <div class="justify-end card-actions">
            <button class="btn btn-secondary btn-sm" @click="setLocation(result)">
              Set Location
              <Icon name="tabler:map-pin-share" size="20" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
