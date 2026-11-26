import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionComment } from "@/components/seo/SectionComment";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";

export default function NotFound() {
  return (
    <>
      <SectionComment title="Página Não Encontrada (Erro 404)" />
      <section
        id="erro-404"
        title="Página não encontrada — Erro 404"
        className="scroll-mt-24 bg-fba-bg py-28"
      >
        <div
          id="erro-404-container"
          title="Container da página 404"
          className="container-fba text-center"
        >
          <FadeInOnScroll id="erro-404-animacao" title="Animação da página 404">
            <p title="Erro 404" className="eyebrow text-fba-bronze">
              Erro 404
            </p>
            <h1
              title="Página não encontrada"
              className="font-display mt-3 text-4xl font-bold text-fba-text"
            >
              Página não encontrada
            </h1>
            <p
              title="Explicação de página não encontrada"
              className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-fba-text-muted"
            >
              O endereço acessado não existe ou mudou de lugar. Você pode voltar
              para a página inicial ou consultar nossas áreas de atuação.
            </p>
            <div
              id="erro-404-acoes"
              title="Opções de navegação"
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <Link
                href="/"
                title="Voltar para o início"
                className="inline-flex items-center gap-2 bg-fba-bordo px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-fba-bordo-hover"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Voltar para o início
              </Link>
              <Link
                href="/atuacao"
                title="Ver áreas de atuação"
                className="inline-flex items-center gap-2 border border-fba-border bg-white px-6 py-3 text-sm font-bold text-fba-text transition-colors hover:border-fba-bordo/40 hover:text-fba-bordo"
              >
                Ver áreas de atuação
              </Link>
            </div>
          </FadeInOnScroll>
        </div>
      </section>
    </>
  );
}
