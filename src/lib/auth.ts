import bcrypt from "bcryptjs";
import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "fba_admin_session";
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7; // 7 dias

export interface AdminSession {
  email: string;
}

function getSecretKey(): Uint8Array | null {
  const secret = process.env.AUTH_SECRET?.trim();
  if (!secret || secret.length < 16) {
    return null;
  }
  return new TextEncoder().encode(secret);
}

const BCRYPT_HASH_PATTERN = /^\$2[aby]\$\d{2}\$.{53}$/;

function resolveAdminPasswordHash(): string | null {
  const raw = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (!raw) {
    return null;
  }

  let resolved = raw;
  if (raw.startsWith("base64:")) {
    try {
      resolved = Buffer.from(raw.slice("base64:".length), "base64")
        .toString("utf8")
        .trim();
    } catch {
      console.error("[auth] ADMIN_PASSWORD_HASH em formato base64 inválido.");
      return null;
    }
  }

  if (!BCRYPT_HASH_PATTERN.test(resolved)) {
    console.error(
      `[auth] ADMIN_PASSWORD_HASH parece truncado ou inválido (tamanho=${resolved.length}). ` +
        "No arquivo .env.local, escape os cifrões como \\$2b\\$12\\$... ou use o formato base64: gerado por npm run admin:hash.",
    );
  }

  return resolved;
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_EMAIL?.trim() &&
      resolveAdminPasswordHash() &&
      getSecretKey(),
  );
}

export async function verifyAdminCredentials(
  email: string,
  password: string,
): Promise<boolean> {
  const configuredEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const configuredHash = resolveAdminPasswordHash();

  if (!configuredEmail || !configuredHash) {
    return false;
  }

  if (email.trim().toLowerCase() !== configuredEmail) {
    return false;
  }

  try {
    return await bcrypt.compare(password, configuredHash);
  } catch {
    return false;
  }
}

export async function createSessionToken(email: string): Promise<string> {
  const secretKey = getSecretKey();
  if (!secretKey) {
    throw new Error("AUTH_SECRET não configurada ou muito curta (mínimo 16 caracteres).");
  }

  return new SignJWT({ email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(secretKey);
}

export async function verifySessionToken(
  token: string,
): Promise<AdminSession | null> {
  const secretKey = getSecretKey();
  if (!secretKey) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, secretKey, {
      algorithms: ["HS256"],
    });

    if (typeof payload.email !== "string" || !payload.email) {
      return null;
    }

    return { email: payload.email };
  } catch {
    return null;
  }
}

export async function setAdminSessionCookie(email: string): Promise<void> {
  const token = await createSessionToken(email);
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) {
    return null;
  }
  return verifySessionToken(token);
}
