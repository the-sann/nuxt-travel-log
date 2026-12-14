<script setup lang="ts">
import type { RouteLocationRaw } from "vue-router";

const props = defineProps<{
  label: string;
  icon: string;
  href?: string;
  to?: RouteLocationRaw;
  showLabel: boolean;
  iconColor?: "text-accent" | "text-primary" | "text-secondary";

}>();

const route = useRoute();
</script>

<template>
  <div
    class="tooltip-right block w-full"
    :data-tip="showLabel ? undefined : props.label"
    :class="{ tooltip: !props.showLabel }"
  >
    <NuxtLink
      :class="{ 'bg-base-200': route.path === props.href, 'justify-start': props.showLabel, 'justify-center': !props.showLabel }"
      class="flex gap-2 p-2 hover:bg-base-300 hover:cursor-pointer flex-nowrap w-full"
      :to="props.href || props.to"
    >
      <Icon
        :key="props.icon"
        :name="props.icon"
        size="24"
        class="shrink-0"
        :class="iconColor"
      />
      <Transition name="bounce">
        <span v-if="showLabel" class="text-lg truncate">{{ props.label }}</span>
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

  100% {
    transform: scale(1);
  }
}
</style>
