"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  clearAdminSessionCookie,
  getAdminSession,
  isAdminAuthConfigured,
  setAdminSessionCookie,
  verifyAdminCredentials,
} from "@/lib/auth";
import {
  createInsightRecord,
  deleteInsightRecord,
  seedInsightsIntoDb,
  toggleInsightStatusRecord,
  updateInsightRecord,
  type InsightInput,
} from "@/lib/content/insights";
import {
  estimateReadTime,
  formatDefaultPublishedAt,
  slugifyInsight,
} from "@/lib/content/insights-utils";
import { isDatabaseConfigured } from "@/lib/db";
import { verifyVercelBotId } from "@/lib/security/botid";
import {
  checkPersistentRateLimit,
  clearPersistentRateLimit,
} from "@/lib/security/rate-limit";
import { getClientIpFromHeaders } from "@/lib/security/request-ip";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import type { InsightSection, InsightStatus } from "@/types/content";

export interface LoginActionState {
  error?: string;
  attemptId?: number;
}

export interface SaveInsightPayload {
  id?: number;
  previousSlug?: string;
  title: string;
  slug: string;
  category: string;
  practiceSlug: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  author: string;
  status: InsightStatus;
  sections: InsightSection[];
  keyTakeaways: string[];
}

export interface ActionResult {
  ok: boolean;
  error?: string;
  id?: number;
  slug?: string;
  message?: string;
}

function revalidateSiteInsightPaths(params: {
  slug?: string;
  previousSlug?: string;
  practiceSlug?: string;
}) {
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/insights");
  revalidatePath("/sitemap.xml");
  revalidatePath("/painel-admin/insights");

  if (params.slug) {
    revalidatePath(`/insights/${params.slug}`);
  }
  if (params.previousSlug && params.previousSlug !== params.slug) {
    revalidatePath(`/insights/${params.previousSlug}`);
  }
  if (params.practiceSlug) {
    revalidatePath(`/atuacao/${params.practiceSlug}`);
  }
}

export async function loginAction(
  _prevState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  if (!isAdminAuthConfigured()) {
    return {
      error: "Serviço de autenticação indisponível no momento.",
      attemptId: Date.now(),
    };
  }

  try {
    const headerList = await headers();
    const ip = getClientIpFromHeaders(headerList);

    // 1. Verificação Vercel BotID (com timeout seguro de 3s)
    const botVerdict = await verifyVercelBotId();
    if (botVerdict.isBot) {
      return {
        error: "Acesso bloqueado pela proteção anti-bot.",
        attemptId: Date.now(),
      };
    }

    // 2. Rate Limit persistente no Turso (máx. 5 tentativas a cada 15 minutos por IP)
    const loginRateKey = `login:${ip}`;
    const rateLimit = await checkPersistentRateLimit({
      key: loginRateKey,
      limit: 5,
      windowSeconds: 900,
    });

    if (!rateLimit.allowed) {
      const minutes = Math.max(1, Math.ceil(rateLimit.retryAfterSeconds / 60));
      return {
        error: `Muitas tentativas de login. Aguarde cerca de ${minutes} minuto(s) antes de tentar novamente.`,
        attemptId: Date.now(),
      };
    }

    // 3. Verificação Cloudflare Turnstile (obrigatória quando TURNSTILE_SECRET_KEY estiver configurada)
    const turnstileToken = String(
      formData.get("cf-turnstile-response") ?? "",
    ).trim();
    const turnstile = await verifyTurnstileToken(turnstileToken, ip, "login");
    if (!turnstile.ok) {
      return {
        error: turnstile.error ?? "Complete a verificação anti-bot.",
        attemptId: Date.now(),
      };
    }

    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const nextPath = String(formData.get("next") ?? "/painel-admin/insights");

    if (!email || !password) {
      return {
        error: "Informe e-mail e senha para acessar o painel.",
        attemptId: Date.now(),
      };
    }

    const valid = await verifyAdminCredentials(email, password);
    if (!valid) {
      return { error: "E-mail ou senha inválidos.", attemptId: Date.now() };
    }

    await clearPersistentRateLimit(loginRateKey);
    await setAdminSessionCookie(email.toLowerCase());

    const safeRedirect =
      nextPath.startsWith("/painel-admin") &&
      nextPath !== "/painel-admin/login"
        ? nextPath
        : "/painel-admin/insights";
    redirect(safeRedirect);
  } catch (error) {
    // Re-throw Next.js redirect errors so navigation completes normally
    if (
      error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof (error as { digest?: unknown }).digest === "string" &&
      (error as { digest: string }).digest.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }
    console.error("[painel-admin] Erro inesperado no login:", error);
    return {
      error: "Erro inesperado ao verificar credenciais. Tente novamente.",
      attemptId: Date.now(),
    };
  }
}

export async function logoutAction(): Promise<void> {
  await clearAdminSessionCookie();
  redirect("/painel-admin/login");
}

