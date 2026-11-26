import type { Metadata } from "next";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { CtaSection } from "@/components/sections/CtaSection";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { InsightsFilter } from "@/components/ui/InsightsFilter";
import {
  getInsightCategories,
  getPublishedInsights,
} from "@/lib/content/insights";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Insights & Artigos",
  description:
    "Publicações técnicas da FBA Advogados sobre Holding Familiar, Reforma Tributária, ITCMD, Governança Corporativa e Direito Societário.",
};

export default async function InsightsPage() {
  const insightArticles = await getPublishedInsights();
  const categories = getInsightCategories(insightArticles);

  return (
    <>
      <section
        id="insights-hero"
        className="relative scroll-mt-24 overflow-hidden bg-fba-bordo-deep py-20 lg:py-24"
      >
        <FbaWatermark
          variant="dark"
          className="absolute -right-28 top-1/2 w-[560px] -translate-y-1/2"
        />
        <div className="container-fba relative z-10">
          <FadeInOnScroll>
            <p className="eyebrow text-fba-gold">Publicações Técnicas</p>
            <h1 className="font-display mt-3 max-w-3xl text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.15] text-white">
              Insights & Análises Jurídicas
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-fba-text-inverse-muted">
              Artigos informativos sobre atualizações legislativas, estruturação
              de holdings familiares, governança societária e proteção
              patrimonial.
            </p>
          </FadeInOnScroll>
        </div>
      </section>

      <section
        id="insights-listagem"
        className="scroll-mt-24 bg-fba-bg py-20 lg:py-24"
      >
        <div className="container-fba">
          <FadeInOnScroll>
            <InsightsFilter articles={insightArticles} categories={categories} />
          </FadeInOnScroll>
        </div>
      </section>

      <CtaSection
        sectionId="insights-cta"
        sectionTitle="CTA Final — Insights"
      />
    </>
  );
}
