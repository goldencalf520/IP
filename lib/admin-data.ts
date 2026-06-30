import { eq } from "drizzle-orm";
import { db } from "./db";
import { categories, tools, posts, adSlots } from "./db/schema";
import { ensureSchema } from "./db/ensure-schema";
import { hasDatabase } from "./env";
import type { CategoryInput, ToolInput, PostInput, AdSlotInput } from "./validators";

/** 后台写操作。未接数据库时抛出友好错误（前台仍可只读浏览 mock 数据）。 */
function requireDb() {
  if (!hasDatabase || !db) {
    throw new Error("未配置数据库（DATABASE_URL），后台为只读演示模式。请在环境变量中配置 Neon 连接串后重试。");
  }
  return db;
}

// ───────── 分类 ─────────
export async function createCategory(input: CategoryInput) {
  const d = requireDb();
  await ensureSchema();
  const [row] = await d.insert(categories).values(input).returning();
  return row;
}
export async function updateCategory(id: number, input: CategoryInput) {
  const d = requireDb();
  await ensureSchema();
  const [row] = await d.update(categories).set(input).where(eq(categories.id, id)).returning();
  return row;
}
export async function deleteCategory(id: number) {
  const d = requireDb();
  await ensureSchema();
  await d.delete(categories).where(eq(categories.id, id));
}

// ───────── 工具 ─────────
export async function createTool(input: ToolInput) {
  const d = requireDb();
  await ensureSchema();
  const [row] = await d.insert(tools).values(input).returning();
  return row;
}
export async function updateTool(id: number, input: ToolInput) {
  const d = requireDb();
  await ensureSchema();
  const [row] = await d.update(tools).set(input).where(eq(tools.id, id)).returning();
  return row;
}
export async function deleteTool(id: number) {
  const d = requireDb();
  await ensureSchema();
  await d.delete(tools).where(eq(tools.id, id));
}

// ───────── 文章 ─────────
export async function createPost(input: PostInput) {
  const d = requireDb();
  await ensureSchema();
  const [row] = await d.insert(posts).values({ ...input, updatedAt: new Date() }).returning();
  return row;
}
export async function updatePost(id: number, input: PostInput) {
  const d = requireDb();
  await ensureSchema();
  const [row] = await d
    .update(posts)
    .set({ ...input, updatedAt: new Date() })
    .where(eq(posts.id, id))
    .returning();
  return row;
}
export async function deletePost(id: number) {
  const d = requireDb();
  await ensureSchema();
  await d.delete(posts).where(eq(posts.id, id));
}

// ───────── 广告位 ─────────
export async function createAdSlot(input: AdSlotInput) {
  const d = requireDb();
  await ensureSchema();
  const [row] = await d.insert(adSlots).values(input).returning();
  return row;
}
export async function updateAdSlot(id: number, input: AdSlotInput) {
  const d = requireDb();
  await ensureSchema();
  const [row] = await d.update(adSlots).set(input).where(eq(adSlots.id, id)).returning();
  return row;
}
export async function deleteAdSlot(id: number) {
  const d = requireDb();
  await ensureSchema();
  await d.delete(adSlots).where(eq(adSlots.id, id));
}

// 后台列表（含未发布文章、全部分类/工具/广告位）
export async function adminListTools() {
  requireDb();
  await ensureSchema();
  return db!.select().from(tools).orderBy(tools.sort, tools.id);
}
export async function adminListPosts() {
  requireDb();
  await ensureSchema();
  return db!.select().from(posts).orderBy(posts.createdAt);
}
export async function adminListCategories() {
  requireDb();
  await ensureSchema();
  return db!.select().from(categories).orderBy(categories.kind, categories.sort);
}
