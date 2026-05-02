<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Project, ProjectStatus } from '../types/projects'
import { STATUS_CONFIG } from '../types/projects'
import StatusIndicator from './StatusIndicator.vue'

interface Props {
  project: Project
}

const props = defineProps<Props>()

const isHovered = ref(false)
const cardRef = ref<HTMLElement | null>(null)
const mousePosition = ref({ x: 0, y: 0 })

const statusConfig = computed(() => STATUS_CONFIG[props.project.status])

const statusColors: Record<ProjectStatus, string> = {
  Development: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
  Internal: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  Public: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  Archived: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300'
}

function handleMouseMove(event: MouseEvent) {
  if (!cardRef.value) return
  const rect = cardRef.value.getBoundingClientRect()
  mousePosition.value = {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  }
}
</script>

<template>
  <div
    ref="cardRef"
    class="project-card group relative overflow-hidden rounded-xl cursor-pointer"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
    @mousemove="handleMouseMove"
  >
    <div class="shimmer-overlay absolute inset-0 pointer-events-none overflow-hidden rounded-xl z-10">
      <div
        v-if="isHovered"
        class="shimmer-border-glow"
      />
      <Transition name="shimmer-primary"
        v-if="isHovered"
        class="shimmer-line-primary absolute inset-y-0 w-64"
      />
      <div
        v-if="isHovered"
        class="shimmer-edge absolute inset-0"
      />
      <div
        v-if="isHovered"
        class="shimmer-sparkle absolute"
        :style="{
          left: mousePosition.x - 60 + 'px',
          top: mousePosition.y - 60 + 'px',
        }"
      />
    </div>

    <div
      class="glass-card relative h-full rounded-xl transition-all duration-300 ease-out"
      :class="{
        'scale-105 shadow-2xl': isHovered,
        'scale-100': !isHovered
      }"
    >
      <div class="image-container relative h-40 overflow-hidden rounded-t-xl">
        <img
          :src="project.previewImage"
          :alt="project.name"
          class="w-full h-full object-cover transition-transform duration-500"
          :class="{ 'scale-110': isHovered }"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div class="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/40" />
        <div class="absolute top-3 right-3 flex items-center gap-2">
          <span
            class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-md"
            :class="statusColors[project.status]"
          >
            <StatusIndicator :status="project.status" :size="12" />
            <span>{{ statusConfig.label }}</span>
          </span>
        </div>
        <div
          v-if="isHovered"
          class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-100"
        />
      </div>

      <div class="p-5">
        <h3 class="text-lg font-semibold mb-2 text-gray-900 dark:text-white transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
          {{ project.name }}
        </h3>

        <p class="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 leading-relaxed">
          {{ project.description }}
        </p>

        <div class="flex flex-wrap gap-1.5 mb-4">
          <span
            v-for="(tech, index) in project.techStack.slice(0, 4)"
            :key="index"
            class="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-white/50 dark:bg-white/5 text-gray-700 dark:text-gray-300 border border-white/30 dark:border-white/10 backdrop-blur-sm transition-all duration-200"
            :class="{
              'bg-white/70 dark:bg-white/10 border-blue-300/50 dark:border-blue-500/30': isHovered
            }"
          >
            {{ tech }}
          </span>
          <span
            v-if="project.techStack.length > 4"
            class="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-white/50 dark:bg-white/5 text-gray-500 dark:text-gray-400 border border-white/30 dark:border-white/10"
          >
            +{{ project.techStack.length - 4 }}
          </span>
        </div>

        <div class="flex items-center gap-3 pt-3 border-t border-white/20 dark:border-white/10">
          <a
            :href="project.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-200 hover:scale-105"
          >
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            <span>GitHub</span>
          </a>
          <a
            v-if="project.demoUrl"
            :href="project.demoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 hover:scale-105"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
            </svg>
            <span>预览</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.project-card {
  perspective: 1000px;
}

.shimmer-overlay {
  border-radius: inherit;
}

.shimmer-line-primary {
  background: linear-gradient(
    105deg,
    transparent 0%,
    rgba(59, 130, 246, 0.15) 20%,
    rgba(96, 165, 250, 0.3) 35%,
    rgba(255, 255, 255, 0.8) 50%,
    rgba(96, 165, 250, 0.3) 65%,
    rgba(59, 130, 246, 0.15) 80%,
    transparent 100%
  );
  animation: shimmer-sweep 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  filter: blur(2px);
}

