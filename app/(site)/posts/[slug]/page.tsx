import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Eye, Calendar, ArrowLeft } from "lucide-react";
import { getPostBySlug, getPosts, incrementPostViews } from "@/lib/data";
import { Markdown } from "@/components/markdown";
import { Badge } from "@/components/ui/badge";
import { Sidebar } from "@/components/sidebar";
import { AdSlot } from "@/components/ad-slot";
import { PostCard } from "@/components/post-card";
import { timeAgo } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "文章未找到" };
  return { title: post.title, description: post.excerpt };
}

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post || !post.published) notFound();

  // 异步累加阅读量，不阻塞渲染
  void incrementPostViews(post.id);
  const related = (await getPosts({ categorySlug: post.categorySlug ?? undefined, limit: 4 }))
    .filter((p) => p.id !== post.id)
    .slice(0, 2);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <Link href="/posts" className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-gold-strong">
        <ArrowLeft className="h-4 w-4" /> 返回文章列表
      </Link>

      <div className="flex flex-col gap-8 lg:flex-row">
        <article className="min-w-0 flex-1">
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface">
            {post.coverImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={post.coverImage} alt={post.title} className="aspect-[2/1] w-full object-cover" />
            )}
            <div className="p-6 md:p-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {post.categoryName && <Badge variant="gold">{post.categoryName}</Badge>}
                {post.tags.map((t) => (
                  <Badge key={t}>#{t}</Badge>
                ))}
              </div>
              <h1 className="text-2xl font-extrabold leading-snug md:text-3xl">{post.title}</h1>
              <div className="mt-3 flex items-center gap-4 text-sm text-muted">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" /> {timeAgo(post.createdAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-4 w-4" /> {post.views.toLocaleString()} 阅读
                </span>
                <span>by 金牛 goldencalf</span>
              </div>

              <AdSlot placement="post_top" className="my-6" />

              <hr className="my-6 border-border" />
              <Markdown>{post.content}</Markdown>

              <AdSlot placement="post_bottom" className="mt-8" />
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-8">
              <h2 className="mb-4 text-lg font-bold">相关推荐</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {related.map((p) => (
                  <PostCard key={p.id} post={p} />
                ))}
              </div>
            </section>
          )}
        </article>

        <Sidebar />
      </div>
    </div>
  );
}
