import { checkBotId } from "botid/server";

export interface BotCheckOutcome {
  isBot: boolean;
  isHuman: boolean;
  isVerifiedBot: boolean;
  skipped?: boolean;
}

const BOTID_TIMEOUT_MS = 3000;

export async function verifyVercelBotId(): Promise<BotCheckOutcome> {
  const botIdEnabled = process.env.NEXT_PUBLIC_VERCEL_BOTID_ENABLED === "true";
  const runningOnVercel = Boolean(
    process.env.VERCEL === "1" || process.env.VERCEL_OIDC_TOKEN,
  );

  if (!botIdEnabled || !runningOnVercel) {
    return {
      isBot: false,
      isHuman: true,
      isVerifiedBot: false,
      skipped: true,
    };
  }

  try {
    const verdict = await Promise.race([
      checkBotId(),
      new Promise<null>((resolve) =>
        setTimeout(() => resolve(null), BOTID_TIMEOUT_MS),
      ),
    ]);

    if (!verdict) {
      return {
        isBot: false,
        isHuman: true,
        isVerifiedBot: false,
        skipped: true,
      };
    }

    return {
      isBot: Boolean(verdict.isBot),
      isHuman: Boolean(verdict.isHuman),
      isVerifiedBot: Boolean(verdict.isVerifiedBot),
    };
  } catch (error) {
    console.warn(
      "[botid] Verificação indisponível fora do runtime da Vercel:",
      error instanceof Error ? error.message : error,
    );
    return {
      isBot: false,
      isHuman: true,
      isVerifiedBot: false,
      skipped: true,
    };
  }
}
