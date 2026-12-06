<script setup lang="ts">
const authStore = useAuthStore()
</script>


<template>
    <div v-if="!authStore.loading && authStore.user" class="dropdown dropdown-end">
        <div tabindex="0" role="button" class="btn m-1">
            <div class="avatar" v-if="authStore.user.image">
                <div class="ring-primary ring-offset-base-100 w-8 rounded-full ring-2 ring-offset-2">
                    <img :alt="authStore.user.name"
                        :src="authStore.user.image" />
                </div>
            </div>
            {{ authStore.user.name }}
        </div>
        <ul tabindex="-1" class="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
            <li>
                <NuxtLink to="/sign-out">
                    <Icon name="tabler:logout" size="20" />
                Sign Out
            </NuxtLink>
                </li>
        </ul>
    </div>
    <button v-else :disabled="authStore.loading" class="btn btn-accent" @click="authStore.signIn">
        <span v-if="authStore.loading" class="loading loading-spinner loading-md"></span>
        <Icon v-else name="tabler:brand-github" size="20" />
        Sign In
    </button>
</template>