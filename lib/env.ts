/**
 * 环境变量集中读取。
 * 全部可选 —— 未配置时项目以「mock 数据 + 只读」模式零配置运行。
 */
export const env = {
  /** Neon/Postgres 连接串（需带 sslmode=require）。未配置则前台走 mock 数据、后台只读。 */
  DATABASE_URL: process.env.DATABASE_URL ?? "",

  /** 后台管理员凭据。未配置时用下方默认值，仅供本地试用，上线务必覆盖。 */
  ADMIN_EMAIL: process.env.ADMIN_EMAIL ?? "admin@goldencalf.com",
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD ?? "goldencalf",

  /** 签发会话 JWT 的密钥。未配置时用占位密钥（仅本地）。 */
  JWT_SECRET: process.env.JWT_SECRET ?? "goldencalf-dev-secret-change-me",

  /** 站点信息，用于 SEO 与分享。 */
  SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

/** 是否已接数据库（决定走真实数据还是 mock）。 */
export const hasDatabase = Boolean(env.DATABASE_URL);
