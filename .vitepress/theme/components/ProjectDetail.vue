<script setup lang="ts">
import { computed, watch, ref } from 'vue'
import { useData, useRoute } from 'vitepress'
import type { Project } from '../types/projects'
import { useProjects } from '../composables/useProjects'
import { STATUS_CONFIG } from '../types/projects'
import StatusIndicator from './StatusIndicator.vue'
import TechIcon from './TechIcon.vue'

interface Props {
  projectId?: string
  project?: Partial<Project> & { projectId?: string }
}

const props = defineProps<Props>()
const { params } = useData()
const route = useRoute()
const { getProjectById, projects } = useProjects()

const currentProjectId = ref<string | undefined>()

const projectIdFromPath = computed(() => {
  const path = route.path
  const segments = path.split('/').filter(Boolean)
  const lastSegment = segments[segments.length - 1]
  if (lastSegment && lastSegment !== 'index' && lastSegment !== 'projects') {
    return lastSegment
  }
  return undefined
})

function resolveProjectId(): string | undefined {
  const projectIdFromProps = props.project?.id || props.project?.projectId
  if (projectIdFromProps) {
    return projectIdFromProps
  }
  if (props.projectId) {
    return props.projectId
  }
  if (params.value?.projectId) {
    return params.value.projectId as string
  }
  if (projectIdFromPath.value) {
    return projectIdFromPath.value
  }
  return undefined
}

const project = ref<Partial<Project> | undefined>()

function loadProject() {
  const id = resolveProjectId()
  if (id) {
    const fullProject = getProjectById(id)
    if (fullProject) {
      project.value = fullProject
      currentProjectId.value = id
      return
    }
  }
  if (projects.length > 0) {
    project.value = projects[0]
    currentProjectId.value = projects[0].id
  }
}

loadProject()

watch(
  () => [route.path, params.value, props.projectId, props.project],
  () => {
    const newId = resolveProjectId()
    if (newId !== currentProjectId.value) {
      loadProject()
    }
  },
  { deep: true }
)

const statusConfig = computed(() => {
  if (project.value?.status) {
    return STATUS_CONFIG[project.value.status as keyof typeof STATUS_CONFIG]
  }
  return undefined
})
</script>

<template>
  <div v-if="project" class="project-detail-container min-h-screen py-8 px-4 md:px-8">
    <div class="max-w-5xl mx-auto">
      <div class="relative overflow-hidden rounded-2xl mb-8 glass-card-detail">
        <div class="relative h-64 md:h-96 overflow-hidden">
          <img
            :src="project.previewImage"
            :alt="project.name"
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div class="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />
          
          <div class="absolute top-4 right-4 flex items-center gap-2">
            <span
              class="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-md bg-white/20 text-white border border-white/30"
            >
              <StatusIndicator :status="project.status" :size="14" />
              <span>{{ statusConfig?.label }}</span>
            </span>
          </div>

          <div class="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <h1 class="text-3xl md:text-4xl font-bold text-white mb-3 drop-shadow-lg">
              {{ project.name }}
            </h1>
            <p class="text-white/80 text-lg md:text-xl max-w-3xl line-clamp-2">
              {{ project.description }}
            </p>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-2 space-y-8">
          <div class="glass-card-detail rounded-2xl p-6 md:p-8">
            <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              项目描述
            </h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed text-base">
              {{ project.description }}
            </p>
          </div>

          <div class="glass-card-detail rounded-2xl p-6 md:p-8">
            <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 11-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
              </svg>
              技术栈
            </h2>
            <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-6">
              <TechIcon
                v-for="(tech, index) in project.techStack"
                :key="index"
                :tech-name="tech"
                :size="'md'"
              />
            </div>
          </div>
        </div>

        <div class="lg:col-span-1 space-y-6">
          <div class="glass-card-detail rounded-2xl p-6 sticky top-24">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              快速链接
            </h3>
            <div class="space-y-3">
              <a
                :href="project.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-3 p-4 rounded-xl bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200 group"
              >
                <div class="w-10 h-10 rounded-lg bg-gray-900 dark:bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <svg class="w-5 h-5 text-white dark:text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                </div>
                <div class="flex-1">
                  <span class="block font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    GitHub
                  </span>
                  <span class="text-xs text-gray-500 dark:text-gray-400">
                    查看源代码
                  </span>
                </div>
                <svg class="w-4 h-4 text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </a>

              <a
                v-if="project.demoUrl"
                :href="project.demoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-3 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-all duration-200 group"
              >
                <div class="w-10 h-10 rounded-lg bg-blue-500 dark:bg-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                  </svg>
                </div>
                <div class="flex-1">
                  <span class="block font-medium text-blue-900 dark:text-blue-300">
                    在线预览
                  </span>
                  <span class="text-xs text-blue-600 dark:text-blue-400">
                    查看演示
                  </span>
                </div>
                <svg class="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </a>
            </div>

            <div class="mt-6 pt-6 border-t border-gray-200 dark:border-white/10">
              <h4 class="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
                项目状态
              </h4>
              <div class="flex items-center gap-3">
                <StatusIndicator :status="project.status" :size="20" />
                <span class="text-gray-900 dark:text-white font-medium">
                  {{ statusConfig?.label }}
                </span>
              </div>
            </div>

            <div class="mt-6 pt-6 border-t border-gray-200 dark:border-white/10">
              <h4 class="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">
                技术栈数量
              </h4>
              <p class="text-2xl font-bold text-gray-900 dark:text-white">
                {{ project.techStack.length }}
                <span class="text-sm font-normal text-gray-500 dark:text-gray-400 ml-1">
                  项技术
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="flex flex-col items-center justify-center min-h-screen py-20">
    <div class="text-6xl mb-4">🔍</div>
    <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
      项目未找到
    </h2>
    <p class="text-gray-500 dark:text-gray-400">
      请检查项目 ID 是否正确
    </p>
  </div>
</template>

<style scoped>
.project-detail-container {
  background: linear-gradient(
    135deg,
    rgba(249, 250, 251, 0.95) 0%,
    rgba(243, 244, 246, 0.95) 100%
  );
}

:deep(.dark) .project-detail-container {
  background: linear-gradient(
    135deg,
    rgba(17, 24, 39, 0.95) 0%,
    rgba(31, 41, 55, 0.95) 100%
  );
}

.glass-card-detail {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow: 
    0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -2px rgba(0, 0, 0, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.5);
}

:deep(.dark) .glass-card-detail {
  background: rgba(30, 41, 59, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 
    0 4px 6px -1px rgba(0, 0, 0, 0.3),
    0 2px 4px -2px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
