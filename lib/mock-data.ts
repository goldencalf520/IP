import type { Category, Tool, Post, AdSlot } from "./types";

/**
 * 零配置演示数据。未配置 DATABASE_URL 时前台展示这些内容。
 * 接上数据库并 seed 后，这份数据不再使用。
 */

export const mockCategories: Category[] = [
  // 工具分类
  { id: 1, name: "AI 工具", slug: "ai", kind: "tool", icon: "Sparkles", sort: 1 },
  { id: 2, name: "效率办公", slug: "productivity", kind: "tool", icon: "Rocket", sort: 2 },
  { id: 3, name: "设计创意", slug: "design", kind: "tool", icon: "Palette", sort: 3 },
  { id: 4, name: "开发编程", slug: "dev", kind: "tool", icon: "Code", sort: 4 },
  { id: 5, name: "在线资源", slug: "resource", kind: "tool", icon: "Database", sort: 5 },
  // 文章分类
  { id: 11, name: "工具测评", slug: "review", kind: "post", icon: "Star", sort: 1 },
  { id: 12, name: "薅羊毛福利", slug: "deals", kind: "post", icon: "Gift", sort: 2 },
  { id: 13, name: "使用教程", slug: "tutorial", kind: "post", icon: "BookOpen", sort: 3 },
];

export const mockTools: Tool[] = [
  {
    id: 1, name: "ChatGPT", slug: "chatgpt",
    description: "OpenAI 出品的对话式 AI，写作、编程、答疑全能助手。",
    url: "https://chat.openai.com", icon: "🤖",
    categoryId: 1, categorySlug: "ai", categoryName: "AI 工具",
    tags: ["AI", "对话", "写作"], featured: true, clicks: 8421, sort: 1,
    createdAt: "2026-06-20T08:00:00Z",
  },
  {
    id: 2, name: "Claude", slug: "claude",
    description: "Anthropic 的 AI 助手，超长上下文，擅长写作与代码。",
    url: "https://claude.ai", icon: "🧠",
    categoryId: 1, categorySlug: "ai", categoryName: "AI 工具",
    tags: ["AI", "长文本", "编程"], featured: true, clicks: 6210, sort: 2,
    createdAt: "2026-06-19T08:00:00Z",
  },
  {
    id: 3, name: "Notion", slug: "notion",
    description: "一体化笔记 / 文档 / 数据库，团队与个人知识管理利器。",
    url: "https://notion.so", icon: "📝",
    categoryId: 2, categorySlug: "productivity", categoryName: "效率办公",
    tags: ["笔记", "协作"], featured: true, clicks: 5530, sort: 1,
    createdAt: "2026-06-18T08:00:00Z",
  },
  {
    id: 4, name: "Figma", slug: "figma",
    description: "浏览器里的协作设计工具，UI/UX 设计与原型首选。",
    url: "https://figma.com", icon: "🎨",
    categoryId: 3, categorySlug: "design", categoryName: "设计创意",
    tags: ["设计", "协作", "原型"], featured: false, clicks: 4980, sort: 1,
    createdAt: "2026-06-17T08:00:00Z",
  },
  {
    id: 5, name: "Raycast", slug: "raycast",
    description: "Mac 上的效率启动器，快捷命令、剪贴板、AI 一应俱全。",
    url: "https://raycast.com", icon: "🚀",
    categoryId: 2, categorySlug: "productivity", categoryName: "效率办公",
    tags: ["Mac", "效率", "启动器"], featured: false, clicks: 3120, sort: 2,
    createdAt: "2026-06-16T08:00:00Z",
  },
  {
    id: 6, name: "GitHub", slug: "github",
    description: "全球最大的代码托管平台，开源协作与版本管理中心。",
    url: "https://github.com", icon: "🐙",
    categoryId: 4, categorySlug: "dev", categoryName: "开发编程",
    tags: ["代码", "开源", "Git"], featured: false, clicks: 7650, sort: 1,
    createdAt: "2026-06-15T08:00:00Z",
  },
  {
    id: 7, name: "Vercel", slug: "vercel",
    description: "前端部署平台，一键上线 Next.js 项目，全球 CDN 加速。",
    url: "https://vercel.com", icon: "▲",
    categoryId: 4, categorySlug: "dev", categoryName: "开发编程",
    tags: ["部署", "前端", "Serverless"], featured: false, clicks: 2980, sort: 2,
    createdAt: "2026-06-14T08:00:00Z",
  },
  {
    id: 8, name: "unDraw", slug: "undraw",
    description: "免费可商用的开源插画库，颜色可定制，设计配图必备。",
    url: "https://undraw.co", icon: "🖼️",
    categoryId: 3, categorySlug: "design", categoryName: "设计创意",
    tags: ["插画", "免费", "可商用"], featured: false, clicks: 1890, sort: 2,
    createdAt: "2026-06-13T08:00:00Z",
  },
  {
    id: 9, name: "Excalidraw", slug: "excalidraw",
    description: "手绘风在线白板，画流程图、架构图、草图随手即得。",
    url: "https://excalidraw.com", icon: "✏️",
    categoryId: 3, categorySlug: "design", categoryName: "设计创意",
    tags: ["白板", "流程图", "免费"], featured: false, clicks: 2240, sort: 3,
    createdAt: "2026-06-12T08:00:00Z",
  },
  {
    id: 10, name: "Internet Archive", slug: "archive",
    description: "海量免费电子书、影音、软件与网页历史快照的数字图书馆。",
    url: "https://archive.org", icon: "📚",
    categoryId: 5, categorySlug: "resource", categoryName: "在线资源",
    tags: ["资源", "电子书", "免费"], featured: false, clicks: 1560, sort: 1,
    createdAt: "2026-06-11T08:00:00Z",
  },
  {
    id: 11, name: "Remove.bg", slug: "removebg",
    description: "AI 一键抠图去背景，几秒得到透明 PNG，电商做图神器。",
    url: "https://remove.bg", icon: "✂️",
    categoryId: 1, categorySlug: "ai", categoryName: "AI 工具",
    tags: ["AI", "抠图", "图片"], featured: true, clicks: 4410, sort: 3,
    createdAt: "2026-06-10T08:00:00Z",
  },
  {
    id: 12, name: "TinyPNG", slug: "tinypng",
    description: "在线图片压缩，体积砍半画质几乎无损，网页提速必备。",
    url: "https://tinypng.com", icon: "🐼",
    categoryId: 2, categorySlug: "productivity", categoryName: "效率办公",
    tags: ["压缩", "图片", "免费"], featured: false, clicks: 3340, sort: 3,
    createdAt: "2026-06-09T08:00:00Z",
  },
];

