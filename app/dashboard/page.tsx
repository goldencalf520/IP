import Link from "next/link";
import { Wrench, FileText, FolderTree, Megaphone, Plus } from "lucide-react";
import { getTools, getPosts, getCategories, getAllAdSlots } from "@/lib/data";

export default async function DashboardHome() {
  const [tools, posts, cats, ads] = await Promise.all([
    getTools(),
    getPosts({ includeUnpublished: true }),
    getCategories(),
    getAllAdSlots(),
  ]);

  const stats = [
    { label: "工具", value: tools.length, icon: Wrench, href: "/dashboard/tools" },
    { label: "文章", value: posts.length, icon: FileText, href: "/dashboard/posts" },
    { label: "分类", value: cats.length, icon: FolderTree, href: "/dashboard/categories" },
    { label: "广告位", value: ads.length, icon: Megaphone, href: "/dashboard/ads" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-extrabold">概览</h1>
      <p className="mt-1 text-sm text-muted">欢迎回来，金牛 🐂</p>

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="rounded-xl border border-border bg-surface p-4 transition-colors hover:border-gold-soft"
          >
            <s.icon className="h-5 w-5 text-gold-strong" />
            <div className="mt-2 text-2xl font-extrabold">{s.value}</div>
            <div className="text-xs text-muted">{s.label}</div>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/dashboard/tools/new" className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-b from-gold to-gold-strong px-4 py-2 text-sm font-semibold text-white">
          <Plus className="h-4 w-4" /> 添加工具
        </Link>
        <Link href="/dashboard/posts/new" className="inline-flex items-center gap-1.5 rounded-lg border border-gold-soft bg-surface px-4 py-2 text-sm font-semibold hover:bg-surface-soft">
          <Plus className="h-4 w-4" /> 写文章
        </Link>
      </div>
    </div>
  );
}
