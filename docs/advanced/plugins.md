---
title: 插件开发
category: 高级配置
date: 2026-02-15
---

# 插件开发

## Vite 插件

VitePress 支持标准的 Vite 插件。你可以在 `vite.config.ts` 中配置插件。

### 示例：分类数据插件

本项目中的分类系统就是通过 Vite 插件实现的。插件位于 `.vitepress/plugin/categories.ts`。

### 插件功能

1. 扫描所有 Markdown 文件
2. 提取 Frontmatter 中的 category 字段
3. 生成分类统计数据
4. 支持热更新

### 使用虚拟模块

插件使用虚拟模块 `virtual:categories-data` 来暴露数据：

```typescript
const mod = await import('virtual:categories-data')
const categories = mod.categoriesData.categories
```

## Markdown 插件

你还可以通过 `markdown.config` 选项来配置 Markdown-it 插件。
