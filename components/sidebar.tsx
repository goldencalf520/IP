import Link from "next/link";
import { GoldenCalfAvatar } from "./avatar";
import { AdSlot } from "./ad-slot";
import { SocialLinks } from "./social-links";
import { ToolCardCompact } from "./tool-card";
import { getTools } from "@/lib/data";
import { Flame } from "lucide-react";

/** 前台侧边栏：金牛名片 + 侧栏广告 + 热门工具。 */
export async function Sidebar() {
  const hot = await getTools({ limit: 6 });
  hot.sort((a, b) => b.clicks - a.clicks);
  return (
    <aside className="w-full space-y-6 lg:w-72 lg:shrink-0">
      {/* 金牛名片 */}
      <div className="gold-ring rounded-[var(--radius-card)] border border-gold-soft bg-surface p-5 text-center">
        <GoldenCalfAvatar size={72} className="mx-auto ring-4 ring-gold-soft" />

        <h3 className="mt-3 font-extrabold text-gold-gradient">GoldenCalf · 金牛</h3>
        <p className="mt-1 text-xs text-muted">分享真正好用的工具与资源</p>
        <Link
          href="/about"
          className="mt-3 inline-block rounded-full bg-surface-soft px-4 py-1.5 text-xs font-medium text-gold-strong hover:bg-gold-soft"
        >
          认识金牛 →
        </Link>
        <SocialLinks className="mt-3 justify-center" size="sm" />
      </div>

      <AdSlot placement="sidebar" />

      {/* 热门工具 */}
      <div className="rounded-[var(--radius-card)] border border-border bg-surface p-4">
        <h3 className="mb-3 flex items-center gap-1.5 font-semibold">
          <Flame className="h-4 w-4 text-accent" />
          热门工具
        </h3>
        <div className="space-y-2">
          {hot.map((t) => (
            <ToolCardCompact key={t.id} tool={t} />
          ))}
        </div>
      </div>
    </aside>
  );
}
