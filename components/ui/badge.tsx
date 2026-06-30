import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  variant = "soft",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "soft" | "gold" | "outline";
}) {
  const styles = {
    soft: "bg-surface-soft text-muted",
    gold: "bg-gold-soft text-gold-strong",
    outline: "border border-border text-muted",
  }[variant];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        styles,
        className,
      )}
    >
      {children}
    </span>
  );
}
