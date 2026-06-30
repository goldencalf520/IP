import { ArrowUpRight } from "lucide-react";
import type { Tool } from "@/lib/types";
import { Badge } from "./ui/badge";

function ToolIcon({ icon, name }: { icon: string | null; name: string }) {
  const isImg = icon && /^https?:\/\//.test(icon);
  if (isImg) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={icon!} alt={name} className="h-10 w-10 rounded-lg object-cover" />;
  }
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-soft text-xl">
      {icon || name.slice(0, 1)}
    </div>
  );
}

export function ToolCard({ tool }: { tool: Tool }) {
  return (
    <a
      href={`/go/${tool.slug}`}
      target="_blank"
      rel="nofollow noopener"
      className="group relative flex gap-3 rounded-[var(--radius-card)] border border-border bg-surface p-4 transition-all hover:-translate-y-0.5 hover:border-gold-soft hover:shadow-[0_10px_30px_-15px_rgba(184,134,11,0.5)]"
    >
      <ToolIcon icon={tool.icon} name={tool.name} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <h3 className="truncate font-semibold text-foreground group-hover:text-gold-strong">
            {tool.name}
          </h3>
          {tool.featured && <Badge variant="gold">荐</Badge>}
          <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
        </div>
        <p className="mt-1 line-clamp-2 text-sm text-muted">{tool.description}</p>
      </div>
    </a>
  );
}

export function ToolCardCompact({ tool }: { tool: Tool }) {
  return (
    <a
      href={`/go/${tool.slug}`}
      target="_blank"
      rel="nofollow noopener"
      className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm transition-colors hover:border-gold-soft hover:bg-surface-soft"
    >
      <span className="text-base">{/^https?:/.test(tool.icon ?? "") ? "🔗" : tool.icon || "·"}</span>
      <span className="truncate font-medium">{tool.name}</span>
    </a>
  );
}
