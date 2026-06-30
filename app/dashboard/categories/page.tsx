import { getCategories } from "@/lib/data";
import { saveCategoryAction, deleteCategoryAction } from "../actions";
import { Field, TextInput, Select } from "@/components/admin/fields";
import { Button } from "@/components/ui/button";

export default async function AdminCategoriesPage() {
  const cats = await getCategories();
  const toolCats = cats.filter((c) => c.kind === "tool");
  const postCats = cats.filter((c) => c.kind === "post");

  return (
    <div>
      <h1 className="text-2xl font-extrabold">分类管理</h1>

      {/* 新增 */}
      <form action={saveCategoryAction} className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-border bg-surface p-4 sm:grid-cols-5">
        <Field label="名称" className="col-span-2 sm:col-span-1"><TextInput name="name" required placeholder="AI 工具" /></Field>
        <Field label="Slug"><TextInput name="slug" required placeholder="ai" /></Field>
        <Field label="类型">
          <Select name="kind" defaultValue="tool">
            <option value="tool">工具分类</option>
            <option value="post">文章分类</option>
          </Select>
        </Field>
        <Field label="图标" hint="lucide 名"><TextInput name="icon" placeholder="Sparkles" /></Field>
        <div className="flex items-end"><Button type="submit" className="w-full">添加</Button></div>
      </form>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {[
          { title: "工具分类", list: toolCats },
          { title: "文章分类", list: postCats },
        ].map(({ title, list }) => (
          <div key={title}>
            <h2 className="mb-2 font-bold">{title}</h2>
            <div className="overflow-hidden rounded-xl border border-border bg-surface">
              {list.map((c) => (
                <div key={c.id} className="flex items-center justify-between border-b border-border px-4 py-2.5 text-sm last:border-0">
                  <span>
                    <span className="font-medium">{c.name}</span>
                    <span className="ml-2 text-xs text-muted">/{c.slug}</span>
                  </span>
                  <form action={deleteCategoryAction}>
                    <input type="hidden" name="id" value={c.id} />
                    <button className="text-red-600 hover:underline">删除</button>
                  </form>
                </div>
              ))}
              {list.length === 0 && <div className="px-4 py-6 text-center text-sm text-muted">暂无</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
