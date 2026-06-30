import { z } from "zod";

const tagsSchema = z
  .union([z.string(), z.array(z.string())])
  .transform((v) =>
    Array.isArray(v)
      ? v
      : v.split(",").map((s) => s.trim()).filter(Boolean),
  )
  .pipe(z.array(z.string()).max(20));

export const categoryInput = z.object({
  name: z.string().min(1, "名称必填").max(64),
  slug: z.string().min(1).max(96),
  kind: z.enum(["tool", "post"]),
  icon: z.string().max(64).optional().nullable(),
  sort: z.coerce.number().int().default(0),
});

export const toolInput = z.object({
  name: z.string().min(1, "名称必填").max(128),
  slug: z.string().min(1).max(160),
  description: z.string().max(2000).default(""),
  url: z.string().url("请填写合法链接"),
  icon: z.string().max(2048).optional().nullable(),
  categoryId: z.coerce.number().int().positive().optional().nullable(),
  tags: tagsSchema.default([]),
  featured: z.coerce.boolean().default(false),
  sort: z.coerce.number().int().default(0),
});

export const postInput = z.object({
  title: z.string().min(1, "标题必填").max(200),
  slug: z.string().min(1).max(220),
  excerpt: z.string().max(500).default(""),
  content: z.string().default(""),
  coverImage: z.string().max(2048).optional().nullable(),
  categoryId: z.coerce.number().int().positive().optional().nullable(),
  tags: tagsSchema.default([]),
  featured: z.coerce.boolean().default(false),
  published: z.coerce.boolean().default(true),
});

export const adSlotInput = z.object({
  placement: z.enum(["header", "sidebar", "in_feed", "post_top", "post_bottom", "footer"]),
  title: z.string().max(128).default(""),
  imageUrl: z.string().max(2048).optional().nullable(),
  linkUrl: z.string().max(2048).optional().nullable(),
  html: z.string().max(20000).optional().nullable(),
  enabled: z.coerce.boolean().default(true),
  sort: z.coerce.number().int().default(0),
});

export const loginInput = z.object({
  email: z.string().email("邮箱格式不正确"),
  password: z.string().min(1, "请输入密码"),
});

export type ToolInput = z.infer<typeof toolInput>;
export type PostInput = z.infer<typeof postInput>;
export type CategoryInput = z.infer<typeof categoryInput>;
export type AdSlotInput = z.infer<typeof adSlotInput>;