export const mockPosts: Post[] = [
  {
    id: 1,
    title: "2026 年我每天都在用的 8 个 AI 工具，效率翻倍",
    slug: "daily-ai-tools-2026",
    excerpt: "从写作、编程到做图，这 8 个 AI 工具几乎承包了我一天的工作。逐个说说它们解决了什么问题、怎么白嫖额度。",
    content: `## 前言

金牛我（goldencalf）这一年几乎把市面上叫得出名字的 AI 工具都试了个遍。淘汰下来，真正留在 Dock 栏里的就这 8 个。

## 1. ChatGPT —— 万能起手式

不管什么需求，先丢给它生成第一版。免费额度足够日常使用。

## 2. Claude —— 长文本之王

几万字文档丢进去做总结、改写，上下文不丢三落四。写代码尤其稳。

> 小贴士：复杂任务先让它列大纲，再逐段展开，质量明显更高。

## 3. Remove.bg —— 抠图三秒钟

电商主图、头像去背景，拖进去就出透明 PNG，省下美工费。

## 总结

工具是放大器，关键还是先想清楚要什么。下面评论区聊聊你离不开的 AI 工具是哪个？`,
    coverImage: null,
    categoryId: 11, categorySlug: "review", categoryName: "工具测评",
    tags: ["AI", "效率", "测评"], featured: true, views: 12030, published: true,
    createdAt: "2026-06-28T08:00:00Z", updatedAt: "2026-06-28T08:00:00Z",
  },
  {
    id: 2,
    title: "白嫖指南：这些正版软件正在免费送，手快有",
    slug: "free-software-deals",
    excerpt: "整理了一波近期限免/免费的正版工具，涵盖系统清理、录屏、PDF 编辑，附上领取入口，过期不候。",
    content: `## 限时免费合集

薅羊毛要趁早，金牛帮你盯着。以下均为近期官方限免活动。

## 1. 录屏工具限免

专业录屏 + 剪辑，原价 ￥199，活动期间注册即送终身授权。

## 2. PDF 全能工具

合并、拆分、转换、压缩一条龙，限免领取激活码。

> 注意：限免软件请认准官网下载，谨防第三方捆绑。

## 怎么不错过下一波？

收藏本站，关注 goldencalf，福利第一时间推送。`,
    coverImage: null,
    categoryId: 12, categorySlug: "deals", categoryName: "薅羊毛福利",
    tags: ["福利", "限免", "正版"], featured: true, views: 8870, published: true,
    createdAt: "2026-06-26T08:00:00Z", updatedAt: "2026-06-26T08:00:00Z",
  },
  {
    id: 3,
    title: "Notion 从入门到搭出个人工作台，一篇就够",
    slug: "notion-getting-started",
    excerpt: "手把手带你用 Notion 搭一个集任务、笔记、阅读清单于一体的个人工作台，附模板。",
    content: `## 为什么选 Notion

一个工具替代了我以前的待办、笔记、收藏夹三件套。

## 第一步：理解 Block

Notion 里一切皆 Block。文字、图片、数据库都是块，可以自由拖拽组合。

## 第二步：建一个任务数据库

用 Database 视图管理任务，按状态分组，看板一目了然。

## 第三步：套用模板

文末附金牛整理的工作台模板，复制即用。

祝你早日搭出顺手的第二大脑。`,
    coverImage: null,
    categoryId: 13, categorySlug: "tutorial", categoryName: "使用教程",
    tags: ["Notion", "教程", "效率"], featured: false, views: 5540, published: true,
    createdAt: "2026-06-24T08:00:00Z", updatedAt: "2026-06-24T08:00:00Z",
  },
  {
    id: 4,
    title: "前端部署还在折腾服务器？Vercel 一键上线实测",
    slug: "vercel-deploy-guide",
    excerpt: "从 GitHub 导入到全球加速访问，全程不到 5 分钟。实测 Vercel 部署 Next.js 的完整流程。",
    content: `## 传统部署的痛

买服务器、配 Nginx、搞 HTTPS……对个人项目太重了。

## Vercel 怎么做

连 GitHub 仓库 → 自动识别框架 → 点 Deploy，结束。

## 自定义域名

在 Settings 里加域名，按提示改 DNS，几分钟生效，自动配 HTTPS。

本站 goldencalf 就是这么上线的。`,
    coverImage: null,
    categoryId: 13, categorySlug: "tutorial", categoryName: "使用教程",
    tags: ["部署", "Vercel", "前端"], featured: false, views: 3320, published: true,
    createdAt: "2026-06-22T08:00:00Z", updatedAt: "2026-06-22T08:00:00Z",
  },
];

export const mockAdSlots: AdSlot[] = [
  {
    id: 1, placement: "header", title: "顶部横幅广告位",
    imageUrl: null, linkUrl: "#",
    html: null, enabled: true, sort: 1,
  },
  {
    id: 2, placement: "sidebar", title: "侧边栏推广位",
    imageUrl: null, linkUrl: "#",
    html: null, enabled: true, sort: 1,
  },
  {
    id: 3, placement: "in_feed", title: "信息流广告位",
    imageUrl: null, linkUrl: "#",
    html: null, enabled: true, sort: 1,
  },
  {
    id: 4, placement: "post_bottom", title: "文章底部广告位",
    imageUrl: null, linkUrl: "#",
    html: null, enabled: true, sort: 1,
  },
];
