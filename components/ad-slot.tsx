import { getAdsByPlacement } from "@/lib/data";
import { AD_PLACEMENT_LABELS, type AdPlacement } from "@/lib/types";
import { cn } from "@/lib/utils";

const SIZE: Record<AdPlacement, string> = {
  header: "h-24 md:h-28",
  sidebar: "h-60",
  in_feed: "h-32",
  post_top: "h-24",
  post_bottom: "h-28",
  footer: "h-20",
};

/**
 * 广告位渲染器。优先级：自定义 HTML（如 AdSense）→ 图片链接 → 招租占位。
 * 后台「广告位」里启用/配置对应 placement 即可全站生效。
 */
export async function AdSlot({
  placement,
  className,
}: {
  placement: AdPlacement;
  className?: string;
}) {
  const ads = await getAdsByPlacement(placement);
  if (ads.length === 0) return null;

  return (
    <div className={cn("space-y-3", className)}>
      {ads.map((ad) => {
        if (ad.html) {
          return (
            <div
              key={ad.id}
              className="overflow-hidden rounded-xl"
              dangerouslySetInnerHTML={{ __html: ad.html }}
            />
          );
        }
        if (ad.imageUrl) {
          return (
            <a
              key={ad.id}
              href={ad.linkUrl || "#"}
              target="_blank"
              rel="nofollow sponsored noopener"
              className="block overflow-hidden rounded-xl border border-border"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ad.imageUrl} alt={ad.title} className="w-full object-cover" />
            </a>
          );
        }
        // 招租占位
        return (
          <a
            key={ad.id}
            href={ad.linkUrl || "#"}
            target="_blank"
            rel="nofollow noopener"
            className={cn(
              "flex w-full items-center justify-center rounded-xl border border-dashed border-gold-soft bg-surface-soft text-center text-sm text-muted transition-colors hover:border-gold hover:text-gold-strong",
              SIZE[placement],
            )}
          >
            <span>
              <span className="block text-xs tracking-wider text-gold-strong/70">广告 ADVERTISEMENT</span>
              <span className="mt-1 block font-medium">
                {ad.title || `${AD_PLACEMENT_LABELS[placement]} · 招租中`}
              </span>
            </span>
          </a>
        );
      })}
    </div>
  );
}
