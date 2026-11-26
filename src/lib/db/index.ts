import { createClient, type Client } from "@libsql/client";
import { drizzle, type LibSQLDatabase } from "drizzle-orm/libsql";
import * as schema from "./schema";

export type AppDatabase = LibSQLDatabase<typeof schema>;

let _client: Client | null = null;
let _db: AppDatabase | null = null;
let _schemaReadyPromise: Promise<void> | null = null;

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.TURSO_DATABASE_URL?.trim());
}

export function getLibSqlClient(): Client {
  const url = process.env.TURSO_DATABASE_URL?.trim();
  if (!url) {
    throw new Error(
      "TURSO_DATABASE_URL não configurada. Defina a variável no .env.local ou na Vercel.",
    );
  }

  if (!_client) {
    const authToken = process.env.TURSO_AUTH_TOKEN?.trim();
    _client = createClient({
      url,
      authToken: authToken || undefined,
    });
  }

  return _client;
}

export function getDb(): AppDatabase {
  if (!_db) {
    const client = getLibSqlClient();
    _db = drizzle(client, { schema });
  }
  return _db;
}

export async function ensureInsightsTable(): Promise<void> {
  if (!isDatabaseConfigured()) return;

  if (!_schemaReadyPromise) {
    _schemaReadyPromise = (async () => {
      const client = getLibSqlClient();
      await client.execute(`
        CREATE TABLE IF NOT EXISTS insights (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          slug TEXT NOT NULL UNIQUE,
          category TEXT NOT NULL,
          practice_slug TEXT NOT NULL,
          title TEXT NOT NULL,
          excerpt TEXT NOT NULL,
          published_at TEXT NOT NULL,
          read_time TEXT NOT NULL,
          author TEXT NOT NULL,
          status TEXT NOT NULL DEFAULT 'published',
          sections TEXT NOT NULL,
          key_takeaways TEXT NOT NULL,
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `);
    })().catch((error) => {
      _schemaReadyPromise = null;
      throw error;
    });
  }

  await _schemaReadyPromise;
}
