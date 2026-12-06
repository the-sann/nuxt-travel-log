<script setup lang="ts">
const authStore = useAuthStore()
</script>


<template>
    <button :disabled="authStore.loading" class="btn btn-accent" @click="authStore.signIn">
        <span v-if="authStore.loading" class="loading loading-spinner loading-md"></span>
        <Icon v-else name="tabler:brand-github" size="20" />
        Sign In
    </button>
</template>