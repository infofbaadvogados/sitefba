import { getLibSqlClient, isDatabaseConfigured } from "@/lib/db";
import {
  checkMemoryRateLimit,
  type RateLimitResult,
} from "./memory-rate-limit";

let _rateLimitTableReady: Promise<void> | null = null;

async function ensureRateLimitTable(): Promise<void> {
  if (!isDatabaseConfigured()) return;

  if (!_rateLimitTableReady) {
    _rateLimitTableReady = (async () => {
      const client = getLibSqlClient();
      await client.execute(`
        CREATE TABLE IF NOT EXISTS rate_limits (
          key TEXT PRIMARY KEY,
          count INTEGER NOT NULL,
          reset_at INTEGER NOT NULL
        )
      `);
    })().catch((error) => {
      _rateLimitTableReady = null;
      throw error;
    });
  }

  await _rateLimitTableReady;
}

export async function checkPersistentRateLimit(options: {
  key: string;
  limit: number;
  windowSeconds: number;
}): Promise<RateLimitResult> {
  const { key, limit, windowSeconds } = options;

  if (!isDatabaseConfigured()) {
    return checkMemoryRateLimit(key, limit, windowSeconds);
  }

  try {
    await ensureRateLimitTable();
    const client = getLibSqlClient();
    const nowSec = Math.floor(Date.now() / 1000);
    const nextReset = nowSec + windowSeconds;

    const result = await client.execute({
      sql: `
        INSERT INTO rate_limits (key, count, reset_at)
        VALUES (?, 1, ?)
        ON CONFLICT(key) DO UPDATE SET
          count = CASE WHEN reset_at <= ? THEN 1 ELSE count + 1 END,
          reset_at = CASE WHEN reset_at <= ? THEN ? ELSE reset_at END
        RETURNING count, reset_at
      `,
      args: [key, nextReset, nowSec, nowSec, nextReset],
    });

    const row = result.rows[0];
    const count = Number(row?.count ?? 1);
    const resetAt = Number(row?.reset_at ?? nextReset);
    const allowed = count <= limit;
    const retryAfterSeconds = allowed ? 0 : Math.max(1, resetAt - nowSec);

    return {
      allowed,
      limit,
      remaining: Math.max(0, limit - count),
      resetAt,
      retryAfterSeconds,
    };
  } catch (error) {
    console.error(
      "[rate-limit] Falha ao consultar Turso, usando fallback em memória:",
      error,
    );
    return checkMemoryRateLimit(key, limit, windowSeconds);
  }
}

export async function clearPersistentRateLimit(key: string): Promise<void> {
  if (!isDatabaseConfigured()) return;
  try {
    await ensureRateLimitTable();
    const client = getLibSqlClient();
    await client.execute({
      sql: "DELETE FROM rate_limits WHERE key = ?",
      args: [key],
    });
  } catch {
    // Falha não crítica ao limpar contador
  }
}
