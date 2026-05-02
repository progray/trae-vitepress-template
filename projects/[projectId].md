---
title: 项目详情
sidebar: true
sidebarDepth: 2
---

<ProjectDetail :project-id="projectId" />

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vitepress'
import ProjectDetail from '@theme/components/ProjectDetail.vue'

const route = useRoute()

const projectId = computed(() => {
  const path = route.path
  const segments = path.split('/').filter(Boolean)
  const lastSegment = segments[segments.length - 1]
  
  if (lastSegment && lastSegment !== 'index') {
    return lastSegment
  }
  
  return undefined
})
</script>
