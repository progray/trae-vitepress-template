<template>
  <div class="vp-categories-page">
    <h1 class="vp-categories-title">文章分类</h1>
    
    <div v-if="loading" class="vp-categories-loading">
      加载中...
    </div>
    
    <div v-else-if="categories.length === 0" class="vp-categories-empty">
      暂无分类文章
    </div>
    
    <div v-else class="vp-categories-list">
      <div 
        v-for="category in categories" 
        :key="category.name"
        class="vp-category-card"
        @click="toggleCategory(category.name)"
      >
        <div class="vp-category-header">
          <span class="vp-category-name">{{ category.name }}</span>
          <span class="vp-category-count">{{ category.count }} 篇文章</span>
          <span class="vp-category-toggle" :class="{ 'expanded': expandedCategories.has(category.name) }">
            ▼
          </span>
        </div>
        
        <transition name="slide">
          <div v-if="expandedCategories.has(category.name)" class="vp-category-articles">
            <a 
              v-for="article in category.articles" 
              :key="article.path"
              :href="article.path"
              class="vp-category-article-link"
              @click.prevent="navigateTo(article.path)"
            >
              <span class="vp-article-title">{{ article.title }}</span>
              <span v-if="article.date" class="vp-article-date">{{ article.date }}</span>
            </a>
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, type Ref } from 'vue'
import { useRouter } from 'vitepress'
import type { CategoryInfo } from '../../plugin/categories'

const router = useRouter()
const categories: Ref<CategoryInfo[]> = ref([])
const loading = ref(true)
const expandedCategories = ref<Set<string>>(new Set())

const loadCategories = async () => {
  try {
    const modules = import.meta.glob('/docs/**/*.md', { eager: true, as: 'raw' }) as Record<string, string>
    const rootModules = import.meta.glob('/*.md', { eager: true, as: 'raw' }) as Record<string, string>
    
    const allModules = { ...modules, ...rootModules }
    const categoryMap = new Map<string, any[]>()
    const articles: any[] = []

    for (const [filePath, content] of Object.entries(allModules)) {
      if (filePath.includes('node_modules') || filePath.includes('.vitepress')) {
        continue
      }

      const frontmatterMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)
      
      let title = ''
      let category = '未分类'
      let date = ''

      if (frontmatterMatch) {
        const frontmatterStr = frontmatterMatch[1]
        const titleMatch = frontmatterStr.match(/^title:\s*(.+)$/m)
        const categoryMatch = frontmatterStr.match(/^category:\s*(.+)$/m)
        const dateMatch = frontmatterStr.match(/^date:\s*(.+)$/m)
        
        if (titleMatch) title = titleMatch[1].trim()
        if (categoryMatch) category = categoryMatch[1].trim()
        if (dateMatch) date = dateMatch[1].trim()
      }

      if (!title) {
        const titleFromContent = content.match(/^#\s+(.+)$/m)
        if (titleFromContent) {
          title = titleFromContent[1].trim()
        }
      }

      const urlPath = filePath.replace(/\.md$/, '')

      const article = {
        title: title || filePath.split('/').pop()?.replace('.md', '') || 'Untitled',
        path: urlPath,
        category,
        date: date || undefined
      }

      articles.push(article)

      if (!categoryMap.has(category)) {
        categoryMap.set(category, [])
      }
      categoryMap.get(category)!.push(article)
    }

    const categoryList: CategoryInfo[] = Array.from(categoryMap.entries())
      .map(([name, articleList]) => ({
        name,
        count: articleList.length,
        articles: articleList.sort((a, b) => {
          if (a.date && b.date) {
            return new Date(b.date).getTime() - new Date(a.date).getTime()
          }
          return 0
        })
      }))
      .sort((a, b) => b.count - a.count)

    categories.value = categoryList
  } catch (e) {
    console.error('Failed to load categories:', e)
    categories.value = []
  } finally {
    loading.value = false
  }
}

const toggleCategory = (categoryName: string) => {
  if (expandedCategories.value.has(categoryName)) {
    expandedCategories.value.delete(categoryName)
  } else {
    expandedCategories.value.add(categoryName)
  }
}

const navigateTo = (path: string) => {
  router.go(path)
}

onMounted(() => {
  loadCategories()
})
</script>

<style scoped lang="scss">
.vp-categories-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.vp-categories-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 2rem;
  color: var(--vp-c-text-1);
}

.vp-categories-loading,
.vp-categories-empty {
  text-align: center;
  padding: 3rem;
  color: var(--vp-c-text-2);
  font-size: 1.1rem;
}

.vp-categories-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.vp-category-card {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    border-color: var(--vp-c-brand);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }
}

.vp-category-header {
  display: flex;
  align-items: center;
  padding: 1.25rem 1.5rem;
  gap: 1rem;
}

.vp-category-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  flex: 1;
}

.vp-category-count {
  font-size: 0.875rem;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-alt);
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
}

.vp-category-toggle {
  font-size: 0.75rem;
  color: var(--vp-c-text-2);
  transition: transform 0.3s ease;

  &.expanded {
    transform: rotate(180deg);
  }
}

.vp-category-articles {
  border-top: 1px solid var(--vp-c-divider);
  padding: 0.5rem 0;
}

.vp-category-article-link {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.875rem 1.5rem;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: all 0.2s ease;

  &:hover {
    background: var(--vp-c-bg-soft);
    color: var(--vp-c-brand);
  }
}

.vp-article-title {
  font-size: 0.9375rem;
}

.vp-article-date {
  font-size: 0.8125rem;
  color: var(--vp-c-text-3);
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  max-height: 0;
}

.slide-enter-to,
.slide-leave-from {
  opacity: 1;
  max-height: 600px;
}

:deep(.dark) {
  .vp-category-card {
    background: var(--vp-c-bg-soft);
  }

  .vp-category-article-link:hover {
    background: var(--vp-c-bg-mute);
  }
}

@media (max-width: 640px) {
  .vp-categories-page {
    padding: 1rem;
  }

  .vp-categories-title {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
  }

  .vp-category-header {
    padding: 1rem;
    flex-wrap: wrap;
  }

  .vp-category-name {
    font-size: 1.1rem;
    width: 100%;
    order: 1;
  }

  .vp-category-count {
    order: 2;
  }

  .vp-category-toggle {
    order: 3;
    margin-left: auto;
  }

  .vp-category-article-link {
    padding: 0.75rem 1rem;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
}
</style>
