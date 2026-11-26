export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number; // Unix timestamp in seconds
  retryAfterSeconds: number;
}

interface BucketEntry {
  count: number;
  resetAtMs: number;
}

const buckets = new Map<string, BucketEntry>();
let lastPruneMs = 0;

function pruneExpired(nowMs: number) {
  if (nowMs - lastPruneMs < 60_000 && buckets.size < 2000) return;
  lastPruneMs = nowMs;
  for (const [key, entry] of buckets.entries()) {
    if (entry.resetAtMs <= nowMs) {
      buckets.delete(key);
    }
  }
}

export function checkMemoryRateLimit(
  key: string,
  limit: number,
  windowSeconds: number,
): RateLimitResult {
  const nowMs = Date.now();
  pruneExpired(nowMs);

  const windowMs = windowSeconds * 1000;
  const existing = buckets.get(key);

  if (!existing || existing.resetAtMs <= nowMs) {
    const resetAtMs = nowMs + windowMs;
    buckets.set(key, { count: 1, resetAtMs });
    return {
      allowed: true,
      limit,
      remaining: Math.max(0, limit - 1),
      resetAt: Math.ceil(resetAtMs / 1000),
      retryAfterSeconds: 0,
    };
  }

  existing.count += 1;
  const allowed = existing.count <= limit;
  const retryAfterSeconds = allowed
    ? 0
    : Math.max(1, Math.ceil((existing.resetAtMs - nowMs) / 1000));

  return {
    allowed,
    limit,
    remaining: Math.max(0, limit - existing.count),
    resetAt: Math.ceil(existing.resetAtMs / 1000),
    retryAfterSeconds,
  };
}

export function buildRateLimitHeaders(
  result: RateLimitResult,
): Record<string, string> {
  const headers: Record<string, string> = {
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(result.remaining),
    "X-RateLimit-Reset": String(result.resetAt),
  };

  if (!result.allowed) {
    headers["Retry-After"] = String(result.retryAfterSeconds);
  }

  return headers;
}
