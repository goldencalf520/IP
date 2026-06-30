/**
 * 种子数据：把 mock-data 写入真实数据库。
 * 用法：配好 DATABASE_URL 后 `npm run db:seed`。
 */
import "dotenv/config";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";
import { ensureSchema } from "./ensure-schema";
import { mockCategories, mockTools, mockPosts, mockAdSlots } from "../mock-data";

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error("✗ 未配置 DATABASE_URL，无法 seed。");
    process.exit(1);
  }
  await ensureSchema();
  const db = drizzle(neon(url), { schema });

  console.log("→ 写入分类…");
  const slugToId = new Map<string, number>();
  for (const c of mockCategories) {
    const [row] = await db
      .insert(schema.categories)
      .values({ name: c.name, slug: c.slug, kind: c.kind, icon: c.icon, sort: c.sort })
      .onConflictDoNothing({ target: schema.categories.slug })
      .returning();
    if (row) slugToId.set(c.slug, row.id);
    else {
      const found = await db.select().from(schema.categories);
      const m = found.find((x) => x.slug === c.slug);
      if (m) slugToId.set(c.slug, m.id);
    }
  }

  console.log("→ 写入工具…");
  for (const t of mockTools) {
    await db
      .insert(schema.tools)
      .values({
        name: t.name, slug: t.slug, description: t.description, url: t.url, icon: t.icon,
        categoryId: t.categorySlug ? slugToId.get(t.categorySlug) ?? null : null,
        tags: t.tags, featured: t.featured, clicks: t.clicks, sort: t.sort,
      })
      .onConflictDoNothing({ target: schema.tools.slug });
  }

  console.log("→ 写入文章…");
  for (const p of mockPosts) {
    await db
      .insert(schema.posts)
      .values({
        title: p.title, slug: p.slug, excerpt: p.excerpt, content: p.content,
        coverImage: p.coverImage,
        categoryId: p.categorySlug ? slugToId.get(p.categorySlug) ?? null : null,
        tags: p.tags, featured: p.featured, views: p.views, published: p.published,
      })
      .onConflictDoNothing({ target: schema.posts.slug });
  }

  console.log("→ 写入广告位…");
  for (const a of mockAdSlots) {
    await db.insert(schema.adSlots).values({
      placement: a.placement, title: a.title, imageUrl: a.imageUrl,
      linkUrl: a.linkUrl, html: a.html, enabled: a.enabled, sort: a.sort,
    });
  }

  console.log("✓ Seed 完成");
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
