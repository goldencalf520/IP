/** 前后端共用的领域类型。 */

export type CategoryKind = "tool" | "post";

export type AdPlacement =
  | "header"      // 顶部横幅
  | "sidebar"     // 侧边栏
  | "in_feed"     // 信息流插入
  | "post_top"    // 文章顶部
  | "post_bottom" // 文章底部
  | "footer";     // 页脚

export const AD_PLACEMENT_LABELS: Record<AdPlacement, string> = {
  header: "顶部横幅",
  sidebar: "侧边栏",
  in_feed: "信息流插入",
  post_top: "文章顶部",
  post_bottom: "文章底部",
  footer: "页脚",
};

export interface Category {
  id: number;
  name: string;
  slug: string;
  kind: CategoryKind;
  icon: string | null; // lucide 图标名
  sort: number;
}

export interface Tool {
  id: number;
  name: string;
  slug: string;
  description: string;
  url: string;
  icon: string | null; // 图片 URL 或 emoji
  categoryId: number | null;
  categorySlug?: string | null;
  categoryName?: string | null;
  tags: string[];
  featured: boolean;
  clicks: number;
  sort: number;
  createdAt: string;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string; // markdown
  coverImage: string | null;
  categoryId: number | null;
  categorySlug?: string | null;
  categoryName?: string | null;
  tags: string[];
  featured: boolean;
  views: number;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdSlot {
  id: number;
  placement: AdPlacement;
  title: string;
  imageUrl: string | null;
  linkUrl: string | null;
  html: string | null; // 原始广告代码（如 AdSense）
  enabled: boolean;
  sort: number;
}
