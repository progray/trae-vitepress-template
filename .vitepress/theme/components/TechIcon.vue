<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  techName: string
  size?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md'
})

const sizeMap = {
  sm: { container: 'w-8 h-8', icon: 'w-4 h-4', text: 'text-xs' },
  md: { container: 'w-12 h-12', icon: 'w-6 h-6', text: 'text-sm' },
  lg: { container: 'w-16 h-16', icon: 'w-8 h-8', text: 'text-base' }
}

const sizeClasses = computed(() => sizeMap[props.size])

const techIcons: Record<string, { icon: string; color: string; bgColor: string }> = {
  'Vue': { icon: 'vue', color: '#42b883', bgColor: 'bg-emerald-100 dark:bg-emerald-900/30' },
  'Vue 3': { icon: 'vue', color: '#42b883', bgColor: 'bg-emerald-100 dark:bg-emerald-900/30' },
  'Vue.js': { icon: 'vue', color: '#42b883', bgColor: 'bg-emerald-100 dark:bg-emerald-900/30' },
  'React': { icon: 'react', color: '#61dafb', bgColor: 'bg-cyan-100 dark:bg-cyan-900/30' },
  'TypeScript': { icon: 'typescript', color: '#3178c6', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'TS': { icon: 'typescript', color: '#3178c6', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'JavaScript': { icon: 'javascript', color: '#f7df1e', bgColor: 'bg-yellow-100 dark:bg-yellow-900/30' },
  'JS': { icon: 'javascript', color: '#f7df1e', bgColor: 'bg-yellow-100 dark:bg-yellow-900/30' },
  'Node.js': { icon: 'nodejs', color: '#339933', bgColor: 'bg-green-100 dark:bg-green-900/30' },
  'Node': { icon: 'nodejs', color: '#339933', bgColor: 'bg-green-100 dark:bg-green-900/30' },
  'Python': { icon: 'python', color: '#3776ab', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'Go': { icon: 'go', color: '#00add8', bgColor: 'bg-cyan-100 dark:bg-cyan-900/30' },
  'Golang': { icon: 'go', color: '#00add8', bgColor: 'bg-cyan-100 dark:bg-cyan-900/30' },
  'Rust': { icon: 'rust', color: '#dea584', bgColor: 'bg-orange-100 dark:bg-orange-900/30' },
  'PHP': { icon: 'php', color: '#777bb4', bgColor: 'bg-purple-100 dark:bg-purple-900/30' },
  'Java': { icon: 'java', color: '#ed8b00', bgColor: 'bg-orange-100 dark:bg-orange-900/30' },
  'C++': { icon: 'cpp', color: '#00599c', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'C#': { icon: 'csharp', color: '#68217a', bgColor: 'bg-purple-100 dark:bg-purple-900/30' },
  'Svelte': { icon: 'svelte', color: '#ff3e00', bgColor: 'bg-red-100 dark:bg-red-900/30' },
  'Next.js': { icon: 'nextjs', color: '#000000', bgColor: 'bg-gray-100 dark:bg-gray-800' },
  'Nuxt': { icon: 'nuxt', color: '#00dc82', bgColor: 'bg-emerald-100 dark:bg-emerald-900/30' },
  'Nuxt.js': { icon: 'nuxt', color: '#00dc82', bgColor: 'bg-emerald-100 dark:bg-emerald-900/30' },
  'Vite': { icon: 'vite', color: '#646cff', bgColor: 'bg-indigo-100 dark:bg-indigo-900/30' },
  'VitePress': { icon: 'vite', color: '#646cff', bgColor: 'bg-indigo-100 dark:bg-indigo-900/30' },
  'Webpack': { icon: 'webpack', color: '#8dd6f9', bgColor: 'bg-cyan-100 dark:bg-cyan-900/30' },
  'Rollup': { icon: 'rollup', color: '#ec4a3f', bgColor: 'bg-red-100 dark:bg-red-900/30' },
  'TailwindCSS': { icon: 'tailwind', color: '#06b6d4', bgColor: 'bg-cyan-100 dark:bg-cyan-900/30' },
  'Tailwind': { icon: 'tailwind', color: '#06b6d4', bgColor: 'bg-cyan-100 dark:bg-cyan-900/30' },
  'UnoCSS': { icon: 'unocss', color: '#333333', bgColor: 'bg-gray-100 dark:bg-gray-800' },
  'SCSS': { icon: 'sass', color: '#cc6699', bgColor: 'bg-pink-100 dark:bg-pink-900/30' },
  'Sass': { icon: 'sass', color: '#cc6699', bgColor: 'bg-pink-100 dark:bg-pink-900/30' },
  'PostgreSQL': { icon: 'postgresql', color: '#4169e1', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'Postgres': { icon: 'postgresql', color: '#4169e1', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'MySQL': { icon: 'mysql', color: '#4479a1', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'MongoDB': { icon: 'mongodb', color: '#47a248', bgColor: 'bg-green-100 dark:bg-green-900/30' },
  'Mongo': { icon: 'mongodb', color: '#47a248', bgColor: 'bg-green-100 dark:bg-green-900/30' },
  'Redis': { icon: 'redis', color: '#dc382d', bgColor: 'bg-red-100 dark:bg-red-900/30' },
  'SQLite': { icon: 'sqlite', color: '#003b57', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'Docker': { icon: 'docker', color: '#2496ed', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'Kubernetes': { icon: 'kubernetes', color: '#326ce5', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'K8s': { icon: 'kubernetes', color: '#326ce5', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'AWS': { icon: 'aws', color: '#ff9900', bgColor: 'bg-orange-100 dark:bg-orange-900/30' },
  'Azure': { icon: 'azure', color: '#0078d4', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'GCP': { icon: 'gcp', color: '#4285f4', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'Git': { icon: 'git', color: '#f05032', bgColor: 'bg-red-100 dark:bg-red-900/30' },
  'GitHub': { icon: 'github', color: '#181717', bgColor: 'bg-gray-100 dark:bg-gray-800' },
  'GraphQL': { icon: 'graphql', color: '#e10098', bgColor: 'bg-pink-100 dark:bg-pink-900/30' },
  'REST': { icon: 'api', color: '#0096d6', bgColor: 'bg-cyan-100 dark:bg-cyan-900/30' },
  'gRPC': { icon: 'grpc', color: '#244c5a', bgColor: 'bg-slate-100 dark:bg-slate-900/30' },
  'WebSocket': { icon: 'websocket', color: '#ff6b35', bgColor: 'bg-orange-100 dark:bg-orange-900/30' },
  'Prisma': { icon: 'prisma', color: '#2d3748', bgColor: 'bg-gray-100 dark:bg-gray-800' },
  'Drizzle': { icon: 'drizzle', color: '#c5f74a', bgColor: 'bg-lime-100 dark:bg-lime-900/30' },
  'Express': { icon: 'express', color: '#000000', bgColor: 'bg-gray-100 dark:bg-gray-800' },
  'Express.js': { icon: 'express', color: '#000000', bgColor: 'bg-gray-100 dark:bg-gray-800' },
  'NestJS': { icon: 'nestjs', color: '#e0234e', bgColor: 'bg-red-100 dark:bg-red-900/30' },
  'FastAPI': { icon: 'fastapi', color: '#009688', bgColor: 'bg-teal-100 dark:bg-teal-900/30' },
  'Django': { icon: 'django', color: '#092e20', bgColor: 'bg-green-100 dark:bg-green-900/30' },
  'Flask': { icon: 'flask', color: '#000000', bgColor: 'bg-gray-100 dark:bg-gray-800' },
  'TensorFlow': { icon: 'tensorflow', color: '#ff6f00', bgColor: 'bg-orange-100 dark:bg-orange-900/30' },
  'PyTorch': { icon: 'pytorch', color: '#ee4c2c', bgColor: 'bg-red-100 dark:bg-red-900/30' },
  'OpenAI': { icon: 'openai', color: '#10a37f', bgColor: 'bg-emerald-100 dark:bg-emerald-900/30' },
  'Stripe': { icon: 'stripe', color: '#635bff', bgColor: 'bg-indigo-100 dark:bg-indigo-900/30' },
  'Firebase': { icon: 'firebase', color: '#ffca28', bgColor: 'bg-yellow-100 dark:bg-yellow-900/30' },
  'Supabase': { icon: 'supabase', color: '#3ecf8e', bgColor: 'bg-emerald-100 dark:bg-emerald-900/30' },
  'Three.js': { icon: 'threejs', color: '#000000', bgColor: 'bg-gray-100 dark:bg-gray-800' },
  'WebGL': { icon: 'webgl', color: '#990000', bgColor: 'bg-red-100 dark:bg-red-900/30' },
  'Canvas': { icon: 'canvas', color: '#e34c26', bgColor: 'bg-red-100 dark:bg-red-900/30' },
  'D3.js': { icon: 'd3', color: '#f9a03c', bgColor: 'bg-orange-100 dark:bg-orange-900/30' },
  'Chart.js': { icon: 'chartjs', color: '#ff6384', bgColor: 'bg-pink-100 dark:bg-pink-900/30' },
  'ECharts': { icon: 'echarts', color: '#e43961', bgColor: 'bg-pink-100 dark:bg-pink-900/30' },
  'Storybook': { icon: 'storybook', color: '#ff4785', bgColor: 'bg-pink-100 dark:bg-pink-900/30' },
  'Jest': { icon: 'jest', color: '#c21325', bgColor: 'bg-red-100 dark:bg-red-900/30' },
  'Vitest': { icon: 'vitest', color: '#6e9f18', bgColor: 'bg-lime-100 dark:bg-lime-900/30' },
  'Cypress': { icon: 'cypress', color: '#17202c', bgColor: 'bg-gray-100 dark:bg-gray-800' },
  'Playwright': { icon: 'playwright', color: '#2e933c', bgColor: 'bg-green-100 dark:bg-green-900/30' },
  'Pinia': { icon: 'pinia', color: '#ecb731', bgColor: 'bg-yellow-100 dark:bg-yellow-900/30' },
  'Vuex': { icon: 'vuex', color: '#42b883', bgColor: 'bg-emerald-100 dark:bg-emerald-900/30' },
  'Redux': { icon: 'redux', color: '#764abc', bgColor: 'bg-purple-100 dark:bg-purple-900/30' },
  'Zustand': { icon: 'zustand', color: '#4a3f35', bgColor: 'bg-amber-100 dark:bg-amber-900/30' },
  'Element Plus': { icon: 'element', color: '#409eff', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'Element UI': { icon: 'element', color: '#409eff', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'Ant Design': { icon: 'antd', color: '#1890ff', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'Ant Design Vue': { icon: 'antd', color: '#1890ff', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'Headless UI': { icon: 'headlessui', color: '#66e3ff', bgColor: 'bg-cyan-100 dark:bg-cyan-900/30' },
  'Radix UI': { icon: 'radix', color: '#161618', bgColor: 'bg-gray-100 dark:bg-gray-800' },
  'Framer Motion': { icon: 'framer', color: '#0055ff', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'GSAP': { icon: 'gsap', color: '#88ce02', bgColor: 'bg-lime-100 dark:bg-lime-900/30' },
  'Axios': { icon: 'axios', color: '#5a29e4', bgColor: 'bg-purple-100 dark:bg-purple-900/30' },
  'TanStack Query': { icon: 'tanstack', color: '#ff4154', bgColor: 'bg-red-100 dark:bg-red-900/30' },
  'React Query': { icon: 'tanstack', color: '#ff4154', bgColor: 'bg-red-100 dark:bg-red-900/30' },
  'SWR': { icon: 'swr', color: '#000000', bgColor: 'bg-gray-100 dark:bg-gray-800' },
  'tRPC': { icon: 'trpc', color: '#2596be', bgColor: 'bg-cyan-100 dark:bg-cyan-900/30' },
  'Zod': { icon: 'zod', color: '#3e67b1', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'Yup': { icon: 'yup', color: '#5d54a4', bgColor: 'bg-purple-100 dark:bg-purple-900/30' },
  'Monaco Editor': { icon: 'monaco', color: '#007acc', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'Codemirror': { icon: 'codemirror', color: '#d30771', bgColor: 'bg-pink-100 dark:bg-pink-900/30' },
  'Markdown-it': { icon: 'markdown', color: '#083fa1', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'KaTeX': { icon: 'katex', color: '#2e64b0', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'Mermaid': { icon: 'mermaid', color: '#ff3670', bgColor: 'bg-pink-100 dark:bg-pink-900/30' },
  'Puppeteer': { icon: 'puppeteer', color: '#34a853', bgColor: 'bg-green-100 dark:bg-green-900/30' },
  'Electron': { icon: 'electron', color: '#47848f', bgColor: 'bg-teal-100 dark:bg-teal-900/30' },
  'Tauri': { icon: 'tauri', color: '#24c8db', bgColor: 'bg-cyan-100 dark:bg-cyan-900/30' },
  'Capacitor': { icon: 'capacitor', color: '#119def', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'Ionic': { icon: 'ionic', color: '#3880ff', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'Expo': { icon: 'expo', color: '#000020', bgColor: 'bg-gray-100 dark:bg-gray-800' },
  'React Native': { icon: 'react', color: '#61dafb', bgColor: 'bg-cyan-100 dark:bg-cyan-900/30' },
  'Flutter': { icon: 'flutter', color: '#02569b', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'Unity': { icon: 'unity', color: '#222c37', bgColor: 'bg-gray-100 dark:bg-gray-800' },
  'Unreal Engine': { icon: 'unreal', color: '#0e1128', bgColor: 'bg-gray-100 dark:bg-gray-800' },
  'Less': { icon: 'less', color: '#1d365d', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'Stylus': { icon: 'stylus', color: '#333333', bgColor: 'bg-gray-100 dark:bg-gray-800' },
  'PostCSS': { icon: 'postcss', color: '#dd3a0a', bgColor: 'bg-red-100 dark:bg-red-900/30' },
  'Autoprefixer': { icon: 'autoprefixer', color: '#d35a2f', bgColor: 'bg-orange-100 dark:bg-orange-900/30' },
  'CSS Modules': { icon: 'css', color: '#1572b6', bgColor: 'bg-blue-100 dark:bg-blue-900/30' },
  'CSS-in-JS': { icon: 'cssjs', color: '#db7093', bgColor: 'bg-pink-100 dark:bg-pink-900/30' },
  'styled-components': { icon: 'styled', color: '#db7093', bgColor: 'bg-pink-100 dark:bg-pink-900/30' },
  'Emotion': { icon: 'emotion', color: '#c43bad', bgColor: 'bg-purple-100 dark:bg-purple-900/30' },
  'Vanilla Extract': { icon: 'vanilla', color: '#60a5fa', bgColor: 'bg-blue-100 dark:bg-blue-900/30' }
}

const techConfig = computed(() => {
  const config = techIcons[props.techName]
  if (config) {
    return config
  }
  return {
    icon: 'default',
    color: '#6b7280',
    bgColor: 'bg-gray-100 dark:bg-gray-800'
  }
})
</script>

<template>
  <div class="tech-icon-wrapper flex flex-col items-center gap-2 group">
    <div
      class="tech-icon-container relative flex items-center justify-center rounded-xl transition-all duration-300 ease-out"
      :class="[sizeClasses.container, techConfig.bgColor]"
      :style="{
        boxShadow: `0 4px 12px -2px ${techConfig.color}33, 0 2px 4px -2px ${techConfig.color}22`
      }"
    >
      <div
        class="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        :style="{
          background: `radial-gradient(circle at center, ${techConfig.color}22 0%, transparent 70%)`
        }"
      />
      <svg
        v-if="techConfig.icon === 'vue'"
        viewBox="0 0 24 24"
        fill="none"
        :class="[sizeClasses.icon, 'relative z-10']"
      >
        <path d="M2 3L12 20L22 3H17L12 12L7 3H2Z" :fill="techConfig.color" />
        <path d="M7 3L12 12L17 3H14L12 7L10 3H7Z" fill="white" opacity="0.7" />
      </svg>

      <svg
        v-else-if="techConfig.icon === 'react'"
        viewBox="0 0 24 24"
        fill="none"
        :class="[sizeClasses.icon, 'relative z-10']"
      >
        <circle cx="12" cy="12" r="2.5" :fill="techConfig.color" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" stroke-width="1.5" :stroke="techConfig.color" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" stroke="currentColor" stroke-width="1.5" :stroke="techConfig.color" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" stroke="currentColor" stroke-width="1.5" :stroke="techConfig.color" />
      </svg>

      <svg
        v-else-if="techConfig.icon === 'typescript'"
        viewBox="0 0 24 24"
        fill="none"
        :class="[sizeClasses.icon, 'relative z-10']"
      >
        <rect x="2" y="3" width="20" height="18" rx="2" :fill="techConfig.color" />
        <text x="6" y="17" font-size="10" font-weight="bold" fill="white">TS</text>
      </svg>

      <svg
        v-else-if="techConfig.icon === 'javascript'"
        viewBox="0 0 24 24"
        fill="none"
        :class="[sizeClasses.icon, 'relative z-10']"
      >
        <rect x="2" y="3" width="20" height="18" rx="2" :fill="techConfig.color" />
        <text x="6" y="17" font-size="10" font-weight="bold" fill="#333">JS</text>
      </svg>

      <svg
        v-else-if="techConfig.icon === 'nodejs'"
        viewBox="0 0 24 24"
        fill="none"
        :class="[sizeClasses.icon, 'relative z-10']"
      >
        <path d="M12 2L3 7V17L12 22L21 17V7L12 2Z" :fill="techConfig.color" />
        <text x="8" y="16" font-size="9" font-weight="bold" fill="white">N</text>
      </svg>

      <svg
        v-else-if="techConfig.icon === 'python'"
        viewBox="0 0 24 24"
        fill="none"
        :class="[sizeClasses.icon, 'relative z-10']"
      >
        <path
          d="M12 2C8.5 2 6 3.5 6 5.5V8H12V9H5C3.5 9 2 10.5 2 13C2 15.5 3.5 17 5 17H9V14C9 12.5 10.5 11 12 11C13.5 11 15 12.5 15 14V18.5C15 20.5 12.5 22 9 22C5.5 22 3 20.5 3 18.5V16"
          :stroke="techConfig.color"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          fill="none"
        />
        <circle cx="10" cy="6" r="1" :fill="techConfig.color" />
        <circle cx="14" cy="20" r="1" :fill="techConfig.color" />
      </svg>

      <svg
        v-else-if="techConfig.icon === 'go'"
        viewBox="0 0 24 24"
        fill="none"
        :class="[sizeClasses.icon, 'relative z-10']"
      >
        <circle cx="7" cy="8" r="3" :fill="techConfig.color" />
        <path d="M10 8H17M14 5L17 8L14 11" :stroke="techConfig.color" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M4 16H17M14 13L17 16L14 19" :stroke="techConfig.color" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>

      <svg
        v-else-if="techConfig.icon === 'tailwind'"
        viewBox="0 0 24 24"
        fill="none"
        :class="[sizeClasses.icon, 'relative z-10']"
      >
        <path
          d="M12 3C8.5 3 6 5.5 6 7C6 8.5 8.5 10 12 10C15.5 10 18 11.5 18 13C18 14.5 15.5 16 12 16C8.5 16 6 14.5 6 13"
          :stroke="techConfig.color"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path d="M18 11L20 9M6 17L4 15" :stroke="techConfig.color" stroke-width="2.5" stroke-linecap="round" />
      </svg>

      <svg
        v-else-if="techConfig.icon === 'docker'"
        viewBox="0 0 24 24"
        fill="none"
        :class="[sizeClasses.icon, 'relative z-10']"
      >
        <path d="M13 4L16 2L19 4L16 6L13 4Z" :fill="techConfig.color" />
        <path d="M9 7L11 5L14 7L11 9L9 7Z" :fill="techConfig.color" />
        <path d="M5 7L7 5L10 7L7 9L5 7Z" :fill="techConfig.color" />
        <path d="M5 11L7 9L10 11L7 13L5 11Z" :fill="techConfig.color" />
        <path d="M9 11L11 9L14 11L11 13L9 11Z" :fill="techConfig.color" />
        <path d="M13 11L15 9L18 11L15 13L13 11Z" :fill="techConfig.color" />
        <path d="M4 14H20" :stroke="techConfig.color" stroke-width="2" stroke-linecap="round" />
        <path d="M7 14V16C7 17 6 18 5 18H3M17 14V16C17 17 18 18 19 18H21" :stroke="techConfig.color" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>

      <svg
        v-else-if="techConfig.icon === 'git'"
        viewBox="0 0 24 24"
        fill="none"
        :class="[sizeClasses.icon, 'relative z-10']"
      >
        <path d="M21 12L13 20L4 11L12 3L21 12Z" :fill="techConfig.color" opacity="0.3" />
        <path d="M21 12L13 20L4 11L12 3L21 12Z" :stroke="techConfig.color" stroke-width="2" stroke-linejoin="round" />
        <circle cx="17" cy="7" r="1.5" :fill="techConfig.color" />
        <circle cx="10" cy="14" r="1.5" :fill="techConfig.color" />
        <circle cx="16" cy="17" r="1.5" :fill="techConfig.color" />
        <path d="M17 7L12 12L10 14M10 14L16 17" :stroke="techConfig.color" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>

      <svg
        v-else-if="techConfig.icon === 'github'"
        viewBox="0 0 24 24"
        fill="none"
        :class="[sizeClasses.icon, 'relative z-10']"
      >
        <path
          d="M12 2C6.477 2 2 6.477 2 12C2 16.418 4.865 20.168 8.84 21.49C9.34 21.582 9.5 21.277 9.5 21C9.5 20.75 9.49 20.165 9.486 19.44C7 19.87 6.35 18.45 6.35 18.45C5.897 17.297 5.135 16.98 5.135 16.98C4.23 16.35 5.205 16.365 5.205 16.365C6.205 16.435 6.735 17.39 6.735 17.39C7.62 18.91 9.065 18.47 9.545 18.215C9.635 17.565 9.89 17.12 10.17 16.865C7.955 16.615 5.62 15.78 5.62 11.535C5.62 10.335 6.045 9.325 6.755 8.525C6.635 8.23 6.235 7.035 6.875 5.275C6.875 5.275 7.825 4.975 9.5 6.105C10.405 5.855 11.45 5.725 12.5 5.725C13.55 5.725 14.595 5.855 15.5 6.105C17.175 4.975 18.125 5.275 18.125 5.275C18.765 7.035 18.365 8.23 18.245 8.525C18.955 9.325 19.375 10.335 19.375 11.535C19.375 15.79 17.035 16.61 14.815 16.86C15.175 17.17 15.485 17.77 15.485 18.71C15.485 20.055 15.47 21.135 15.47 21C15.47 21.28 15.63 21.585 16.14 21.49C20.12 20.168 23 16.418 23 12C23 6.477 18.523 2 13 2H12Z"
          :fill="techConfig.color"
        />
      </svg>

      <svg
        v-else-if="techConfig.icon === 'graphql'"
        viewBox="0 0 24 24"
        fill="none"
        :class="[sizeClasses.icon, 'relative z-10']"
      >
        <path d="M12 3L19 7V17L12 21L5 17V7L12 3Z" :fill="techConfig.color" opacity="0.2" />
        <path d="M12 3L19 7V17L12 21L5 17V7L12 3Z" :stroke="techConfig.color" stroke-width="2" />
        <path d="M12 3L12 21M5 7L19 17M19 7L5 17" :stroke="techConfig.color" stroke-width="1.5" />
        <circle cx="12" cy="3" r="1.5" :fill="techConfig.color" />
        <circle cx="19" cy="7" r="1.5" :fill="techConfig.color" />
        <circle cx="19" cy="17" r="1.5" :fill="techConfig.color" />
        <circle cx="12" cy="21" r="1.5" :fill="techConfig.color" />
        <circle cx="5" cy="17" r="1.5" :fill="techConfig.color" />
        <circle cx="5" cy="7" r="1.5" :fill="techConfig.color" />
      </svg>

      <svg
        v-else
        viewBox="0 0 24 24"
        fill="none"
        :class="[sizeClasses.icon, 'relative z-10']"
      >
        <rect x="4" y="4" width="16" height="16" rx="3" :fill="techConfig.color" opacity="0.2" />
        <rect x="4" y="4" width="16" height="16" rx="3" :stroke="techConfig.color" stroke-width="2" />
        <text x="12" y="16" text-anchor="middle" font-size="8" font-weight="bold" :fill="techConfig.color">
          {{ techName.charAt(0) }}
        </text>
      </svg>
    </div>
    <span
      class="tech-name text-center text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200 transition-colors duration-200"
      :class="sizeClasses.text"
    >
      {{ techName }}
    </span>
  </div>
</template>
