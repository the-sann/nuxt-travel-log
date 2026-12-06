<script setup lang="ts">
const route = useRoute()
const error = route.query.error || 'An unexpected error occurred.'

</script>

<template>
    <div class=" card container mt-4 min-h-72 text-center mx-auto bg-base-200">

        <div role="alert" class="alert alert-error">
           
            <span>Oh no! {{ error }}</span>
        </div>
        <NuxtLink to="/" class="btn btn-primary mt-4">Back to Home
            <Icon name="tabler:arrow-back" size="20" />
        </NuxtLink>
    </div>
</template>