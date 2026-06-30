import { getCategories } from "@/lib/data";
import { ToolForm } from "@/components/admin/tool-form";

export default async function NewToolPage() {
  const categories = await getCategories("tool");
  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold">新建工具</h1>
      <ToolForm categories={categories} />
    </div>
  );
}
