# DailyLife-C

个人博客，Astro 构建，GitHub Pages 托管：https://18586267001-collab.github.io

## 写新文章

在 `src/pages/posts/` 下新建一个 `.md` 文件，格式照抄已有文章的头部：

```markdown
---
layout: ../../layouts/Post.astro
title: 文章标题
date: 2026-12-26
description: 一句话摘要，显示在首页列表
tags: [Java, 笔记]
---

正文用 Markdown 写。
```

提交推送到 `main` 分支后，GitHub Actions 会自动构建并发布，约一分钟后线上更新。

## 本地预览

```bash
npm install
npm run dev
```
