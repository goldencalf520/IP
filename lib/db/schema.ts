/**
 * 权威 schema 来源。改动后跑 `npm run db:generate` 生成迁移。
 * 同步在 ensure-schema.ts 补一条幂等 DDL 作为运行时兜底。
 */
import {
  pgTable,
  serial,
  varchar,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
  pgEnum,
} from "drizzle-orm/pg-core";

export const categoryKind = pgEnum("category_kind", ["tool", "post"]);
export const adPlacement = pgEnum("ad_placement", [
  "header",
  "sidebar",
  "in_feed",
  "post_top",
  "post_bottom",
  "footer",
]);

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 64 }).notNull(),
  slug: varchar("slug", { length: 96 }).notNull().unique(),
  kind: categoryKind("kind").notNull().default("tool"),
  icon: varchar("icon", { length: 64 }),
  sort: integer("sort").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const tools = pgTable("tools", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 128 }).notNull(),
  slug: varchar("slug", { length: 160 }).notNull().unique(),
  description: text("description").notNull().default(""),
  url: text("url").notNull(),
  icon: text("icon"),
  categoryId: integer("category_id").references(() => categories.id, { onDelete: "set null" }),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
  featured: boolean("featured").notNull().default(false),
  clicks: integer("clicks").notNull().default(0),
  sort: integer("sort").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull().unique(),
  excerpt: text("excerpt").notNull().default(""),
  content: text("content").notNull().default(""),
  coverImage: text("cover_image"),
  categoryId: integer("category_id").references(() => categories.id, { onDelete: "set null" }),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
  featured: boolean("featured").notNull().default(false),
  views: integer("views").notNull().default(0),
  published: boolean("published").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const adSlots = pgTable("ad_slots", {
  id: serial("id").primaryKey(),
  placement: adPlacement("placement").notNull(),
  title: varchar("title", { length: 128 }).notNull().default(""),
  imageUrl: text("image_url"),
  linkUrl: text("link_url"),
  html: text("html"),
  enabled: boolean("enabled").notNull().default(true),
  sort: integer("sort").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type ToolRow = typeof tools.$inferSelect;
export type PostRow = typeof posts.$inferSelect;
export type CategoryRow = typeof categories.$inferSelect;
export type AdSlotRow = typeof adSlots.$inferSelect;
