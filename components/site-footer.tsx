import Link from "next/link";
import { GoldenCalfLogo } from "./goldencalf-logo";
import { AdSlot } from "./ad-slot";
import { SocialLinks } from "./social-links";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-surface-soft/40">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <AdSlot placement="footer" className="mb-8" />
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <GoldenCalfLogo size={30} />
              <span className="font-extrabold text-gold-gradient">GoldenCalf</span>
            </div>
            <p className="mt-3 text-sm text-muted">
              金牛 · goldencalf 的私人工具库。分享真正好用的工具与资源，愿你也牛气冲天、效率满满。
            </p>
            <SocialLinks className="mt-4" />
          </div>
          <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
            <Link href="/tools" className="text-muted hover:text-gold-strong">工具库</Link>
            <Link href="/posts" className="text-muted hover:text-gold-strong">文章</Link>
            <Link href="/about" className="text-muted hover:text-gold-strong">关于金牛</Link>
            <Link href="/login" className="text-muted hover:text-gold-strong">后台管理</Link>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-xs text-muted">
          © {new Date().getFullYear()} GoldenCalf · 金牛工具库. 内容仅供分享交流，部分链接为推广链接。
        </div>
      </div>
    </footer>
  );
}
