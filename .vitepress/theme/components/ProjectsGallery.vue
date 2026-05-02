<script setup lang="ts">
import { ref, computed } from 'vue'
import type { ProjectStatus } from '../types/projects'
import { useProjects } from '../composables/useProjects'
import ProjectCard from './ProjectCard.vue'
import StatusIndicator from './StatusIndicator.vue'

const { getGroupedProjects, getSortedStatuses, getStatusConfig } = useProjects()

const groupedProjects = getGroupedProjects()
const sortedStatuses = getSortedStatuses()

const activeStatus = ref<ProjectStatus | 'all'>('all')

const filteredProjects = computed(() => {
  if (activeStatus.value === 'all') {
    return Object.values(groupedProjects).flat()
  }
  return groupedProjects[activeStatus.value] || []
})

const filteredGroups = computed(() => {
  if (activeStatus.value === 'all') {
    return sortedStatuses.reduce((acc, status) => {
      const projects = groupedProjects[status]
      if (projects && projects.length > 0) {
        acc[status] = projects
      }
      return acc
    }, {} as Record<ProjectStatus, typeof groupedProjects[ProjectStatus]>)
  }
  return {
    [activeStatus.value]: groupedProjects[activeStatus.value] || []
  }
})
</script>

<template>
  <div class="projects-gallery min-h-screen py-8 px-4 md:px-8">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
          项目作品集
        </h1>
        <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          探索我的技术项目，从实验性开发到成熟开源项目
        </p>
      </div>

      <div class="flex flex-wrap justify-center gap-3 mb-10">
        <button
          @click="activeStatus = 'all'"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300"
          :class="[
            activeStatus === 'all'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
              : 'bg-white/10 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-white/20 dark:hover:bg-white/10 border border-white/20 dark:border-white/10 backdrop-blur-md'
          ]"
        >
          <span>全部</span>
          <span
            class="inline-flex items-center justify-center px-2 py-0.5 rounded-full text-xs"
            :class="[
              activeStatus === 'all'
                ? 'bg-white/20 text-white'
                : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300'
            ]"
          >
            {{ Object.values(groupedProjects).flat().length }}
          </span>
        </button>

        <button
          v-for="status in sortedStatuses"
          :key="status"
          @click="activeStatus = status"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300"
          :class="[
            activeStatus === status
              ? 'shadow-lg'
              : 'bg-white/10 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-white/20 dark:hover:bg-white/10 border border-white/20 dark:border-white/10 backdrop-blur-md'
          ]"
          :style="{
            backgroundColor: activeStatus === status ? getStatusConfig(status).color : undefined,
            color: activeStatus === status ? 'white' : undefined,
            boxShadow: activeStatus === status ? `0 8px 24px -6px ${getStatusConfig(status).color}50` : undefined
          }"
        >
          <StatusIndicator :status="status" :size="12" />
          <span>{{ getStatusConfig(status).label }}</span>
          <span
            class="inline-flex items-center justify-center px-2 py-0.5 rounded-full text-xs"
            :class="[
              activeStatus === status
                ? 'bg-white/20 text-white'
                : 'bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300'
            ]"
          >
            {{ groupedProjects[status]?.length || 0 }}
          </span>
        </button>
      </div>

      <div v-if="activeStatus === 'all'" class="space-y-16">
        <template v-for="status in sortedStatuses" :key="status">
          <div v-if="groupedProjects[status]?.length > 0">
            <div class="flex items-center gap-3 mb-6">
              <div
                class="w-1 h-8 rounded-full"
                :style="{ backgroundColor: getStatusConfig(status).color }"
              />
              <div class="flex items-center gap-2">
                <StatusIndicator :status="status" :size="16" />
                <h2 class="text-2xl font-semibold text-gray-900 dark:text-white">
                  {{ getStatusConfig(status).label }}
                </h2>
                <span class="text-sm text-gray-500 dark:text-gray-400">
                  ({{ groupedProjects[status].length }} 个项目)
                </span>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ProjectCard
                v-for="project in groupedProjects[status]"
                :key="project.id"
                :project="project"
              />
            </div>
          </div>
        </template>
      </div>

      <div v-else-if="filteredProjects.length > 0">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProjectCard
            v-for="project in filteredProjects"
            :key="project.id"
            :project="project"
          />
        </div>
      </div>

      <div v-else class="text-center py-20">
        <div class="text-6xl mb-4">🔍</div>
        <p class="text-gray-500 dark:text-gray-400 text-lg">
          暂无该状态的项目
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.projects-gallery {
  background: linear-gradient(
    135deg,
    rgba(249, 250, 251, 0.9) 0%,
    rgba(243, 244, 246, 0.9) 100%
  );
}

.dark .projects-gallery {
  background: linear-gradient(
    135deg,
    rgba(17, 24, 39, 0.9) 0%,
    rgba(31, 41, 55, 0.9) 100%
  );
}
</style>
