import { getCategories } from "@/lib/data";
import { PostForm } from "@/components/admin/post-form";

export default async function NewPostPage() {
  const categories = await getCategories("post");
  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold">写文章</h1>
      <PostForm categories={categories} />
    </div>
  );
}
