# GoldenCalf · 金牛工具库 — 分享真正好用的工具

一个仿 [ahhhhfs](https://www.ahhhhfs.com/) 形态的个人 IP 工具/资源分享站。前台是「工具导航 + 文章流」，全站穿插广告位用于变现；IP 形象为金牛 **goldencalf**，整体走金色暖调主题。

零配置即可启动：不配数据库也能用 mock 数据把前台跑起来，后台进入只读演示模式。

## ✨ 功能

- **首页**：金牛 Hero、精选工具、最新收录、最新文章，搭配侧边栏（金牛名片 + 热门工具 + 广告位）
- **工具库** `/tools`：按分类筛选的工具卡片，点击经 `/go/[slug]` 中转累加点击量后跳转
- **文章** `/posts` 与详情 `/posts/[slug]`：Markdown 正文、分类/标签、阅读量、相关推荐
- **关于** `/about`：goldencalf IP 故事、数据展示、广告合作入口
- **搜索** `/search`：跨工具与文章的关键词搜索
- **广告位系统**：6 种位置（顶部横幅 / 侧边栏 / 信息流 / 文章顶部 / 文章底部 / 页脚），每条支持「自定义 HTML（AdSense）→ 图片+链接 → 招租占位」三级降级，后台统一管理
- **后台** `/dashboard`（单管理员登录）：工具、文章、分类、广告位的增删改查

## 🧱 技术栈

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Drizzle ORM + Neon Postgres · jose（单管理员 JWT）· react-markdown · lucide-react · 部署 Vercel

## 🚀 本地运行

```bash
npm install
cp .env.example .env      # 可选：一个变量都不配也能跑
npm run dev               # http://localhost:3000
```

后台地址 `/dashboard`，默认登录 `admin@goldencalf.com` / `goldencalf`（在 `.env` 中可改）。

### 接入数据库（让内容可持久化）

1. 在 [Neon](https://neon.tech) 建库，把连接串（带 `sslmode=require`）填入 `.env` 的 `DATABASE_URL`
2. 建表二选一：
   - 直接 `npm run db:push`（开发期最快），或
   - `npm run db:generate && npm run db:migrate`（版本化迁移）
   - 也可什么都不做：冷启动时 `instrumentation.ts` 会用 `ensureSchema()` 幂等建表兜底
3. `npm run db:seed` 把演示数据写入数据库（可选）

## 环境变量

| 变量 | 说明 | 未配置时的行为 |
| --- | --- | --- |
| `DATABASE_URL` | Neon/Postgres 连接串，需带 `sslmode=require` | 前台展示 `lib/mock-data.ts` 演示数据，后台为**只读模式**（顶部有提示条） |
| `ADMIN_EMAIL` | 后台管理员邮箱 | 默认 `admin@goldencalf.com` |
| `ADMIN_PASSWORD` | 后台管理员密码 | 默认 `goldencalf`（上线务必修改） |
| `JWT_SECRET` | 会话 Cookie 签名密钥 | 用内置占位密钥，仅供本地 |
| `NEXT_PUBLIC_SITE_URL` | 站点公开地址，用于 SEO/OG | 默认 `http://localhost:3000` |
| `NEXT_PUBLIC_X_URL` | 金牛 X (Twitter) 主页链接 | 留空则前台不展示 X 图标 |
| `NEXT_PUBLIC_TG_URL` | 金牛 Telegram 链接 | 留空则前台不展示 TG 图标 |

## 🏗️ 项目结构

```
app/
├── (site)/          # 公开前台（共享 header/footer）：首页、tools、posts、about、search
├── dashboard/       # 后台（middleware 拦截 + 服务端 actions），含 actions.ts
├── login/           # 管理员登录
├── go/[slug]/       # 工具跳转中转（累加点击）
└── api/auth/        # 登录/登出
lib/
├── db/              # schema.ts（权威）、index.ts、ensure-schema.ts（兜底）、seed.ts
├── data.ts          # 统一数据访问层：有 DB 走 Drizzle，无 DB 走 mock
├── admin-data.ts    # 后台写操作（无 DB 时抛友好错误）
├── mock-data.ts     # 零配置演示数据
├── auth.ts / validators.ts / env.ts / types.ts / utils.ts
components/           # ui/ 基础组件、ad-slot、卡片、布局、admin/ 表单
```

## 部署到 Vercel

1. 推送到 GitHub，在 Vercel 导入该仓库
2. 在 Project → Settings → Environment Variables 配置上表变量（至少 `DATABASE_URL`、`ADMIN_PASSWORD`、`JWT_SECRET`）
3. 点击 Deploy。首次访问时 `ensureSchema()` 会自动建表；如需演示数据，本地连生产库跑一次 `npm run db:seed`

---

内容仅供分享交流，部分链接为推广链接。© GoldenCalf 金牛工具库
