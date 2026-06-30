import { neon } from "@neondatabase/serverless";
import { env, hasDatabase } from "@/lib/env";

/**
 * ⚠️ 运行时兜底，不是 schema 权威来源（权威在 schema.ts）。
 * 让项目克隆下来不跑迁移也能直接启动。新增列时同步补 ALTER ... IF NOT EXISTS。
 */
const STATEMENTS: string[] = [
  `DO $$ BEGIN
     CREATE TYPE category_kind AS ENUM ('tool','post');
   EXCEPTION WHEN duplicate_object THEN NULL; END $$`,
  `DO $$ BEGIN
     CREATE TYPE ad_placement AS ENUM ('header','sidebar','in_feed','post_top','post_bottom','footer');
   EXCEPTION WHEN duplicate_object THEN NULL; END $$`,

  `CREATE TABLE IF NOT EXISTS categories (
     id SERIAL PRIMARY KEY,
     name VARCHAR(64) NOT NULL,
     slug VARCHAR(96) NOT NULL UNIQUE,
     kind category_kind NOT NULL DEFAULT 'tool',
     icon VARCHAR(64),
     sort INTEGER NOT NULL DEFAULT 0,
     created_at TIMESTAMPTZ NOT NULL DEFAULT now()
   )`,

  `CREATE TABLE IF NOT EXISTS tools (
     id SERIAL PRIMARY KEY,
     name VARCHAR(128) NOT NULL,
     slug VARCHAR(160) NOT NULL UNIQUE,
     description TEXT NOT NULL DEFAULT '',
     url TEXT NOT NULL,
     icon TEXT,
     category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
     tags JSONB NOT NULL DEFAULT '[]'::jsonb,
     featured BOOLEAN NOT NULL DEFAULT false,
     clicks INTEGER NOT NULL DEFAULT 0,
     sort INTEGER NOT NULL DEFAULT 0,
     created_at TIMESTAMPTZ NOT NULL DEFAULT now()
   )`,

  `CREATE TABLE IF NOT EXISTS posts (
     id SERIAL PRIMARY KEY,
     title VARCHAR(200) NOT NULL,
     slug VARCHAR(220) NOT NULL UNIQUE,
     excerpt TEXT NOT NULL DEFAULT '',
     content TEXT NOT NULL DEFAULT '',
     cover_image TEXT,
     category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
     tags JSONB NOT NULL DEFAULT '[]'::jsonb,
     featured BOOLEAN NOT NULL DEFAULT false,
     views INTEGER NOT NULL DEFAULT 0,
     published BOOLEAN NOT NULL DEFAULT true,
     created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
     updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
   )`,

  `CREATE TABLE IF NOT EXISTS ad_slots (
     id SERIAL PRIMARY KEY,
     placement ad_placement NOT NULL,
     title VARCHAR(128) NOT NULL DEFAULT '',
     image_url TEXT,
     link_url TEXT,
     html TEXT,
     enabled BOOLEAN NOT NULL DEFAULT true,
     sort INTEGER NOT NULL DEFAULT 0,
     created_at TIMESTAMPTZ NOT NULL DEFAULT now()
   )`,
];

let ensured = false;
export async function ensureSchema() {
  if (!hasDatabase || ensured) return;
  const sql = neon(env.DATABASE_URL);
  for (const stmt of STATEMENTS) await sql.query(stmt);
  ensured = true;
}
