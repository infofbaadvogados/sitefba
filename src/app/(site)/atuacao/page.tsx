import type { Metadata } from "next";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { CtaSection } from "@/components/sections/CtaSection";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionComment } from "@/components/seo/SectionComment";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { PracticeCard } from "@/components/ui/PracticeCard";
import { getAllPractices } from "@/lib/content/practices";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildMetadata,
  getSchemaIds,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Áreas de Atuação: Societário, Holding Familiar e Sucessão",
  description:
    "Conheça as 5 áreas de atuação da FBA Advogados em São Paulo: Holding Familiar, Direito Societário, Governança Familiar, Planejamento Sucessório e M&A.",
  path: "/atuacao",
  keywords: [
    "áreas de atuação advocacia empresarial",
    "holding familiar São Paulo",
    "direito societário acordo de sócios",
    "governança familiar protocolo familiar",
    "planejamento sucessório ITCMD",
    "contratos empresariais e M&A",
  ],
});

export default function AtuacaoPage() {
  const practiceAreas = getAllPractices();
  const schemaIds = getSchemaIds();

  const atuacaoJsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Início", path: "/" },
      { name: "Áreas de Atuação", path: "/atuacao" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": absoluteUrl("/atuacao#collection"),
      url: absoluteUrl("/atuacao"),
      name: "Áreas de Atuação — FBA Advogados",
      description:
        "Cinco áreas integradas para organizar empresas, relações entre sócios e o patrimônio familiar: Holding Familiar, Direito Societário, Governança Corporativa e Familiar, Planejamento Sucessório e Tributário, e Contratos Empresariais e M&A.",
      inLanguage: "pt-BR",
      isPartOf: { "@id": schemaIds.website },
      about: { "@id": schemaIds.organization },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: practiceAreas.map((area, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: area.title,
          description: area.summary,
          url: absoluteUrl(`/atuacao/${area.slug}`),
        })),
      },
    },
  ];

  return (
    <>
      <JsonLd data={atuacaoJsonLd} />

      <SectionComment title="Cabeçalho — Áreas de Atuação" />
      <section
        id="atuacao-hero"
        title="Seção principal — Áreas de Atuação"
        className="surface-grain relative scroll-mt-24 overflow-hidden bg-fba-bordo-deep py-20 lg:py-24"
      >
        <FbaWatermark
          id="atuacao-hero-watermark"
          variant="dark"
          className="absolute -right-28 top-1/2 w-[560px] -translate-y-1/2"
        />
        <div
          id="atuacao-hero-container"
          title="Container do cabeçalho das áreas de atuação"
          className="container-fba relative z-10"
        >
          <p title="Especialidades jurídicas" className="eyebrow text-fba-gold">
            Especialidades jurídicas
          </p>
          <h1
            title="Áreas de Atuação"
            className="font-display mt-3 max-w-3xl text-[clamp(2.15rem,4.2vw,3.35rem)] font-normal leading-[1.1] tracking-[-0.022em] text-white"
          >
            Áreas de Atuação
          </h1>
          <p
            title="Resumo das cinco áreas de atuação"
            className="mt-5 max-w-2xl text-base leading-relaxed text-fba-text-inverse-muted"
          >
            Atuamos em cinco áreas complementares do Direito Empresarial e
            Patrimonial. Escolha uma área abaixo para entender o que fazemos na
            prática, quando vale a pena contratar, as etapas do trabalho e as
            dúvidas mais comuns.
          </p>
        </div>
      </section>

      <SectionComment title="Grade das Cinco Áreas de Atuação" />
      <section
        id="atuacao-grid"
        title="Seção de listagem das áreas de atuação"
        className="relative scroll-mt-24 overflow-hidden bg-fba-bg py-20 lg:py-24"
      >
        <FbaWatermark
          id="atuacao-grid-watermark"
          variant="light"
          className="absolute -right-24 top-12 w-[540px]"
        />
        <div
          id="atuacao-grid-container"
          title="Container da grade de áreas"
          className="container-fba relative z-10"
        >
          <FadeInOnScroll id="atuacao-grid-animacao" title="Animação da grade de áreas">
            <SectionHeader
              id="atuacao-grid-header"
              eyebrow="Atuação integrada"
              title="Cinco áreas que protegem a empresa e o patrimônio da família"
              description="Nossas especialidades funcionam em conjunto para que não fiquem brechas entre o contrato da empresa, os bens pessoais dos sócios e a sucessão das próximas gerações."
            />

            <div
              id="atuacao-cards-grade"
              title="Cartões das áreas de atuação"
              className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {practiceAreas.map((area) => (
                <PracticeCard key={area.slug} area={area} />
              ))}
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      <CtaSection
        sectionId="atuacao-cta"
        sectionTitle="Chamada Final — Agendar Reunião (Áreas de Atuação)"
      />
    </>
  );
}
