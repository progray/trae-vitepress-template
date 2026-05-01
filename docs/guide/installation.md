---
title: 安装指南
category: 入门指南
date: 2026-01-10
---

# 安装指南

## 环境要求

- Node.js 18 或更高版本
- pnpm 或 npm 包管理器

## 安装步骤

### 1. 克隆项目

```bash
git clone https://github.com/your-repo/vitepress-template.git
cd vitepress-template
```

### 2. 安装依赖

使用 pnpm:
```bash
pnpm install
```

使用 npm:
```bash
npm install
```

### 3. 启动开发服务器

```bash
pnpm dev
```

服务器将在 `http://localhost:1216` 启动。

## 构建生产版本

```bash
pnpm build
```

构建产物将输出到 `.vitepress/dist` 目录。
