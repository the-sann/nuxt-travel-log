<script setup lang="ts">
const authStore = useAuthStore()
onMounted( () => {
     authStore.signOut()
   
})
</script>

<template>
    <div class=" card container mt-4 min-h-72 text-center mx-auto bg-base-200 flex flex-col items-center justify-center">
        <span class="loading loading-spinner loading-xl"></span>
    </div>
</template>