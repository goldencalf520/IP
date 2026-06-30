import { notFound } from "next/navigation";
import { getCategories, getTools } from "@/lib/data";
import { ToolForm } from "@/components/admin/tool-form";

export default async function EditToolPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [categories, tools] = await Promise.all([getCategories("tool"), getTools()]);
  const tool = tools.find((t) => t.id === Number(id));
  if (!tool) notFound();
  return (
    <div>
      <h1 className="mb-6 text-2xl font-extrabold">编辑工具</h1>
      <ToolForm tool={tool} categories={categories} />
    </div>
  );
}
