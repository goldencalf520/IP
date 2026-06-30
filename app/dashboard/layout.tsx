import Link from "next/link";
import { Wrench, FileText, FolderTree, Megaphone, LayoutDashboard, ExternalLink } from "lucide-react";
import { GoldenCalfLogo } from "@/components/goldencalf-logo";
import { LogoutButton } from "@/components/admin/logout-button";
import { hasDatabase } from "@/lib/env";

const NAV = [
  { href: "/dashboard", label: "概览", icon: LayoutDashboard },
  { href: "/dashboard/tools", label: "工具", icon: Wrench },
  { href: "/dashboard/posts", label: "文章", icon: FileText },
  { href: "/dashboard/categories", label: "分类", icon: FolderTree },
  { href: "/dashboard/ads", label: "广告位", icon: Megaphone },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="flex w-56 shrink-0 flex-col border-r border-border bg-surface p-4">
        <Link href="/dashboard" className="flex items-center gap-2 px-2">
          <GoldenCalfLogo size={30} />
          <span className="font-extrabold text-gold-gradient">后台</span>
        </Link>
        <nav className="mt-6 flex-1 space-y-1">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 hover:bg-surface-soft hover:text-gold-strong"
            >
              <n.icon className="h-4 w-4" /> {n.label}
            </Link>
          ))}
        </nav>
        <div className="space-y-1 border-t border-border pt-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted hover:bg-surface-soft"
          >
            <ExternalLink className="h-4 w-4" /> 查看前台
          </Link>
          <LogoutButton />
        </div>
      </aside>

      <main className="flex-1 overflow-x-hidden">
        {!hasDatabase && (
          <div className="border-b border-amber-300 bg-amber-50 px-6 py-2 text-sm text-amber-800">
            ⚠️ 未配置数据库（DATABASE_URL），当前为<strong>只读演示模式</strong>，新增/编辑不会保存。配置 Neon 连接串后即可正常使用。
          </div>
        )}
        <div className="mx-auto max-w-4xl p-6">{children}</div>
      </main>
    </div>
  );
}
