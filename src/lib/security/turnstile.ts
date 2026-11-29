export interface TurnstileVerificationResult {
  ok: boolean;
  skipped?: boolean;
  error?: string;
}

const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

const PRODUCTION_HOSTNAMES = new Set([
  "fbaadvogados.com.br",
  "www.fbaadvogados.com.br",
  "sitefba.vercel.app",
  "sitefba-fba18.vercel.app",
  "sitefba-git-main-fba18.vercel.app",
]);

const VERCEL_PREVIEW_HOST_PATTERN = /^sitefba-[a-z0-9-]+-fba18\.vercel\.app$/;

function isAllowedTurnstileHostname(hostname: string | undefined): boolean {
  if (!hostname) return false;
  const normalized = hostname.trim().toLowerCase();

  const isLocalRuntime =
    process.env.NODE_ENV !== "production" || process.env.VERCEL !== "1";

  if (isLocalRuntime) {
    if (normalized === "localhost" || normalized === "127.0.0.1") {
      return true;
    }
  }

  const configuredHostnames = (process.env.TURNSTILE_HOSTNAMES ?? "")
    .split(",")
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);
  if (configuredHostnames.includes(normalized)) {
    return true;
  }

  if (
    PRODUCTION_HOSTNAMES.has(normalized) ||
    normalized.endsWith(".fbaadvogados.com.br")
  ) {
    return true;
  }

  return VERCEL_PREVIEW_HOST_PATTERN.test(normalized);
}

export function isTurnstileServerConfigured(): boolean {
  return Boolean(
    process.env.TURNSTILE_SECRET_KEY?.trim() &&
      process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim(),
  );
}

export async function verifyTurnstileToken(
  token: string | null | undefined,
  remoteIp?: string,
  expectedAction?: string,
): Promise<TurnstileVerificationResult> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY?.trim();

  if (!secretKey) {
    return { ok: true, skipped: true };
  }

  const trimmedToken = token?.trim();
  if (!trimmedToken || trimmedToken.length > 2048) {
    return {
      ok: false,
      error: "Complete a verificação de segurança (Cloudflare Turnstile).",
    };
  }

  try {
    const body = new URLSearchParams();
    body.set("secret", secretKey);
    body.set("response", trimmedToken);
    if (remoteIp && remoteIp !== "unknown") {
      body.set("remoteip", remoteIp);
    }

    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      signal: AbortSignal.timeout(10_000),
      body: body.toString(),
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        ok: false,
        error: "Não foi possível validar a verificação anti-bot. Tente novamente.",
      };
    }

    const data = (await response.json()) as {
      success?: boolean;
      action?: string;
      hostname?: string;
      "error-codes"?: string[];
    };

    if (!data.success) {
      return {
        ok: false,
        error: "Verificação anti-bot expirada ou inválida. Tente novamente.",
      };
    }

    if (expectedAction && data.action && data.action !== expectedAction) {
      return {
        ok: false,
        error: "Verificação anti-bot inválida para esta ação.",
      };
    }

    if (!isAllowedTurnstileHostname(data.hostname)) {
      return {
        ok: false,
        error: "Domínio não autorizado na verificação anti-bot.",
      };
    }

    return { ok: true };
  } catch (error) {
    console.error("[turnstile] Erro ao verificar token:", error);
    return {
      ok: false,
      error: "Falha de comunicação com o serviço anti-bot. Tente novamente.",
    };
  }
}
