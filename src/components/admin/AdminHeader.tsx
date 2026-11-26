import Image from "next/image";
import Link from "next/link";
import { ExternalLink, LogOut, Plus } from "lucide-react";
import { logoutAction } from "@/app/painel-admin/actions";

interface AdminHeaderProps {
  userEmail: string;
  showNewButton?: boolean;
}

export function AdminHeader({
  userEmail,
  showNewButton = true,
}: AdminHeaderProps) {
  return (
    <header className="border-b border-white/10 bg-fba-bordo-deep text-white">
      <div className="container-fba flex flex-wrap items-center justify-between gap-4 py-4">
        <div className="flex items-center gap-4">
          <Link href="/painel-admin/insights" className="flex items-center gap-3">
            <Image
              src="/images/fba-logo.png"
              alt="FBA Advogados"
              width={140}
              height={36}
              className="h-8 w-auto brightness-0 invert"
            />
          </Link>
          <span className="hidden h-5 w-px bg-white/20 sm:inline-block" />
          <div className="hidden sm:block">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-fba-gold">
              Painel Editorial
            </p>
            <p className="text-xs text-fba-text-inverse-muted">{userEmail}</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/insights"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-white/20 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-fba-gold hover:text-fba-gold"
          >
            <span>Ver site</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {showNewButton ? (
            <Link
              href="/painel-admin/insights/novo"
              className="inline-flex items-center gap-1.5 bg-fba-bordo px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-fba-bordo-hover"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Novo Insight</span>
            </Link>
          ) : null}

          <form action={logoutAction}>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-1.5 border border-white/20 px-3.5 py-2 text-xs font-medium text-fba-text-inverse-muted transition-colors hover:border-white/40 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sair</span>
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
