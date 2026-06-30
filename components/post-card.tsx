import Link from "next/link";
import { Eye } from "lucide-react";
import type { Post } from "@/lib/types";
import { Badge } from "./ui/badge";
import { timeAgo } from "@/lib/utils";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_34px_-18px_rgba(184,134,11,0.55)]">
      <Link href={`/posts/${post.slug}`} className="block">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-gold-soft to-surface-soft">
          {post.coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-5xl opacity-40">🐂</div>
          )}
          {post.categoryName && (
            <span className="absolute left-3 top-3">
              <Badge variant="gold">{post.categoryName}</Badge>
            </span>
          )}
        </div>
        <div className="p-4">
          <h3 className="line-clamp-2 font-semibold leading-snug text-foreground group-hover:text-gold-strong">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-muted">{post.excerpt}</p>
          <div className="mt-3 flex items-center gap-3 text-xs text-muted">
            <span>{timeAgo(post.createdAt)}</span>
            <span className="flex items-center gap-1">
              <Eye className="h-3.5 w-3.5" />
              {post.views.toLocaleString()}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
