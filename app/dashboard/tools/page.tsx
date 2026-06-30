import Link from "next/link";
import { Plus, Pencil } from "lucide-react";
import { getTools } from "@/lib/data";
import { deleteToolAction } from "../actions";
import { Badge } from "@/components/ui/badge";

export default async function AdminToolsPage() {
  const tools = await getTools();
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold">工具管理</h1>
        <Link href="/dashboard/tools/new" className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-b from-gold to-gold-strong px-4 py-2 text-sm font-semibold text-white">
          <Plus className="h-4 w-4" /> 新建
        </Link>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-border bg-surface">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-surface-soft text-left text-muted">
            <tr>
              <th className="px-4 py-2 font-medium">名称</th>
              <th className="px-4 py-2 font-medium">分类</th>
              <th className="px-4 py-2 font-medium">点击</th>
              <th className="px-4 py-2 font-medium">操作</th>
            </tr>
          </thead>
          <tbody>
            {tools.map((t) => (
              <tr key={t.id} className="border-b border-border last:border-0">
                <td className="px-4 py-2.5">
                  <span className="mr-1.5">{/^https?:/.test(t.icon ?? "") ? "🔗" : t.icon}</span>
                  <span className="font-medium">{t.name}</span>
                  {t.featured && <Badge variant="gold" className="ml-2">荐</Badge>}
                </td>
                <td className="px-4 py-2.5 text-muted">{t.categoryName ?? "—"}</td>
                <td className="px-4 py-2.5 text-muted">{t.clicks.toLocaleString()}</td>
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-3">
                    <Link href={`/dashboard/tools/${t.id}`} className="inline-flex items-center gap-1 text-gold-strong hover:underline">
                      <Pencil className="h-3.5 w-3.5" /> 编辑
                    </Link>
                    <form action={deleteToolAction}>
                      <input type="hidden" name="id" value={t.id} />
                      <button className="text-red-600 hover:underline">删除</button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {tools.length === 0 && (
              <tr><td colSpan={4} className="px-4 py-10 text-center text-muted">还没有工具，点右上角新建。</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
