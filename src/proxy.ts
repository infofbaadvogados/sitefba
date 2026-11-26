import { jwtVerify } from "jose";
import { NextResponse, type NextRequest } from "next/server";
import { buildCorsHeaders, isOriginAllowed } from "@/lib/security/cors";
import {
  buildRateLimitHeaders,
  checkMemoryRateLimit,
} from "@/lib/security/memory-rate-limit";
import { getClientIpFromHeaders } from "@/lib/security/request-ip";

const ADMIN_COOKIE_NAME = "fba_admin_session";
const ADMIN_BASE_PATH = "/painel-admin";
const ADMIN_LOGIN_PATH = "/painel-admin/login";

async function hasValidAdminCookie(request: NextRequest): Promise<boolean> {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const secret = process.env.AUTH_SECRET?.trim();

  if (!token || !secret || secret.length < 16) {
    return false;
  }

  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(secret),
      { algorithms: ["HS256"] },
    );
    return typeof payload.email === "string" && payload.email.length > 0;
  } catch {
    return false;
  }
}

function applyHeaders(
  response: NextResponse,
  headers: Record<string, string>,
): NextResponse {
  for (const [key, value] of Object.entries(headers)) {
    response.headers.set(key, value);
  }
  return response;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const origin = request.headers.get("origin");
  const requestHost = request.headers.get("host");
  const ip = getClientIpFromHeaders(request.headers);

  // 1. CORS + Rate Limit para rotas /api/*
  if (pathname.startsWith("/api")) {
    const corsHeaders = buildCorsHeaders(origin, requestHost);

    if (request.method === "OPTIONS") {
      if (origin && !isOriginAllowed(origin, requestHost)) {
        return new NextResponse(null, { status: 403 });
      }
      return new NextResponse(null, { status: 204, headers: corsHeaders });
    }

    if (origin && !isOriginAllowed(origin, requestHost)) {
      return NextResponse.json(
        { error: "Origem não autorizada pela política de CORS." },
        { status: 403, headers: { Vary: "Origin" } },
      );
    }

    const rateResult = checkMemoryRateLimit(`proxy:api:${ip}`, 30, 60);
    const rateHeaders = buildRateLimitHeaders(rateResult);

    if (!rateResult.allowed) {
      return NextResponse.json(
        {
          error:
            "Muitas requisições em sequência. Aguarde alguns segundos antes de tentar novamente.",
        },
        { status: 429, headers: { ...corsHeaders, ...rateHeaders } },
      );
    }

    const response = NextResponse.next();
    return applyHeaders(response, { ...corsHeaders, ...rateHeaders });
  }

  // 2. Proteção do painel administrativo (sem expor a rota no robots.txt ou no manifest cliente)
  if (pathname.startsWith(ADMIN_BASE_PATH)) {
    const adminSecurityHeaders: Record<string, string> = {
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "Cache-Control": "no-store, max-age=0",
    };

    if (
      request.method !== "GET" &&
      request.method !== "HEAD" &&
      origin &&
      !isOriginAllowed(origin, requestHost)
    ) {
      return NextResponse.json(
        { error: "Origem não autorizada pela política de CORS." },
        { status: 403, headers: { Vary: "Origin", ...adminSecurityHeaders } },
      );
    }

    const isLoginPath = pathname === ADMIN_LOGIN_PATH;
    const rateResult = checkMemoryRateLimit(
      `proxy:admin:${isLoginPath ? "login" : "panel"}:${ip}`,
      isLoginPath ? 15 : 60,
      60,
    );
    const rateHeaders = {
      ...adminSecurityHeaders,
      ...buildRateLimitHeaders(rateResult),
    };

    if (!rateResult.allowed) {
      return new NextResponse(
        "Muitas requisições. Aguarde alguns instantes e tente novamente.",
        {
          status: 429,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            ...rateHeaders,
          },
        },
      );
    }

    const authenticated = await hasValidAdminCookie(request);

    if (isLoginPath) {
      if (authenticated) {
        return applyHeaders(
          NextResponse.redirect(
            new URL(`${ADMIN_BASE_PATH}/insights`, request.url),
          ),
          rateHeaders,
        );
      }
      return applyHeaders(NextResponse.next(), rateHeaders);
    }

    if (!authenticated) {
      const loginUrl = new URL(ADMIN_LOGIN_PATH, request.url);
      loginUrl.searchParams.set("next", pathname);
      return applyHeaders(NextResponse.redirect(loginUrl), rateHeaders);
    }

    return applyHeaders(NextResponse.next(), rateHeaders);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|images/|icon.png|opengraph-image|robots.txt|sitemap.xml|llms.txt|llms-full.txt).*)",
  ],
};
