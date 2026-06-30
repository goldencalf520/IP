import Link from "next/link";
import { Field, TextInput, Textarea, Select, Checkbox } from "./fields";
import { Button } from "@/components/ui/button";
import { savePostAction } from "@/app/dashboard/actions";
import type { Post, Category } from "@/lib/types";

export function PostForm({ post, categories }: { post?: Post; categories: Category[] }) {
  const action = savePostAction.bind(null, post ? String(post.id) : null);
  return (
    <form action={action} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="标题">
          <TextInput name="title" defaultValue={post?.title} required />
        </Field>
        <Field label="Slug" hint="URL 标识，唯一">
          <TextInput name="slug" defaultValue={post?.slug} required placeholder="my-post" />
        </Field>
      </div>

      <Field label="摘要" hint="列表页与 SEO 展示">
        <Textarea name="excerpt" defaultValue={post?.excerpt} className="min-h-16" />
      </Field>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="分类">
          <Select name="categoryId" defaultValue={post?.categoryId ?? ""}>
            <option value="">未分类</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </Select>
        </Field>
        <Field label="封面图 URL" hint="留空则用默认金牛占位">
          <TextInput name="coverImage" defaultValue={post?.coverImage ?? ""} placeholder="https://…" />
        </Field>
      </div>

      <Field label="标签" hint="逗号分隔">
        <TextInput name="tags" defaultValue={post?.tags.join(", ")} placeholder="AI, 效率" />
      </Field>

      <Field label="正文（Markdown）">
        <Textarea name="content" defaultValue={post?.content} className="min-h-80 font-mono text-xs" placeholder="## 小标题&#10;&#10;支持 Markdown 语法…" />
      </Field>

      <div className="flex items-center gap-6">
        <Checkbox name="featured" label="设为精选" defaultChecked={post?.featured} />
        <Checkbox name="published" label="发布（取消勾选则存为草稿）" defaultChecked={post?.published ?? true} />
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit">{post ? "保存修改" : "发布文章"}</Button>
        <Link href="/dashboard/posts" className="inline-flex items-center rounded-lg border border-border px-4 py-2 text-sm hover:bg-surface-soft">
          取消
        </Link>
      </div>
    </form>
  );
}
