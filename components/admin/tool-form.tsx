import Link from "next/link";
import { Field, TextInput, Textarea, Select, Checkbox } from "./fields";
import { Button } from "@/components/ui/button";
import { saveToolAction } from "@/app/dashboard/actions";
import type { Tool, Category } from "@/lib/types";

export function ToolForm({ tool, categories }: { tool?: Tool; categories: Category[] }) {
  const action = saveToolAction.bind(null, tool ? String(tool.id) : null);
  return (
    <form action={action} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="名称">
          <TextInput name="name" defaultValue={tool?.name} required placeholder="ChatGPT" />
        </Field>
        <Field label="Slug" hint="URL 标识，留意唯一">
          <TextInput name="slug" defaultValue={tool?.slug} required placeholder="chatgpt" />
        </Field>
      </div>

      <Field label="一句话简介">
        <Textarea name="description" defaultValue={tool?.description} placeholder="它能帮你做什么…" />
      </Field>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="跳转链接">
          <TextInput name="url" type="url" defaultValue={tool?.url} required placeholder="https://…" />
        </Field>
        <Field label="图标" hint="emoji 或图片 URL，如 🤖 或 https://…/logo.png">
          <TextInput name="icon" defaultValue={tool?.icon ?? ""} placeholder="🤖" />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="分类">
          <Select name="categoryId" defaultValue={tool?.categoryId ?? ""}>
            <option value="">未分类</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </Select>
        </Field>
        <Field label="标签" hint="逗号分隔，如 AI, 写作">
          <TextInput name="tags" defaultValue={tool?.tags.join(", ")} placeholder="AI, 写作" />
        </Field>
      </div>

      <div className="flex items-center gap-6">
        <Checkbox name="featured" label="设为精选" defaultChecked={tool?.featured} />
        <Field label="排序权重" className="w-32">
          <TextInput name="sort" type="number" defaultValue={tool?.sort ?? 0} />
        </Field>
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit">{tool ? "保存修改" : "创建工具"}</Button>
        <Link href="/dashboard/tools" className="inline-flex items-center rounded-lg border border-border px-4 py-2 text-sm hover:bg-surface-soft">
          取消
        </Link>
      </div>
    </form>
  );
}
