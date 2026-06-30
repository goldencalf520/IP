import Link from "next/link";
import type { Metadata } from "next";
import { GoldenCalfAvatar } from "@/components/avatar";
import { AdSlot } from "@/components/ad-slot";
import { SocialLinks } from "@/components/social-links";
import { getTools, getPosts } from "@/lib/data";
import { Sparkles, Gift, Wrench } from "lucide-react";

export const metadata: Metadata = {
  title: "关于金牛 goldencalf",
  description: "金牛 goldencalf 的 IP 故事与本站定位。",
};

export default async function AboutPage() {
  const [tools, posts] = await Promise.all([getTools(), getPosts()]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      {/* IP 头像与称号 */}
      <div className="text-center">
        <GoldenCalfAvatar size={112} className="mx-auto shadow-[0_12px_40px_-12px_rgba(184,134,11,0.6)] ring-4 ring-gold-soft" />

        <h1 className="mt-4 text-3xl font-extrabold">
          <span className="text-gold-gradient">GoldenCalf</span> · 金牛
        </h1>
        <p className="mt-2 text-muted">一头爱折腾工具的金牛 🐂 · 称号 goldencalf</p>
        <SocialLinks className="mt-4 justify-center" />
      </div>

      {/* 数据 */}
      <div className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-4">
        <div className="rounded-xl border border-gold-soft bg-surface p-4 text-center">
          <div className="text-2xl font-extrabold text-gold-strong">{tools.length}</div>
          <div className="text-xs text-muted">收录工具</div>
        </div>
        <div className="rounded-xl border border-gold-soft bg-surface p-4 text-center">
          <div className="text-2xl font-extrabold text-gold-strong">{posts.length}</div>
          <div className="text-xs text-muted">原创文章</div>
        </div>
      </div>

      <div className="prose-gold mt-10">
        <h2>关于这个站</h2>
        <p>
          这里是金牛（goldencalf）的私人工具库。我相信好工具能让人事半功倍——所以把自己日常真正在用、亲手测过的工具与资源都收在这里，
          配上踩坑测评、上手教程，还有时不时的薅羊毛福利。
        </p>
        <p>取名「金牛」，一是属相，二是图个牛气冲天的好彩头：愿来这儿的朋友都效率满满、收获满满。</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { icon: Wrench, t: "精选工具", d: "亲测好用才收录，不堆数量" },
          { icon: Sparkles, t: "深度测评", d: "讲清楚解决什么问题、怎么用" },
          { icon: Gift, t: "薅羊毛福利", d: "限免、优惠第一时间分享" },
        ].map(({ icon: I, t, d }) => (
          <div key={t} className="rounded-xl border border-border bg-surface p-5">
            <I className="h-6 w-6 text-gold-strong" />
            <h3 className="mt-2 font-bold">{t}</h3>
            <p className="mt-1 text-sm text-muted">{d}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-xl border border-gold-soft bg-surface-soft p-6 text-center">
        <h3 className="font-bold">想合作 / 投放广告？</h3>
        <p className="mt-1 text-sm text-muted">本站提供多个广告位，欢迎工具方与品牌合作。</p>
        <Link
          href="/tools"
          className="mt-3 inline-block rounded-lg bg-gradient-to-b from-gold to-gold-strong px-5 py-2 text-sm font-semibold text-white"
        >
          先去逛逛工具库
        </Link>
      </div>

      <AdSlot placement="footer" className="mt-10" />
    </div>
  );
}
