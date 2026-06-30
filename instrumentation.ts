/** 冷启动钩子：确保数据库表/枚举存在（运行时兜底）。未配置 DATABASE_URL 时什么都不做。 */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.DATABASE_URL) {
    const { ensureSchema } = await import("./lib/db/ensure-schema");
    try {
      await ensureSchema();
    } catch (e) {
      console.warn("[ensureSchema] 跳过（可能未配置数据库或网络不可达）:", (e as Error).message);
    }
  }
}
