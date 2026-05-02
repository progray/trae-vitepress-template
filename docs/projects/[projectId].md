---
title: {{ $params.name }}
sidebar: true
sidebarDepth: 2
---

<script setup lang="ts">
import { useData } from 'vitepress'
import ProjectDetail from '@theme/components/ProjectDetail.vue'

const { params } = useData()
</script>

<ProjectDetail :project-id="params.projectId" :project="params" />
