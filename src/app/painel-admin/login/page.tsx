import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "@/components/admin/LoginForm";
import { getAdminSession, isAdminAuthConfigured } from "@/lib/auth";

export const dynamic = "force-dynamic";

interface LoginPageProps {
  searchParams: Promise<{ next?: string }>;
}

export default async function AdminLoginPage({ searchParams }: LoginPageProps) {
  const session = await getAdminSession();
  if (session) {
    redirect("/painel-admin/insights");
  }

  const params = await searchParams;
  const nextPath = params.next || "/painel-admin/insights";
  const isConfigured = isAdminAuthConfigured();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-fba-bordo-deep px-4 py-12">
      <div className="w-full max-w-md bg-white p-8 shadow-xl sm:p-10">
        <div className="flex items-center justify-between border-b border-fba-border pb-6">
          <Image
            src="/images/fba-logo.png"
            alt="FBA Advogados"
            width={150}
            height={40}
            priority
            className="h-8 w-auto"
          />
          <span className="eyebrow text-fba-bronze">Área Restrita</span>
        </div>

        <h1 className="font-display mt-6 text-2xl font-bold text-fba-text">
          Painel Editorial de Insights
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-fba-text-muted">
          Acesse para publicar, revisar e organizar os artigos técnicos do
          portal FBA Advogados.
        </p>

        <LoginForm nextPath={nextPath} isConfigured={isConfigured} />

        <div className="mt-7 border-t border-fba-border pt-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-fba-bordo hover:text-fba-bordo-hover"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Voltar para o site</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
