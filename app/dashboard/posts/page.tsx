import Link from "next/link";
import { Plus, Pencil } from "lucide-react";
import { getPosts } from "@/lib/data";
import { deletePostAction } from "../actions";
import { Badge } from "@/components/ui/badge";

export default async function AdminPostsPage() {
  const posts = await getPosts({ includeUnpublished: true });
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold">文章管理</h1>
        <Link href="/dashboard/posts/new" className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-b from-gold to-gold-strong px-4 py-2 text-sm font-semibold text-white">
          <Plus className="h-4 w-4" /> 写文章
        </Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-border bg-surface">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-surface-soft text-left text-muted">
            <tr>
              <th className="px-4 py-2 font-medium">标题</th>
              <th className="px-4 py-2 font-medium">分类</th>
              <th className="px-4 py-2 font-medium">状态</th>
              <th className="px-4 py-2 font-medium">操作</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id} className="border-b border-border last:border-0">
                <td className="px-4 py-2.5">
                  <span className="font-medium">{p.title}</span>
                  {p.featured && <Badge variant="gold" className="ml-2">荐</Badge>}
                </td>
                <td className="px-4 py-2.5 text-muted">{p.categoryName ?? "—"}</td>
                <td className="px-4 py-2.5">
                  {p.published ? <Badge variant="gold">已发布</Badge> : <Badge>草稿</Badge>}
                </td>
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-3">
                    <Link href={`/dashboard/posts/${p.id}`} className="inline-flex items-center gap-1 text-gold-strong hover:underline">
                      <Pencil className="h-3.5 w-3.5" /> 编辑
                    </Link>
                    <form action={deletePostAction}>
                      <input type="hidden" name="id" value={p.id} />
                      <button className="text-red-600 hover:underline">删除</button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr><td colSpan={4} className="px-4 py-10 text-center text-muted">还没有文章。</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
