import { notFound, redirect } from "next/navigation";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { InsightEditorForm } from "@/components/admin/InsightEditorForm";
import { getAdminSession } from "@/lib/auth";
import { getInsightById } from "@/lib/content/insights";
import { getAllPractices } from "@/lib/content/practices";
import { getAuthorNames } from "@/lib/content/team";

export const dynamic = "force-dynamic";

interface EditInsightPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditInsightPage({
  params,
}: EditInsightPageProps) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/painel-admin/login");
  }

  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    notFound();
  }

  const article = await getInsightById(numericId);
  if (!article) {
    notFound();
  }

  const practices = getAllPractices().map((p) => ({
    slug: p.slug,
    shortTitle: p.shortTitle,
    title: p.title,
  }));
  const authors = getAuthorNames();

  return (
    <div className="min-h-screen bg-fba-bg">
      <AdminHeader userEmail={session.email} showNewButton={false} />

      <main className="container-fba py-10">
        <p className="eyebrow text-fba-bronze">Edição de Publicação</p>
        <h1 className="font-display mt-2 text-3xl font-bold text-fba-text">
          Editar Insight
        </h1>

        <div className="mt-6">
          <InsightEditorForm
            mode="edit"
            practices={practices}
            authors={authors}
            initialArticle={article}
          />
        </div>
      </main>
    </div>
  );
}
