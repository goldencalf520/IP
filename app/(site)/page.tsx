import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getTools, getPosts } from "@/lib/data";
import { AdSlot } from "@/components/ad-slot";
import { Sidebar } from "@/components/sidebar";
import { ToolCard } from "@/components/tool-card";
import { PostCard } from "@/components/post-card";
import { SectionHeading } from "@/components/section-heading";
import { GoldenCalfLogo } from "@/components/goldencalf-logo";

export default async function HomePage() {
  const [featured, latestTools, posts] = await Promise.all([
    getTools({ featured: true, limit: 6 }),
    getTools({ limit: 8 }),
    getPosts({ limit: 6 }),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4">
      {/* Hero */}
      <section className="relative my-6 overflow-hidden rounded-2xl border border-gold-soft bg-gradient-to-br from-surface via-surface-soft to-gold-soft/40 p-8 md:p-12">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-surface/70 px-3 py-1 text-xs font-medium text-gold-strong">
            <GoldenCalfLogo size={18} /> goldencalf 的私人工具库
          </div>
          <h1 className="text-3xl font-extrabold leading-tight md:text-4xl">
            分享<span className="text-gold-gradient">真正好用</span>的工具与资源
          </h1>
          <p className="mt-3 text-muted md:text-lg">
            精选 AI、效率、设计、开发好物，附上手测评、教程与薅羊毛福利。愿你也牛气冲天 🐂
          </p>
          <div className="mt-5 flex gap-3">
            <Link
              href="/tools"
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-b from-gold to-gold-strong px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:brightness-105"
            >
              浏览工具库 <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/posts"
              className="inline-flex items-center rounded-lg border border-gold-soft bg-surface px-5 py-2.5 text-sm font-semibold hover:bg-surface-soft"
            >
              看看文章
            </Link>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-6 -top-6 text-[12rem] opacity-10 md:opacity-20">🐂</div>
      </section>

      {/* 顶部横幅广告 */}
      <AdSlot placement="header" className="mb-8" />

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* 主内容 */}
        <div className="min-w-0 flex-1 space-y-10">
          {/* 精选工具 */}
          <section>
            <SectionHeading icon="Star" title="金牛精选" href="/tools" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {featured.map((t) => (
                <ToolCard key={t.id} tool={t} />
              ))}
            </div>
          </section>

          {/* 最新收录 */}
          <section>
            <SectionHeading icon="Rocket" title="最新收录" href="/tools" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {latestTools.map((t) => (
                <ToolCard key={t.id} tool={t} />
              ))}
            </div>
          </section>

          {/* 信息流广告 */}
          <AdSlot placement="in_feed" />

          {/* 最新文章 */}
          <section>
            <SectionHeading icon="BookOpen" title="最新文章" href="/posts" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {posts.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </section>
        </div>

        {/* 侧边栏 */}
        <Sidebar />
      </div>
    </div>
  );
}
