---
title: 配置说明
category: 高级配置
date: 2026-02-01
---

# 配置说明

## 基本配置

项目的主要配置文件位于 `.vitepress/config.ts`。

### 站点配置

```typescript
export default {
  title: '你的站点标题',
  description: '站点描述',
  lastUpdated: true
}
```

### 主题配置

主题配置在 `themeConfig` 中：

```typescript
themeConfig: {
  nav: [...],
  sidebar: [...],
  socialLinks: [...]
}
```

## 导航栏配置

导航栏配置在 `.vitepress/config/nav.ts` 中：

```typescript
export const nav = [
  {
    text: '文档',
    link: '/docs/hello'
  },
  {
    text: '分类',
    link: '/categories'
  }
]
```

## 侧边栏配置

侧边栏配置在 `.vitepress/config/sidebar.ts` 中。
