import fg from 'fast-glob'
import matter from 'gray-matter'
import fs from 'fs'
import path from 'path'
import type { Plugin } from 'vite'

export interface ArticleInfo {
  title: string
  path: string
  category: string
  date?: string
}

export interface CategoryInfo {
  name: string
  count: number
  articles: ArticleInfo[]
}

export interface CategoriesData {
  categories: CategoryInfo[]
  articles: ArticleInfo[]
}

const virtualModuleId = 'virtual:categories-data'
const resolvedVirtualModuleId = '\0' + virtualModuleId

export function getCategoriesData(): CategoriesData {
  const docsDir = path.resolve(process.cwd(), 'docs')
  const markdownFiles = fg.sync([
    path.join(docsDir, '**/*.md'),
    path.join(process.cwd(), '*.md')
  ])

  const articles: ArticleInfo[] = []
  const categoryMap = new Map<string, ArticleInfo[]>()

  for (const file of markdownFiles) {
    const content = fs.readFileSync(file, 'utf-8')
    const { data, content: bodyContent } = matter(content)

    let title = data.title || ''
    if (!title) {
      const titleMatch = bodyContent.match(/^#\s+(.+)$/m)
      if (titleMatch) {
        title = titleMatch[1].trim()
      }
    }

    const category = (data.category as string) || '未分类'
    const relativePath = path.relative(process.cwd(), file)
    const pathWithoutExt = relativePath.replace(/\.md$/, '')
    const urlPath = '/' + pathWithoutExt.replace(/\\/g, '/')

    const article: ArticleInfo = {
      title: title || path.basename(file, '.md'),
      path: urlPath,
      category,
      date: data.date as string
    }

    articles.push(article)

    if (!categoryMap.has(category)) {
      categoryMap.set(category, [])
    }
    categoryMap.get(category)!.push(article)
  }

  const categories: CategoryInfo[] = Array.from(categoryMap.entries())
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

  return {
    categories,
    articles: articles.sort((a, b) => {
      if (a.date && b.date) {
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      }
      return 0
    })
  }
}

export function categoriesPlugin(): Plugin {
  return {
    name: 'vitepress:categories',
    resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId
      }
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        const data = getCategoriesData()
        return `export const categoriesData = ${JSON.stringify(data)}`
      }
    },
    configureServer(server) {
      const watcher = server.watcher
      const handleFileChange = (file: string) => {
        if (file.endsWith('.md')) {
          const module = server.moduleGraph.getModuleById(resolvedVirtualModuleId)
          if (module) {
            server.moduleGraph.invalidateModule(module)
            server.ws.send({
              type: 'full-reload',
              path: '*'
            })
          }
        }
      }
      watcher.on('add', handleFileChange)
      watcher.on('change', handleFileChange)
      watcher.on('unlink', handleFileChange)
    }
  }
}
