import type { Metadata } from "next";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { CtaSection } from "@/components/sections/CtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionComment } from "@/components/seo/SectionComment";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { InsightsFilter } from "@/components/ui/InsightsFilter";
import {
  getInsightCategories,
  getPublishedInsights,
} from "@/lib/content/insights";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildMetadata,
  getSchemaIds,
} from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildMetadata({
  title: "Artigos Jurídicos: Holding Familiar, Societário e ITCMD",
  description:
    "Artigos claros da FBA Advogados sobre Holding Familiar, Reforma Tributária, ITCMD, Acordo de Sócios, Governança Familiar e Direito Societário.",
  path: "/insights",
  keywords: [
    "artigos holding familiar",
    "ITCMD progressivo reforma tributária",
    "contrato social vs acordo de sócios",
    "modelo dos três círculos empresa familiar",
    "doação de cotas com reserva de usufruto",
  ],
});

export default async function InsightsPage() {
  const insightArticles = await getPublishedInsights();
  const categories = getInsightCategories(insightArticles);
  const schemaIds = getSchemaIds();

  const insightsJsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Início", path: "/" },
      { name: "Artigos", path: "/insights" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": absoluteUrl("/insights#collection"),
      url: absoluteUrl("/insights"),
      name: "Artigos e Análises Jurídicas — FBA Advogados",
      description:
        "Artigos informativos da FBA Advogados sobre Holding Familiar, Direito Societário, Governança Familiar e Planejamento Sucessório.",
      inLanguage: "pt-BR",
      isPartOf: { "@id": schemaIds.website },
      publisher: { "@id": schemaIds.organization },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: insightArticles.map((article, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: article.title,
          description: article.excerpt,
          url: absoluteUrl(`/insights/${article.slug}`),
        })),
      },
    },
  ];

  return (
    <>
      <JsonLd data={insightsJsonLd} />

      <SectionComment title="Cabeçalho — Artigos e Análises" />
      <section
        id="insights-hero"
        title="Seção principal — Artigos e análises"
        className="surface-grain relative scroll-mt-24 overflow-hidden bg-fba-bordo-deep py-20 lg:py-24"
      >
        <FbaWatermark
          id="insights-hero-watermark"
          variant="dark"
          className="absolute -right-28 top-1/2 w-[560px] -translate-y-1/2"
        />
        <div
          id="insights-hero-container"
          title="Container do cabeçalho de artigos"
          className="container-fba relative z-10"
        >
          <p title="Artigos e análises" className="eyebrow text-fba-gold">
            Artigos e análises
          </p>
          <h1
            title="Artigos sobre Direito Societário, Holding Familiar e Sucessão"
            className="font-display mt-3 max-w-3xl text-[clamp(2.15rem,4.2vw,3.35rem)] font-normal leading-[1.1] tracking-[-0.022em] text-white"
          >
            Artigos sobre Direito Societário, Holding Familiar e Sucessão
          </h1>
          <p
            title="Resumo da seção de artigos"
            className="mt-5 max-w-2xl text-base leading-relaxed text-fba-text-inverse-muted"
          >
            Textos claros e diretos para ajudar empresários, sócios e famílias a
            entender mudanças na lei, acordos societários, holdings familiares e
            planejamento sucessório.
          </p>
        </div>
      </section>

      <SectionComment title="Listagem e Filtro de Artigos" />
      <section
        id="insights-listagem"
        title="Seção de listagem e busca de artigos"
        className="scroll-mt-24 bg-fba-bg py-20 lg:py-24"
      >
        <div
          id="insights-listagem-container"
          title="Container da listagem de artigos"
          className="container-fba"
        >
          <FadeInOnScroll id="insights-listagem-animacao" title="Animação da listagem de artigos">
            <InsightsFilter articles={insightArticles} categories={categories} />
          </FadeInOnScroll>
        </div>
      </section>

      <CtaSection
        sectionId="insights-cta"
        sectionTitle="Chamada Final — Agendar Reunião (Artigos)"
      />
    </>
  );
}
