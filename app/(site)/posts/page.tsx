import Link from "next/link";
import type { Metadata } from "next";
import { getPosts, getCategories } from "@/lib/data";
import { PostCard } from "@/components/post-card";
import { Sidebar } from "@/components/sidebar";
import { AdSlot } from "@/components/ad-slot";

export const metadata: Metadata = { title: "文章" };

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const [cats, posts] = await Promise.all([
    getCategories("post"),
    getPosts({ categorySlug: cat }),
  ]);
  const active = cats.find((c) => c.slug === cat);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold">{active ? active.name : "全部文章"}</h1>
        <p className="mt-1 text-sm text-muted">测评 · 教程 · 福利，共 {posts.length} 篇</p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <Link
          href="/posts"
          className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
            !cat ? "bg-gradient-to-b from-gold to-gold-strong text-white" : "bg-surface-soft text-foreground/75 hover:bg-gold-soft"
          }`}
        >
          全部
        </Link>
        {cats.map((c) => (
          <Link
            key={c.id}
            href={`/posts?cat=${c.slug}`}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
              cat === c.slug
                ? "bg-gradient-to-b from-gold to-gold-strong text-white"
                : "bg-surface-soft text-foreground/75 hover:bg-gold-soft"
            }`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="min-w-0 flex-1">
          {posts.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border p-10 text-center text-muted">
              暂无文章。
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {posts.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          )}
          <AdSlot placement="in_feed" className="mt-8" />
        </div>
        <Sidebar />
      </div>
    </div>
  );
}
