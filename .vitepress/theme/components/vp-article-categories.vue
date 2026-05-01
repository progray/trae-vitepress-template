<template>
  <div v-if="hasCategory" class="vp-article-categories">
    <div class="vp-article-category-label">本文分类：</div>
    <a 
      :href="categoryLink" 
      class="vp-article-category-tag"
      @click.prevent="navigateToCategory"
    >
      <span class="vp-category-icon">📁</span>
      <span>{{ category }}</span>
    </a>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useData, useRouter } from 'vitepress'

const { frontmatter, page } = useData()
const router = useRouter()

const category = computed(() => {
  return (frontmatter.value.category as string) || ''
})

const hasCategory = computed(() => {
  return !!category.value && page.value.relativePath !== 'categories.md'
})

const categoryLink = computed(() => {
  return '/categories'
})

const navigateToCategory = () => {
  router.go(categoryLink.value)
}
</script>

<style scoped lang="scss">
.vp-article-categories {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--vp-c-divider);
}

.vp-article-category-label {
  font-size: 0.875rem;
  color: var(--vp-c-text-2);
  font-weight: 500;
}

.vp-article-category-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.375rem 0.875rem;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  font-size: 0.875rem;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: all 0.2s ease;
  cursor: pointer;

  &:hover {
    background: var(--vp-c-brand);
    border-color: var(--vp-c-brand);
    color: #fff;
  }
}

.vp-category-icon {
  font-size: 0.8125rem;
}

:deep(.dark) {
  .vp-article-category-tag {
    background: var(--vp-c-bg-mute);

    &:hover {
      background: var(--vp-c-brand);
    }
  }
}

@media (max-width: 640px) {
  .vp-article-categories {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
}
</style>
