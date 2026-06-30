import Link from "next/link";
import { Icon } from "./icon";

export function SectionHeading({
  icon,
  title,
  href,
  hrefLabel = "查看全部",
}: {
  icon?: string;
  title: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold-soft text-gold-strong">
        <Icon name={icon} className="h-4 w-4" />
      </span>
      <h2 className="text-lg font-bold tracking-tight">{title}</h2>
      {href && (
        <Link href={href} className="ml-auto text-sm text-muted hover:text-gold-strong">
          {hrefLabel} →
        </Link>
      )}
    </div>
  );
}
