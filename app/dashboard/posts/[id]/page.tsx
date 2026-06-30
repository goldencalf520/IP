import { notFound } from "next/navigation";
import { getCategories, getPosts } from "@/lib/data";
import { PostForm } from "@/components/admin/post-form";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [categories, posts] = await Promise.all([
    getCategories("post"),
    getPosts({ includeUnpublished: true }),
  ]);
  const post = posts.find((p) => p.id === Number(id));
  if (!post) notFound();
  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold">编辑文章</h1>
      <PostForm post={post} categories={categories} />
    </div>
  );
}
