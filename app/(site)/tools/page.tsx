import Link from "next/link";
import type { Metadata } from "next";
import { getTools, getCategories } from "@/lib/data";
import { ToolCard } from "@/components/tool-card";
import { Sidebar } from "@/components/sidebar";
import { AdSlot } from "@/components/ad-slot";
import { Icon } from "@/components/icon";

export const metadata: Metadata = { title: "工具库" };

export default async function ToolsPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const [cats, tools] = await Promise.all([
    getCategories("tool"),
    getTools({ categorySlug: cat }),
  ]);
  const active = cats.find((c) => c.slug === cat);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold">{active ? active.name : "全部工具"}</h1>
        <p className="mt-1 text-sm text-muted">共 {tools.length} 个 · 金牛亲测好用</p>
      </div>

      {/* 分类筛选 */}
      <div className="mb-6 flex flex-wrap gap-2">
        <Link
          href="/tools"
          className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
            !cat ? "bg-gradient-to-b from-gold to-gold-strong text-white" : "bg-surface-soft text-foreground/75 hover:bg-gold-soft"
          }`}
        >
          全部
        </Link>
        {cats.map((c) => (
          <Link
            key={c.id}
            href={`/tools?cat=${c.slug}`}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
              cat === c.slug
                ? "bg-gradient-to-b from-gold to-gold-strong text-white"
                : "bg-surface-soft text-foreground/75 hover:bg-gold-soft"
            }`}
          >
            <Icon name={c.icon} className="h-3.5 w-3.5" />
            {c.name}
          </Link>
        ))}
      </div>

      <AdSlot placement="header" className="mb-8" />

      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="min-w-0 flex-1">
          {tools.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border p-10 text-center text-muted">
              该分类暂无工具，去后台添加吧。
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {tools.map((t) => (
                <ToolCard key={t.id} tool={t} />
              ))}
            </div>
          )}
        </div>
        <Sidebar />
      </div>
    </div>
  );
}
