import Link from "next/link";
import { GoldenCalfAvatar } from "./avatar";
import { SearchBox } from "./search-box";
import { getCategories } from "@/lib/data";

const NAV = [
  { href: "/", label: "首页" },
  { href: "/tools", label: "工具库" },
  { href: "/posts", label: "文章" },
  { href: "/about", label: "关于" },
];

export async function SiteHeader() {
  const toolCats = await getCategories("tool");
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Link href="/" className="flex items-center gap-2">
          <GoldenCalfAvatar size={34} className="ring-2 ring-gold-soft" />
          <span className="text-lg font-extrabold tracking-tight">
            <span className="text-gold-gradient">GoldenCalf</span>
            <span className="ml-1 hidden text-sm font-medium text-muted sm:inline">金牛工具库</span>
          </span>
        </Link>

        <nav className="ml-2 hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-surface-soft hover:text-gold-strong"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden w-64 lg:block">
          <SearchBox />
        </div>
      </div>

      {/* 工具分类快捷条 */}
      <div className="border-t border-border/60 bg-surface-soft/50">
        <div className="mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-2 text-sm">
          <span className="shrink-0 text-muted">热门分类：</span>
          {toolCats.map((c) => (
            <Link
              key={c.id}
              href={`/tools?cat=${c.slug}`}
              className="shrink-0 rounded-full px-2.5 py-1 text-foreground/75 transition-colors hover:bg-gold-soft hover:text-gold-strong"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
