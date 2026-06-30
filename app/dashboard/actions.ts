"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { toolInput, postInput, categoryInput, adSlotInput } from "@/lib/validators";
import * as admin from "@/lib/admin-data";

async function guard() {
  const session = await getSession();
  if (!session) redirect("/login");
}

/** FormData → 普通对象，空字符串转为 undefined（便于 optional 校验）。 */
function toObject(fd: FormData): Record<string, unknown> {
  const o: Record<string, unknown> = {};
  for (const [k, v] of fd.entries()) {
    if (typeof v === "string") o[k] = v === "" ? undefined : v;
    else o[k] = v;
  }
  return o;
}

function revalidateSite() {
  revalidatePath("/", "layout");
}

// ───────── 工具 ─────────
export async function saveToolAction(idStr: string | null, fd: FormData) {
  await guard();
  const data = toolInput.parse(toObject(fd));
  if (idStr) await admin.updateTool(Number(idStr), data);
  else await admin.createTool(data);
  revalidateSite();
  redirect("/dashboard/tools");
}

export async function deleteToolAction(fd: FormData) {
  await guard();
  await admin.deleteTool(Number(fd.get("id")));
  revalidateSite();
  revalidatePath("/dashboard/tools");
}

// ───────── 文章 ─────────
export async function savePostAction(idStr: string | null, fd: FormData) {
  await guard();
  const data = postInput.parse(toObject(fd));
  if (idStr) await admin.updatePost(Number(idStr), data);
  else await admin.createPost(data);
  revalidateSite();
  redirect("/dashboard/posts");
}

export async function deletePostAction(fd: FormData) {
  await guard();
  await admin.deletePost(Number(fd.get("id")));
  revalidateSite();
  revalidatePath("/dashboard/posts");
}

// ───────── 分类 ─────────
export async function saveCategoryAction(fd: FormData) {
  await guard();
  const id = fd.get("id");
  const data = categoryInput.parse(toObject(fd));
  if (id) await admin.updateCategory(Number(id), data);
  else await admin.createCategory(data);
  revalidateSite();
  revalidatePath("/dashboard/categories");
}

export async function deleteCategoryAction(fd: FormData) {
  await guard();
  await admin.deleteCategory(Number(fd.get("id")));
  revalidateSite();
  revalidatePath("/dashboard/categories");
}

// ───────── 广告位 ─────────
export async function saveAdAction(fd: FormData) {
  await guard();
  const id = fd.get("id");
  const data = adSlotInput.parse(toObject(fd));
  if (id) await admin.updateAdSlot(Number(id), data);
  else await admin.createAdSlot(data);
  revalidateSite();
  revalidatePath("/dashboard/ads");
}

export async function deleteAdAction(fd: FormData) {
  await guard();
  await admin.deleteAdSlot(Number(fd.get("id")));
  revalidateSite();
  revalidatePath("/dashboard/ads");
}
