import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { CtaSection } from "@/components/sections/CtaSection";
import { InteractiveComparison } from "@/components/sections/InteractiveComparison";
import { InteractiveMethodShowcase } from "@/components/sections/InteractiveMethodShowcase";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionComment } from "@/components/seo/SectionComment";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { HeroSlider } from "@/components/ui/HeroSlider";
import { HorizontalCarousel } from "@/components/ui/HorizontalCarousel";
import { PracticeCarousel } from "@/components/ui/PracticeCarousel";
import { getHomeContent } from "@/lib/content/home";
import { getPublishedInsights } from "@/lib/content/insights";
import { getAllPractices } from "@/lib/content/practices";
import { getSiteConfig } from "@/lib/content/site";
import { getLeadPartner } from "@/lib/content/team";
import { absoluteUrl, buildMetadata, getSchemaIds } from "@/lib/seo";

export const revalidate = 60;

const siteConfig = getSiteConfig();

export const metadata: Metadata = buildMetadata({
  title:
    siteConfig.defaultTitle ??
    "FBA Advogados | Direito Societário e Holding Familiar em São Paulo",
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
  keywords: siteConfig.keywords,
});

export default async function HomePage() {
  const homeContent = getHomeContent();
  const practiceAreas = getAllPractices();
  const leadPartner = getLeadPartner();
  const insightArticles = await getPublishedInsights();
  const schemaIds = getSchemaIds();

  const { methodSection, comparisonSection, insightsSection } = homeContent;

  const homePageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": absoluteUrl("/#webpage"),
    url: siteConfig.url,
    name:
      siteConfig.defaultTitle ??
      "FBA Advogados | Direito Societário e Holding Familiar em São Paulo",
    description: siteConfig.description,
    inLanguage: "pt-BR",
    isPartOf: { "@id": schemaIds.website },
    about: { "@id": schemaIds.organization },
    mainEntity: {
      "@type": "ItemList",
      name: "Áreas de atuação da FBA Advogados",
      itemListElement: practiceAreas.map((area, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: area.title,
        description: area.summary,
        url: absoluteUrl(`/atuacao/${area.slug}`),
      })),
    },
  };

  return (
    <>
      <JsonLd data={homePageJsonLd} />

      {/* 1. Hero Editorial Interativo */}
      <HeroSlider />

      {/* 2. Signature 50/50 Color-Block Split Band */}
      <SectionComment title="Áreas de Atuação — Como Podemos Ajudar" />
      <section
        id="home-temas-estrategicos"
        title="Seção de áreas de atuação — Como podemos ajudar"
        className="split-band-dark-light scroll-mt-24 pb-20 pt-8 lg:pb-24 lg:pt-12"
      >
        <div
          id="home-temas-container"
          title="Container do carrossel de áreas de atuação"
          className="container-fba"
        >
          <FadeInOnScroll id="home-temas-animacao" title="Animação das áreas de atuação">
            <PracticeCarousel areas={practiceAreas} />
          </FadeInOnScroll>
        </div>
      </section>

      {/* 3. Método Consultivo Interativo em Bordô FBA */}
      <SectionComment title="Como Trabalhamos — Do Diagnóstico ao Acompanhamento" />
      <section
        id="home-metodo-consultivo"
        title="Seção Como trabalhamos"
        className="surface-grain relative scroll-mt-24 overflow-hidden bg-fba-bordo py-20 text-white lg:py-28"
      >
        <FbaWatermark
          id="home-metodo-watermark"
          variant="dark"
          className="absolute -left-24 bottom-0 w-[520px]"
        />
        <div
          id="home-metodo-container"
          title="Container da metodologia de trabalho"
          className="container-fba relative z-10"
        >
          <FadeInOnScroll id="home-metodo-animacao" title="Animação do método de trabalho">
            <InteractiveMethodShowcase
              eyebrow={methodSection.eyebrow}
              title={methodSection.title}
              description={methodSection.description}
              ctaLabel={methodSection.ctaLabel}
              ctaHref={methodSection.ctaHref}
              rows={methodSection.rows}
            />
          </FadeInOnScroll>
        </div>
      </section>

      {/* 4. Comparativo Editorial Interativo */}
      <SectionComment title="Comparativo — Patrimônio sem Planejamento vs. Organizado" />
      <section
        id="home-comparativo"
        title="Seção comparativa de patrimônio"
        className="scroll-mt-24 bg-white py-20 lg:py-28"
      >
        <div
          id="home-comparativo-container"
          title="Container do comparativo patrimonial"
          className="container-fba"
        >
          <FadeInOnScroll id="home-comparativo-animacao" title="Animação do comparativo">
            <InteractiveComparison comparison={comparisonSection} />
          </FadeInOnScroll>
        </div>
      </section>

      {/* 5. Carrossel Horizontal de Artigos */}
      <SectionComment title="Artigos e Análises Jurídicas" />
      <section
        id="home-insights"
        title="Seção de artigos e análises jurídicas"
        className="scroll-mt-24 bg-fba-bg py-20 lg:py-28"
      >
        <div
          id="home-insights-container"
          title="Container dos artigos publicados"
          className="container-fba"
        >
          <FadeInOnScroll id="home-insights-animacao" title="Animação dos artigos">
            <HorizontalCarousel
              eyebrow={insightsSection.eyebrow}
              title={insightsSection.title}
              viewAllHref={insightsSection.viewAllHref}
              viewAllLabel={insightsSection.viewAllLabel}
              articles={insightArticles}
              variant="light"
            />
          </FadeInOnScroll>
        </div>
      </section>

      {/* 6. Liderança Técnica */}
      {leadPartner ? (
        <>
          <SectionComment title={`Liderança Técnica — ${leadPartner.name}`} />
          <section
            id="home-lideranca"
            title={`Seção de liderança — ${leadPartner.name}`}
            className="scroll-mt-24 bg-white py-20 lg:py-28"
          >
            <div
              id="home-lideranca-container"
              title="Container de apresentação da sócia-fundadora"
              className="container-fba"
            >
              <FadeInOnScroll id="home-lideranca-animacao" title="Animação do perfil da sócia">
                <div
                  id="home-lideranca-grid"
                  title="Grade de apresentação da liderança"
                  className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
                >
                  <div
                    id="home-lideranca-coluna-foto"
                    title={`Foto de ${leadPartner.name}`}
                    className="lg:col-span-4"
                  >
                    <div
                      id="home-lideranca-cartao-foto"
                      title={`Retrato e função de ${leadPartner.name}`}
                      className="overflow-hidden border border-fba-border bg-fba-bg"
                    >
                      <Image
                        src={leadPartner.image}
                        alt={`${leadPartner.name}, advogada e sócia-fundadora da FBA Advogados em São Paulo`}
                        title={leadPartner.name}
                        width={480}
                        height={560}
                        className="aspect-[4/4.6] w-full object-cover object-top"
                      />
                      <div
                        id="home-lideranca-legenda-foto"
                        title="Sócia-fundadora — São Paulo, SP"
                        className="flex items-center justify-between border-t border-fba-border bg-fba-bg px-5 py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-fba-bronze"
                      >
                        <span title="Sócia-fundadora">Sócia-fundadora</span>
                        <span title="São Paulo, SP" className="text-fba-text-muted">
                          São Paulo, SP
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    id="home-lideranca-coluna-bio"
                    title={`Biografia de ${leadPartner.name}`}
                    className="lg:col-span-8"
                  >
                    <p title={leadPartner.eyebrow} className="eyebrow text-fba-bronze">
                      {leadPartner.eyebrow}
                    </p>
                    <h2
                      title={leadPartner.name}
                      className="font-display mt-3 text-[clamp(2rem,3.4vw,2.75rem)] font-normal leading-[1.12] tracking-[-0.02em] text-fba-text"
                    >
                      {leadPartner.name}
                    </h2>
                    <p
                      title={leadPartner.role}
                      className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-fba-bordo"
                    >
                      {leadPartner.role}
                    </p>
                    <div
                      id="home-lideranca-divisor"
                      title="Linha divisória"
                      className="mt-6 h-px w-12 bg-fba-bordo/40"
                      aria-hidden="true"
                    />
                    {leadPartner.bio.map((paragraph, idx) => (
                      <p
                        key={paragraph}
                        title={`Biografia parágrafo ${idx + 1}`}
                        className={`${idx === 0 ? "mt-5" : "mt-4"} text-base leading-relaxed text-fba-text-muted`}
                      >
                        {paragraph}
                      </p>
                    ))}

                    <div
                      id="home-lideranca-acoes"
                      title="Botões de acesso ao perfil e contato direto"
                      className="mt-8 flex flex-wrap gap-3"
                    >
                      <Link
                        href="/equipe"
                        title="Ver perfil completo e áreas de atuação"
                        className="btn-tactile group inline-flex items-center gap-2 bg-fba-bordo px-6 py-3.5 text-sm font-bold text-white hover:bg-fba-bordo-hover"
                      >
                        Ver perfil completo e áreas de atuação
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                      <a
                        href={`mailto:${leadPartner.email}`}
                        title={`Enviar e-mail para ${leadPartner.email}`}
                        className="btn-tactile inline-flex items-center gap-2 border border-fba-border bg-fba-bg px-6 py-3.5 text-sm font-medium text-fba-text hover:border-fba-bordo/40 hover:text-fba-bordo"
                      >
                        {leadPartner.email}
                      </a>
                    </div>
                  </div>
                </div>
              </FadeInOnScroll>
            </div>
          </section>
        </>
      ) : null}

      {/* 7. Fechamento Editorial Bicolor */}
      <CtaSection
        sectionId="home-cta"
        sectionTitle="Chamada Final — Agendar Reunião (Home)"
        preset="home"
      />
    </>
  );
}
