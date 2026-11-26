import { redirect } from "next/navigation";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminInsightsList } from "@/components/admin/AdminInsightsList";
import { getAdminSession } from "@/lib/auth";
import { getAllInsightsForAdmin } from "@/lib/content/insights";
import { isDatabaseConfigured } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminInsightsPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/painel-admin/login");
  }

  const dbConfigured = isDatabaseConfigured();
  const articles = dbConfigured ? await getAllInsightsForAdmin() : [];

  const publishedCount = articles.filter(
    (item) => item.status !== "draft",
  ).length;
  const draftCount = articles.filter((item) => item.status === "draft").length;

  return (
    <div className="min-h-screen bg-fba-bg">
      <AdminHeader userEmail={session.email} />

      <main className="container-fba py-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-fba-bronze">Gestão de Conteúdo</p>
            <h1 className="font-display mt-2 text-3xl font-bold text-fba-text">
              Insights & Publicações
            </h1>
            <p className="mt-1 text-sm text-fba-text-muted">
              Crie, edite e publique artigos diretamente no portal sem precisar
              de novo deploy.
            </p>
          </div>
        </div>

        {/* Resumo Rápido */}
        <div className="mt-8 grid gap-4 sm:grid-cols-4">
          <div className="border border-fba-border bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-fba-text-muted">
              Total no Banco
            </p>
            <p className="font-display mt-2 text-3xl font-bold text-fba-text">
              {articles.length}
            </p>
          </div>
          <div className="border border-fba-border bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-fba-text-muted">
              Publicados
            </p>
            <p className="font-display mt-2 text-3xl font-bold text-emerald-700">
              {publishedCount}
            </p>
          </div>
          <div className="border border-fba-border bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-fba-text-muted">
              Rascunhos
            </p>
            <p className="font-display mt-2 text-3xl font-bold text-amber-700">
              {draftCount}
            </p>
          </div>
          <div className="border border-fba-border bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-fba-text-muted">
              Banco de Dados
            </p>
            <p
              className={`mt-2 text-sm font-bold ${
                dbConfigured ? "text-emerald-700" : "text-amber-700"
              }`}
            >
              {dbConfigured ? "Conectado" : "Indisponível"}
            </p>
          </div>
        </div>

        <div className="mt-8">
          <AdminInsightsList articles={articles} dbConfigured={dbConfigured} />
        </div>
      </main>
    </div>
  );
}
