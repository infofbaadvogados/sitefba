import { redirect } from "next/navigation";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { InsightEditorForm } from "@/components/admin/InsightEditorForm";
import { getAdminSession } from "@/lib/auth";
import { getAllPractices } from "@/lib/content/practices";
import { getAuthorNames } from "@/lib/content/team";

export const dynamic = "force-dynamic";

export default async function NovoInsightPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/painel-admin/login");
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
        <p className="eyebrow text-fba-bronze">Nova Publicação</p>
        <h1 className="font-display mt-2 text-3xl font-bold text-fba-text">
          Criar Insight
        </h1>

        <div className="mt-6">
          <InsightEditorForm
            mode="create"
            practices={practices}
            authors={authors}
          />
        </div>
      </main>
    </div>
  );
}
