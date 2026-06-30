import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";
import { env } from "@/lib/env";

/**
 * Drizzle 客户端。仅在配置了 DATABASE_URL 时可用。
 * 未配置时 db 为 null，数据访问层会自动降级到 mock 数据。
 */
export const db = env.DATABASE_URL
  ? drizzle(neon(env.DATABASE_URL), { schema })
  : null;

export { schema };
