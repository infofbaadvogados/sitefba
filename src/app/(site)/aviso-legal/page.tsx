import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionComment } from "@/components/seo/SectionComment";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { getSiteConfig } from "@/lib/content/site";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Aviso Legal e Sigilo Profissional",
  description:
    "Caráter informativo dos conteúdos publicados pela FBA Advogados, conformidade com o Provimento OAB nº 205/2021 e regras de sigilo profissional.",
  path: "/aviso-legal",
});

export default function AvisoLegalPage() {
  const siteConfig = getSiteConfig();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Início", path: "/" },
    { name: "Aviso Legal e Sigilo", path: "/aviso-legal" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <SectionComment title="Aviso Legal e Sigilo Profissional" />
      <section
        id="aviso-legal-conteudo"
        title="Aviso Legal e Sigilo Profissional"
        className="scroll-mt-24 bg-white py-20 lg:py-24"
      >
        <div
          id="aviso-legal-container"
          title="Container do aviso legal"
          className="container-fba"
        >
          <FadeInOnScroll id="aviso-legal-animacao" title="Animação do aviso legal">
            <div
              id="aviso-legal-miolo"
              title="Conteúdo do aviso legal"
              className="mx-auto max-w-3xl"
            >
              <p title="Informações institucionais" className="eyebrow text-fba-bronze">
                Informações institucionais
              </p>
              <h1
                title="Aviso Legal e Sigilo Profissional"
                className="font-display mt-3 text-3xl font-bold text-fba-text sm:text-4xl"
              >
                Aviso Legal e Sigilo Profissional
              </h1>

              <div
                id="aviso-legal-textos"
                title="Diretrizes éticas e confidencialidade"
                className="mt-8 space-y-6 text-sm leading-relaxed text-fba-text-muted sm:text-base"
              >
                <p title="Aviso conforme Provimento OAB nº 205/2021">{siteConfig.oabNotice}</p>
                <p title="Natureza educativa do conteúdo">
                  Os textos, tabelas comparativas e perguntas frequentes deste site
                  têm finalidade educativa: explicam conceitos jurídicos em
                  linguagem acessível, mas não substituem a análise individual de um
                  advogado sobre os documentos e os fatos de cada empresa ou
                  família. O simples envio de mensagem pelo site não cria, por si
                  só, contrato de prestação de serviços advocatícios.
                </p>
                <div
                  id="aviso-legal-confidencialidade"
                  title="Sigilo profissional e confidencialidade"
                  className="border-l-2 border-fba-gold bg-fba-bordo p-6 text-sm text-white"
                >
                  <p
                    title="Sigilo profissional e confidencialidade"
                    className="font-bold uppercase tracking-wider"
                  >
                    Sigilo profissional e confidencialidade
                  </p>
                  <p
                    title="Proteção das mensagens e documentos trocados"
                    className="mt-2 leading-relaxed text-fba-text-inverse-muted"
                  >
                    As comunicações e os documentos trocados com a{" "}
                    {siteConfig.name} são confidenciais e protegidos pelo sigilo
                    profissional da advocacia, não podendo ser utilizados ou
                    divulgados por terceiros sem autorização expressa.
                  </p>
                </div>
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </section>
    </>
  );
}
