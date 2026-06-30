import * as Lucide from "lucide-react";
import type { LucideProps } from "lucide-react";

/** 按名字渲染 lucide 图标，找不到时回退到 Sparkles。 */
export function Icon({ name, ...props }: { name?: string | null } & Omit<LucideProps, "name">) {
  const map = Lucide as unknown as Record<string, React.ComponentType<LucideProps>>;
  const Cmp = (name && map[name]) || Lucide.Sparkles;
  return <Cmp {...props} />;
}