:deep(.dark) .shimmer-line-primary {
  background: linear-gradient(
    105deg,
    transparent 0%,
    rgba(147, 197, 253, 0.2) 20%,
    rgba(191, 219, 254, 0.4) 35%,
    rgba(255, 255, 255, 0.6) 50%,
    rgba(191, 219, 254, 0.4) 65%,
    rgba(147, 197, 253, 0.2) 80%,
    transparent 100%
  );
}

.shimmer-edge {
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(59, 130, 246, 0.1) 20%,
    rgba(147, 197, 253, 0.2) 35%,
    rgba(255, 255, 255, 0.4) 50%,
    rgba(147, 197, 253, 0.2) 65%,
    rgba(59, 130, 246, 0.1) 80%,
    transparent 100%
  );
  animation: shimmer-edge-glow 2.2s ease-in-out infinite;
  background-size: 200% 100%;
  filter: blur(4px);
}

:deep(.dark) .shimmer-edge {
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(96, 165, 250, 0.15) 20%,
    rgba(147, 197, 253, 0.25) 35%,
    rgba(191, 219, 254, 0.35) 50%,
    rgba(147, 197, 253, 0.25) 65%,
    rgba(96, 165, 250, 0.15) 80%,
    transparent 100%
  );
}

.shimmer-sparkle {
  width: 120px;
  height: 120px;
  background: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.9) 0%,
    rgba(147, 197, 253, 0.5) 25%,
    rgba(59, 130, 246, 0.2) 50%,
    transparent 70%
  );
  animation: sparkle 1.2s ease-out forwards;
  pointer-events: none;
  filter: blur(3px);
}

:deep(.dark) .shimmer-sparkle {
  background: radial-gradient(
    circle,
    rgba(255, 255, 255, 0.7) 0%,
    rgba(147, 197, 253, 0.4) 25%,
    rgba(96, 165, 250, 0.15) 50%,
    transparent 70%
  );
}

.shimmer-border-glow {
  position: absolute;
  inset: -1px;
  pointer-events: none;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(59, 130, 246, 0.3) 30%,
    rgba(147, 197, 253, 0.5) 50%,
    rgba(59, 130, 246, 0.3) 70%,
    transparent 100%
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  animation: border-glow 2.5s ease-in-out infinite;
  background-size: 200% 100%;
}

:deep(.dark) .shimmer-border-glow {
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(96, 165, 250, 0.2) 30%,
    rgba(147, 197, 253, 0.35) 50%,
    rgba(96, 165, 250, 0.2) 70%,
    transparent 100%
  );
}

@keyframes shimmer-sweep {
  0% {
    transform: translateX(-200%);
  }
  100% {
    transform: translateX(500%);
  }
}

@keyframes shimmer-edge-glow {
  0%, 100% {
    background-position: 200% center;
    opacity: 0.4;
  }
  50% {
    background-position: -200% center;
    opacity: 0.8;
  }
}

@keyframes sparkle {
  0% {
    transform: scale(0.3);
    opacity: 1;
  }
  50% {
    transform: scale(1.5);
    opacity: 0.6;
  }
  100% {
    transform: scale(3);
    opacity: 0;
  }
}

@keyframes border-glow {
  0%, 100% {
    background-position: 200% center;
    opacity: 0;
  }
  25% {
    background-position: 100% center;
    opacity: 0.6;
  }
  50% {
    background-position: 0% center;
    opacity: 1;
  }
  75% {
    background-position: -100% center;
    opacity: 0.6;
  }
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.glass-card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow: 
    0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -2px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.5);
}

:deep(.dark) .glass-card {
  background: rgba(30, 41, 59, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 
    0 4px 6px -1px rgba(0, 0, 0, 0.3),
    0 2px 4px -2px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

.glass-card:hover {
  box-shadow: 
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04),
    inset 0 1px 0 rgba(255, 255, 255, 0.6);
}

:deep(.dark) .glass-card:hover {
  box-shadow: 
    0 20px 25px -5px rgba(0, 0, 0, 0.4),
    0 10px 10px -5px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

.image-container::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.1) 0%,
    transparent 50%,
    transparent 100%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
}

:deep(.group:hover) .image-container::after {
  opacity: 1;
}

:deep(.dark) .image-container::after {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.05) 0%,
    transparent 50%,
    transparent 100%
  );
}
</style>
