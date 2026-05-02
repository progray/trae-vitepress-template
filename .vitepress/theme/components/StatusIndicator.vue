<script setup lang="ts">
import { computed } from 'vue'
import type { ProjectStatus } from '../types/projects'
import { STATUS_CONFIG } from '../types/projects'

interface Props {
  status: ProjectStatus
  size?: number
}

const props = withDefaults(defineProps<Props>(), {
  size: 16
})

const statusConfig = computed(() => STATUS_CONFIG[props.status])
</script>

<template>
  <div
    class="relative inline-flex items-center justify-center"
    :style="{ width: size + 'px', height: size + 'px' }"
  >
    <div
      class="absolute inset-0 rounded-full animate-ping opacity-75"
      :style="{
        backgroundColor: statusConfig.color,
        animationDuration: '2s',
        animationIterationCount: 'infinite'
      }"
    />
    <svg
      :width="size"
      :height="size"
      viewBox="0 0 24 24"
      class="relative"
    >
      <defs>
        <radialGradient :id="`glow-${status}`" cx="50%" cy="50%" r="50%">
          <stop offset="0%" :stop-color="statusConfig.color" stop-opacity="1" />
          <stop offset="70%" :stop-color="statusConfig.color" stop-opacity="0.5" />
          <stop offset="100%" :stop-color="statusConfig.color" stop-opacity="0" />
        </radialGradient>
      </defs>
      <circle
        cx="12"
        cy="12"
        r="10"
        :fill="`url(#glow-${status})`"
      />
      <circle
        cx="12"
        cy="12"
        r="6"
        :fill="statusConfig.color"
        class="animate-breathing"
        :style="{
          animationDuration: '2s',
          animationIterationCount: 'infinite'
        }"
      />
      <circle
        cx="10"
        cy="10"
        r="2"
        fill="rgba(255, 255, 255, 0.6)"
      />
    </svg>
  </div>
</template>

<style scoped>
@keyframes breathing {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.1);
  }
}

.animate-breathing {
  animation: breathing 2s ease-in-out infinite;
}
</style>
