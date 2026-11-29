const STATIC_ALLOWED_ORIGINS = [
  "https://www.fbaadvogados.com.br",
  "https://fbaadvogados.com.br",
  "https://sitefba.vercel.app",
  "https://sitefba-fba18.vercel.app",
  "https://sitefba-git-main-fba18.vercel.app",
];

const VERCEL_PREVIEW_PATTERN = /^https:\/\/sitefba-[a-z0-9-]+-fba18\.vercel\.app$/;

function normalizeOrigin(url: string): string | null {
  try {
    return new URL(url).origin.toLowerCase();
  } catch {
    return null;
  }
}

export function getAllowedOrigins(): Set<string> {
  const origins = new Set<string>(STATIC_ALLOWED_ORIGINS);

  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredSiteUrl) {
    const normalized = normalizeOrigin(configuredSiteUrl);
    if (normalized) origins.add(normalized);
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    const normalized = normalizeOrigin(
      vercelUrl.startsWith("http") ? vercelUrl : `https://${vercelUrl}`,
    );
    if (normalized) origins.add(normalized);
  }

  if (process.env.NODE_ENV !== "production" || process.env.VERCEL !== "1") {
    origins.add("http://localhost:3000");
    origins.add("http://127.0.0.1:3000");
  }

  return origins;
}

export function isOriginAllowed(
  origin: string | null,
  requestHost?: string | null,
): boolean {
  if (!origin) return true;

  const normalized = normalizeOrigin(origin);
  if (!normalized) return false;

  if (requestHost) {
    try {
      const originHost = new URL(normalized).host.toLowerCase();
      if (originHost === requestHost.toLowerCase()) {
        return true;
      }
    } catch {
      return false;
    }
  }

  if (getAllowedOrigins().has(normalized)) {
    return true;
  }

  return VERCEL_PREVIEW_PATTERN.test(normalized);
}

export function buildCorsHeaders(
  origin: string | null,
  requestHost?: string | null,
): Record<string, string> {
  const headers: Record<string, string> = {
    Vary: "Origin",
  };

  if (origin && isOriginAllowed(origin, requestHost)) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Access-Control-Allow-Methods"] =
      "GET, POST, PUT, PATCH, DELETE, OPTIONS";
    headers["Access-Control-Allow-Headers"] =
      "Content-Type, Authorization, X-Requested-With";
    headers["Access-Control-Allow-Credentials"] = "true";
    headers["Access-Control-Max-Age"] = "86400";
  }

  return headers;
}