function normalizeAndValidateInput(
  payload: SaveInsightPayload,
): { data?: InsightInput; error?: string } {
  const title = payload.title.trim();
  const excerpt = payload.excerpt.trim();
  const category = payload.category.trim();
  const practiceSlug = payload.practiceSlug.trim();
  const author = payload.author.trim();
  const slug = slugifyInsight(payload.slug.trim() || title);
  const status: InsightStatus =
    payload.status === "draft" ? "draft" : "published";

  const sections: InsightSection[] = (payload.sections ?? [])
    .map((section) => ({
      heading: section.heading.trim(),
      paragraphs: (section.paragraphs ?? [])
        .map((p) => p.trim())
        .filter(Boolean),
    }))
    .filter((section) => section.heading.length > 0 && section.paragraphs.length > 0);

  const keyTakeaways = (payload.keyTakeaways ?? [])
    .map((item) => item.trim())
    .filter(Boolean);

  if (!title) return { error: "Informe o título do artigo." };
  if (!slug) return { error: "Não foi possível gerar um slug válido." };
  if (!category) return { error: "Informe a categoria do artigo." };
  if (!practiceSlug) return { error: "Selecione a área de atuação relacionada." };
  if (!excerpt) return { error: "Informe o resumo (excerpt) do artigo." };
  if (!author) return { error: "Informe o nome do autor." };
  if (sections.length === 0) {
    return {
      error: "Adicione pelo menos uma seção com subtítulo e parágrafo.",
    };
  }

  const publishedAt =
    payload.publishedAt.trim() || formatDefaultPublishedAt();
  const readTime =
    payload.readTime.trim() || estimateReadTime(sections, excerpt);

  return {
    data: {
      slug,
      category,
      practiceSlug,
      title,
      excerpt,
      publishedAt,
      readTime,
      author,
      status,
      sections,
      keyTakeaways,
    },
  };
}

export async function saveInsightAction(
  payload: SaveInsightPayload,
): Promise<ActionResult> {
  const botVerdict = await verifyVercelBotId();
  if (botVerdict.isBot) {
    return { ok: false, error: "Ação bloqueada pela proteção anti-bot." };
  }

  const session = await getAdminSession();
  if (!session) {
    return { ok: false, error: "Sessão expirada. Faça login novamente." };
  }

  if (!isDatabaseConfigured()) {
    return {
      ok: false,
      error: "Banco de dados indisponível no momento.",
    };
  }

  const validated = normalizeAndValidateInput(payload);
  if (!validated.data) {
    return { ok: false, error: validated.error };
  }

  try {
    if (payload.id) {
      const updated = await updateInsightRecord(payload.id, validated.data);
      if (!updated) {
        return { ok: false, error: "Artigo não encontrado para atualização." };
      }
      revalidateSiteInsightPaths({
        slug: updated.slug,
        previousSlug: payload.previousSlug,
        practiceSlug: updated.practiceSlug,
      });
      return {
        ok: true,
        id: updated.id,
        slug: updated.slug,
        message: "Artigo atualizado com sucesso.",
      };
    }

    const created = await createInsightRecord(validated.data);
    revalidateSiteInsightPaths({
      slug: created.slug,
      practiceSlug: created.practiceSlug,
    });
    return {
      ok: true,
      id: created.id,
      slug: created.slug,
      message: "Artigo criado com sucesso.",
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("[painel-admin] Erro ao salvar insight:", message);
    if (message.toLowerCase().includes("unique")) {
      return {
        ok: false,
        error:
          "Já existe outro artigo usando este mesmo slug. Altere o campo de URL (slug) e tente novamente.",
      };
    }
    return {
      ok: false,
      error: "Não foi possível salvar o artigo. Tente novamente em instantes.",
    };
  }
}

export async function deleteInsightAction(id: number): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session) {
    return { ok: false, error: "Sessão expirada. Faça login novamente." };
  }

  try {
    const deletedSlug = await deleteInsightRecord(id);
    if (!deletedSlug) {
      return { ok: false, error: "Artigo não encontrado." };
    }
    revalidateSiteInsightPaths({ slug: deletedSlug });
    return { ok: true, message: "Artigo removido." };
  } catch (error) {
    console.error("[painel-admin] Erro ao remover insight:", error);
    return {
      ok: false,
      error: "Erro ao remover o artigo. Tente novamente.",
    };
  }
}

export async function toggleInsightStatusAction(
  id: number,
): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session) {
    return { ok: false, error: "Sessão expirada. Faça login novamente." };
  }

  try {
    const updated = await toggleInsightStatusRecord(id);
    if (!updated) {
      return { ok: false, error: "Artigo não encontrado." };
    }
    revalidateSiteInsightPaths({
      slug: updated.slug,
      practiceSlug: updated.practiceSlug,
    });
    return {
      ok: true,
      message:
        updated.status === "published"
          ? "Artigo publicado no site."
          : "Artigo movido para rascunho.",
    };
  } catch (error) {
    console.error("[painel-admin] Erro ao alterar status do insight:", error);
    return {
      ok: false,
      error: "Erro ao alterar o status do artigo. Tente novamente.",
    };
  }
}

export async function importSeedInsightsAction(): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session) {
    return { ok: false, error: "Sessão expirada. Faça login novamente." };
  }

  if (!isDatabaseConfigured()) {
    return {
      ok: false,
      error: "Banco de dados indisponível no momento.",
    };
  }

  try {
    const result = await seedInsightsIntoDb();
    revalidateSiteInsightPaths({});
    return {
      ok: true,
      message: `${result.inserted} artigo(s) importado(s) para o banco (${result.skipped} já existente(s)).`,
    };
  } catch (error) {
    console.error("[painel-admin] Erro ao importar seed:", error);
    return {
      ok: false,
      error: "Erro ao importar os artigos iniciais. Tente novamente.",
    };
  }
}
