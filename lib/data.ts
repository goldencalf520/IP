import { and, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "./db";
import { categories, tools, posts, adSlots } from "./db/schema";
import { ensureSchema } from "./db/ensure-schema";
import { hasDatabase } from "./env";
import { mockCategories, mockTools, mockPosts, mockAdSlots } from "./mock-data";
import type {
  Category,
  CategoryKind,
  Tool,
  Post,
  AdSlot,
  AdPlacement,
} from "./types";

/**
 * 统一数据访问层。
 * - 配了 DATABASE_URL：走 Drizzle/Neon
 * - 没配：走 mock-data，前台照常可浏览（只读）
 */

// ───────── 行 → 领域类型映射 ─────────
type ToolJoin = { tool: typeof tools.$inferSelect; category: typeof categories.$inferSelect | null };
type PostJoin = { post: typeof posts.$inferSelect; category: typeof categories.$inferSelect | null };

function mapTool({ tool, category }: ToolJoin): Tool {
  return {
    ...tool,
    description: tool.description ?? "",
    tags: tool.tags ?? [],
    categorySlug: category?.slug ?? null,
    categoryName: category?.name ?? null,
    createdAt: tool.createdAt.toISOString(),
  };
}

function mapPost({ post, category }: PostJoin): Post {
  return {
    ...post,
    tags: post.tags ?? [],
    categorySlug: category?.slug ?? null,
    categoryName: category?.name ?? null,
    createdAt: post.createdAt.toISOString(),
    updatedAt: post.updatedAt.toISOString(),
  };
}

// ───────── 分类 ─────────
export async function getCategories(kind?: CategoryKind): Promise<Category[]> {
  if (!hasDatabase || !db) {
    return mockCategories
      .filter((c) => !kind || c.kind === kind)
      .sort((a, b) => a.sort - b.sort);
  }
  await ensureSchema();
  const rows = await db
    .select()
    .from(categories)
    .where(kind ? eq(categories.kind, kind) : undefined)
    .orderBy(categories.sort, categories.id);
  return rows;
}

// ───────── 工具 ─────────
export async function getTools(opts: {
  categorySlug?: string;
  featured?: boolean;
  search?: string;
  limit?: number;
} = {}): Promise<Tool[]> {
  if (!hasDatabase || !db) {
    let list = [...mockTools];
    if (opts.categorySlug) list = list.filter((t) => t.categorySlug === opts.categorySlug);
    if (opts.featured) list = list.filter((t) => t.featured);
    if (opts.search) {
      const q = opts.search.toLowerCase();
      list = list.filter(
        (t) => t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q),
      );
    }
    list.sort((a, b) => a.sort - b.sort || b.clicks - a.clicks);
    return opts.limit ? list.slice(0, opts.limit) : list;
  }
  await ensureSchema();
  const conds = [];
  if (opts.categorySlug) conds.push(eq(categories.slug, opts.categorySlug));
  if (opts.featured) conds.push(eq(tools.featured, true));
  if (opts.search) {
    conds.push(or(ilike(tools.name, `%${opts.search}%`), ilike(tools.description, `%${opts.search}%`))!);
  }
  const rows = await db
    .select({ tool: tools, category: categories })
    .from(tools)
    .leftJoin(categories, eq(tools.categoryId, categories.id))
    .where(conds.length ? and(...conds) : undefined)
    .orderBy(tools.sort, desc(tools.clicks))
    .limit(opts.limit ?? 1000);
  return rows.map(mapTool);
}

export async function getToolBySlug(slug: string): Promise<Tool | null> {
  if (!hasDatabase || !db) {
    return mockTools.find((t) => t.slug === slug) ?? null;
  }
  await ensureSchema();
  const rows = await db
    .select({ tool: tools, category: categories })
    .from(tools)
    .leftJoin(categories, eq(tools.categoryId, categories.id))
    .where(eq(tools.slug, slug))
    .limit(1);
  return rows[0] ? mapTool(rows[0]) : null;
}

export async function incrementToolClicks(id: number): Promise<void> {
  if (!hasDatabase || !db) return;
  await ensureSchema();
  await db.update(tools).set({ clicks: sql`${tools.clicks} + 1` }).where(eq(tools.id, id));
}

// ───────── 文章 ─────────
export async function getPosts(opts: {
  categorySlug?: string;
  featured?: boolean;
  search?: string;
  limit?: number;
  includeUnpublished?: boolean;
} = {}): Promise<Post[]> {
  if (!hasDatabase || !db) {
    let list = [...mockPosts];
    if (!opts.includeUnpublished) list = list.filter((p) => p.published);
    if (opts.categorySlug) list = list.filter((p) => p.categorySlug === opts.categorySlug);
    if (opts.featured) list = list.filter((p) => p.featured);
    if (opts.search) {
      const q = opts.search.toLowerCase();
      list = list.filter(
        (p) => p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q),
      );
    }
    list.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
    return opts.limit ? list.slice(0, opts.limit) : list;
  }
  await ensureSchema();
  const conds = [];
  if (!opts.includeUnpublished) conds.push(eq(posts.published, true));
  if (opts.categorySlug) conds.push(eq(categories.slug, opts.categorySlug));
  if (opts.featured) conds.push(eq(posts.featured, true));
  if (opts.search) {
    conds.push(or(ilike(posts.title, `%${opts.search}%`), ilike(posts.excerpt, `%${opts.search}%`))!);
  }
  const rows = await db
    .select({ post: posts, category: categories })
    .from(posts)
    .leftJoin(categories, eq(posts.categoryId, categories.id))
    .where(conds.length ? and(...conds) : undefined)
    .orderBy(desc(posts.createdAt))
    .limit(opts.limit ?? 1000);
  return rows.map(mapPost);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (!hasDatabase || !db) {
    return mockPosts.find((p) => p.slug === slug) ?? null;
  }
  await ensureSchema();
  const rows = await db
    .select({ post: posts, category: categories })
    .from(posts)
    .leftJoin(categories, eq(posts.categoryId, categories.id))
    .where(eq(posts.slug, slug))
    .limit(1);
  return rows[0] ? mapPost(rows[0]) : null;
}

export async function incrementPostViews(id: number): Promise<void> {
  if (!hasDatabase || !db) return;
  await ensureSchema();
  await db.update(posts).set({ views: sql`${posts.views} + 1` }).where(eq(posts.id, id));
}

// ───────── 广告位 ─────────
export async function getAdsByPlacement(placement: AdPlacement): Promise<AdSlot[]> {
  if (!hasDatabase || !db) {
    return mockAdSlots.filter((a) => a.placement === placement && a.enabled);
  }
  await ensureSchema();
  const rows = await db
    .select()
    .from(adSlots)
    .where(and(eq(adSlots.placement, placement), eq(adSlots.enabled, true)))
    .orderBy(adSlots.sort, adSlots.id);
  return rows;
}

export async function getAllAdSlots(): Promise<AdSlot[]> {
  if (!hasDatabase || !db) return mockAdSlots;
  await ensureSchema();
  return db.select().from(adSlots).orderBy(adSlots.placement, adSlots.sort);
}
