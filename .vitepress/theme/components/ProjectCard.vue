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

const statusConfig = computed(() => STATUS_CONFIG[props.project.status])

const statusColors: Record<ProjectStatus, string> = {
  Development: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
  Internal: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  Public: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  Archived: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300'
}
</script>

<template>
  <div
    class="project-card group relative overflow-hidden rounded-xl cursor-pointer"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <div class="absolute inset-0 overflow-hidden rounded-xl">
      <div
        v-if="isHovered"
        class="shimmer-line absolute inset-y-0 w-32 transform-gpu"
      />
    </div>

    <div
      class="glass-card relative h-full rounded-xl transition-all duration-300 ease-out"
      :class="{
        'scale-105 shadow-2xl': isHovered,
        'scale-100': !isHovered
      }"
    >
      <div class="relative h-40 overflow-hidden rounded-t-xl">
        <img
          :src="project.previewImage"
          :alt="project.name"
          class="w-full h-full object-cover transition-transform duration-500"
          :class="{ 'scale-110': isHovered }"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div class="absolute top-3 right-3 flex items-center gap-2">
          <span
            class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-sm"
            :class="statusColors[project.status]"
          >
            <StatusIndicator :status="project.status" :size="12" />
            <span>{{ statusConfig.label }}</span>
          </span>
        </div>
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
            class="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-white/50 dark:bg-white/5 text-gray-700 dark:text-gray-300 border border-white/30 dark:border-white/10"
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
            class="inline-flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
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
            class="inline-flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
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

.shimmer-line {
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.4) 50%,
    transparent 100%
  );
  animation: shimmer 1.5s ease-in-out;
  filter: blur(8px);
}

.dark .shimmer-line {
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.15) 50%,
    transparent 100%
  );
}

@keyframes shimmer {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
