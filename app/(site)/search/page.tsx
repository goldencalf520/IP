import type { Metadata } from "next";
import { getTools, getPosts } from "@/lib/data";
import { ToolCard } from "@/components/tool-card";
import { PostCard } from "@/components/post-card";
import { SearchBox } from "@/components/search-box";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "搜索" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const [tools, posts] = query
    ? await Promise.all([getTools({ search: query }), getPosts({ search: query })])
    : [[], []];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-extrabold">搜索</h1>
      <div className="mt-4 max-w-lg">
        <SearchBox />
      </div>

      {query && (
        <p className="mt-4 text-sm text-muted">
          「<span className="font-medium text-foreground">{query}</span>」找到 {tools.length} 个工具、{posts.length} 篇文章
        </p>
      )}

      {tools.length > 0 && (
        <section className="mt-8">
          <SectionHeading icon="Wrench" title="相关工具" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {tools.map((t) => (
              <ToolCard key={t.id} tool={t} />
            ))}
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="mt-10">
          <SectionHeading icon="BookOpen" title="相关文章" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {posts.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}

      {query && tools.length === 0 && posts.length === 0 && (
        <p className="mt-10 rounded-xl border border-dashed border-border p-10 text-center text-muted">
          没有找到与「{query}」相关的内容，换个关键词试试？
        </p>
      )}
    </div>
  );
}
