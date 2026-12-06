<script setup lang="ts">

const props = defineProps<{
    label: string
    icon: string
    href: string
    showLabel: boolean

}>()

const route = useRoute()

</script>


<template>

    <div class="tooltip-right" :data-tip="showLabel ? undefined : props.label"
        :class="{ 'tooltip-open': !props.showLabel }">

        <NuxtLink
            :class="{ 'bg-base-200': route.path === props.href, 'justify-start': props.showLabel, 'justify-center': !props.showLabel }"
            class="flex gap-2 p-2 hover:bg-base-300 hover:cursor-pointer flex-nowrap" :to="props.href">
            <Icon :name="props.icon" size=24 />
            <Transition name="bounce-in">
                <span v-if="showLabel" class="text-lg">{{ props.label }}</span>
            </Transition>
        </NuxtLink>
    </div>



</template>

<style scoped>
.bounce-enter-active {
    animation: bounce-in 0.5s;
}

.bounce-leave-active {
    animation: bounce-in 0.5s reverse;
}

@keyframes bounce-in {
    0% {
        transform: scale(0);
    }

    50% {
        transform: scale(1.25);
    }

    100% {
        transform: scale(1);
    }
}
</style>