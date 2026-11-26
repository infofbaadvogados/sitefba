import { checkBotId } from "botid/server";

export interface BotCheckOutcome {
  isBot: boolean;
  isHuman: boolean;
  isVerifiedBot: boolean;
  skipped?: boolean;
}

export async function verifyVercelBotId(): Promise<BotCheckOutcome> {
  const runningOnVercel = Boolean(
    process.env.VERCEL === "1" || process.env.VERCEL_OIDC_TOKEN,
  );

  if (!runningOnVercel && process.env.NODE_ENV === "production") {
    return {
      isBot: false,
      isHuman: true,
      isVerifiedBot: false,
      skipped: true,
    };
  }

  try {
    const verdict = await checkBotId();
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
