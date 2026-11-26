import { NextResponse } from "next/server";
import { verifyVercelBotId } from "@/lib/security/botid";
import { buildRateLimitHeaders } from "@/lib/security/memory-rate-limit";
import { checkPersistentRateLimit } from "@/lib/security/rate-limit";
import { getClientIpFromHeaders } from "@/lib/security/request-ip";
import { verifyTurnstileToken } from "@/lib/security/turnstile";

interface ContactRequestBody {
  name?: string;
  email?: string;
  phone?: string;
  topic?: string;
  message?: string;
  turnstileToken?: string;
}

export async function POST(request: Request) {
  const ip = getClientIpFromHeaders(request.headers);

  // 1. Proteção contra bots (Vercel BotID)
  const botVerdict = await verifyVercelBotId();
  if (botVerdict.isBot) {
    return NextResponse.json(
      { error: "Acesso bloqueado pela verificação de segurança." },
      { status: 403 },
    );
  }

  // 2. Rate limit persistente no Turso (8 envios a cada 15 min por IP)
  const rateLimit = await checkPersistentRateLimit({
    key: `contact:${ip}`,
    limit: 8,
    windowSeconds: 900,
  });
  const rateHeaders = buildRateLimitHeaders(rateLimit);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error:
          "Limite de solicitações atingido. Aguarde alguns minutos antes de enviar novamente.",
      },
      { status: 429, headers: rateHeaders },
    );
  }

  let body: ContactRequestBody;
  try {
    body = (await request.json()) as ContactRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Formato de requisição inválido." },
      { status: 400, headers: rateHeaders },
    );
  }

  // 3. Verificação Cloudflare Turnstile
  const turnstile = await verifyTurnstileToken(
    body.turnstileToken,
    ip,
    "contact",
  );
  if (!turnstile.ok) {
    return NextResponse.json(
      { error: turnstile.error ?? "Falha na verificação anti-bot." },
      { status: 400, headers: rateHeaders },
    );
  }

  // 4. Validação básica dos campos
  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2 || !email.includes("@") || phone.length < 8 || message.length < 5) {
    return NextResponse.json(
      { error: "Preencha corretamente nome, e-mail, telefone e mensagem." },
      { status: 400, headers: rateHeaders },
    );
  }

  return NextResponse.json({ ok: true }, { status: 200, headers: rateHeaders });
}
