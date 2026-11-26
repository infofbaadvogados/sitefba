import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { CtaSection } from "@/components/sections/CtaSection";
import { QuoteBlock } from "@/components/sections/QuoteBlock";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionComment } from "@/components/seo/SectionComment";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { getFirmContent } from "@/lib/content/firm";
import { getSiteConfig } from "@/lib/content/site";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildMetadata,
  getSchemaIds,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "O Escritório | Advocacia Empresarial na Av. Paulista",
  description:
    "Conheça a FBA Advogados, escritório de advocacia na Avenida Paulista, em São Paulo, voltado a Direito Societário, Holding Familiar, Governança e Sucessão.",
  path: "/escritorio",
  keywords: [
    "FBA Advogados",
    "escritório de advocacia Avenida Paulista",
    "advocacia empresarial São Paulo",
    "direito societário e holding familiar",
  ],
});

export default function EscritorioPage() {
  const siteConfig = getSiteConfig();
  const firm = getFirmContent();
  const schemaIds = getSchemaIds();

  const escritorioJsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Início", path: "/" },
      { name: "O Escritório", path: "/escritorio" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": absoluteUrl("/escritorio#aboutpage"),
      url: absoluteUrl("/escritorio"),
      name: "Sobre a FBA Advogados",
      description: firm.hero.description,
      inLanguage: "pt-BR",
      isPartOf: { "@id": schemaIds.website },
      mainEntity: { "@id": schemaIds.organization },
    },
  ];

  return (
    <>
      <JsonLd data={escritorioJsonLd} />

      <SectionComment title="Cabeçalho — O Escritório" />
      <section
        id="escritorio-hero"
        title="Seção principal — O Escritório"
        className="surface-grain relative scroll-mt-24 overflow-hidden bg-fba-bordo-deep py-20 lg:py-24"
      >
        <FbaWatermark
          id="escritorio-hero-watermark"
          variant="dark"
          className="absolute -right-28 top-1/2 w-[560px] -translate-y-1/2"
        />
        <div
          id="escritorio-hero-container"
          title="Container do cabeçalho do escritório"
          className="container-fba relative z-10"
        >
          <p title={firm.hero.eyebrow} className="eyebrow text-fba-gold">
            {firm.hero.eyebrow}
          </p>
          <h1
            title={firm.hero.title}
            className="font-display mt-4 max-w-3xl text-[clamp(2.15rem,4.2vw,3.35rem)] font-normal leading-[1.1] tracking-[-0.022em] text-white"
          >
            {firm.hero.title}
          </h1>
          <p
            title={firm.hero.description}
            className="mt-5 max-w-2xl text-base leading-relaxed text-fba-text-inverse-muted"
          >
            {firm.hero.description}
          </p>
        </div>
      </section>

      {/* Fotografia Arquitetônica Editorial */}
      {firm.editorialImage ? (
        <>
          <SectionComment title="Fotografia Institucional do Escritório" />
          <section
            id="escritorio-imagem-secao"
            title="Fotografia institucional da sede"
            className="split-band-dark-light pb-6 pt-2"
          >
            <div
              id="escritorio-imagem-container"
              title="Container da fotografia da sede"
              className="container-fba"
            >
              <figure
                title={firm.editorialImage.caption}
                className="overflow-hidden border border-fba-border bg-fba-bordo-deep"
              >
                <div
                  id="escritorio-imagem-moldura"
                  title="Moldura da fotografia do escritório"
                  className="relative aspect-[16/8.5] w-full sm:aspect-[16/7]"
                >
                  <Image
                    src={firm.editorialImage.src}
                    alt={firm.editorialImage.alt}
                    title={firm.editorialImage.alt}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                  />
                  <div
                    id="escritorio-imagem-gradiente"
                    title="Sobreposição gradiente"
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-fba-bordo-deep/65 via-transparent to-transparent"
                  />
                  <figcaption
                    title={firm.editorialImage.caption}
                    className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-5 py-4 text-xs text-fba-text-inverse-muted sm:px-7"
                  >
                    <span title={firm.editorialImage.caption}>
                      {firm.editorialImage.caption}
                    </span>
                    <span
                      title={siteConfig.locationShort}
                      className="hidden font-bold uppercase tracking-wider text-fba-gold sm:inline"
                    >
                      {siteConfig.locationShort}
                    </span>
                  </figcaption>
                </div>
              </figure>
            </div>
          </section>
        </>
      ) : null}

      <SectionComment title="Nosso Propósito e Endereço da Sede" />
      <section
        id="escritorio-proposito"
        title="Seção Nosso propósito"
        className="scroll-mt-24 bg-white py-20 lg:py-24"
      >
        <div
          id="escritorio-proposito-container"
          title="Container do propósito do escritório"
          className="container-fba"
        >
          <FadeInOnScroll id="escritorio-proposito-animacao" title="Animação do propósito">
            <div
              id="escritorio-proposito-grid"
              title="Grade do propósito e localização"
              className="grid gap-12 lg:grid-cols-12"
            >
              <div
                id="escritorio-proposito-titulo"
                title={firm.purpose.title}
                className="lg:col-span-5"
              >
                <SectionHeader
                  id="escritorio-proposito-header"
                  eyebrow={firm.purpose.eyebrow}
                  title={firm.purpose.title}
                />
              </div>
              <div
                id="escritorio-proposito-texto"
                title="Texto do propósito e endereço da sede"
                className="space-y-5 text-base leading-[1.75] text-fba-text-muted lg:col-span-7"
              >
                {firm.purpose.paragraphs.map((paragraph, idx) => (
                  <p key={paragraph} title={`Propósito parágrafo ${idx + 1}`}>
                    {paragraph}
                  </p>
                ))}
                <div
                  id="escritorio-sede-cartao"
                  title="Endereço da sede na Avenida Paulista"
                  className="border-l-2 border-fba-bordo bg-fba-surface-tint p-6"
                >
                  <div
                    id="escritorio-sede-conteudo"
                    title="Dados do endereço da sede"
                    className="flex items-start gap-3"
                  >
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-fba-bordo"
                      aria-hidden="true"
                    />
                    <div id="escritorio-sede-texto" title={siteConfig.address.full}>
                      <p
                        title={firm.purpose.headquartersLabel}
                        className="text-xs font-bold uppercase tracking-wider text-fba-bordo"
                      >
                        {firm.purpose.headquartersLabel}
                      </p>
                      <p title={siteConfig.address.full} className="mt-1 text-sm text-fba-text">
                        {siteConfig.address.full}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      <SectionComment title="Como Trabalhamos — Três Compromissos" />
      <section
        id="escritorio-modelo"
        title="Seção Como trabalhamos"
        className="scroll-mt-24 bg-fba-bg py-20 lg:py-24"
      >
        <div
          id="escritorio-modelo-container"
          title="Container do modelo de atuação"
          className="container-fba"
        >
          <FadeInOnScroll id="escritorio-modelo-animacao" title="Animação do modelo de atuação">
            <SectionHeader
              id="escritorio-modelo-header"
              eyebrow="Como trabalhamos"
              title="Três compromissos em cada projeto"
            />
            <div
              id="escritorio-modelo-grade"
              title="Grade dos três compromissos"
              className="mt-12 grid gap-8 md:grid-cols-3"
            >
              {firm.advisoryPillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  id={`escritorio-compromisso-${idx + 1}`}
                  title={pillar.title}
                  className="border-t-2 border-fba-bordo pt-6"
                >
                  <span
                    title={`Compromisso 0${idx + 1}`}
                    className="font-display text-2xl italic text-fba-bordo/65"
                  >
                    0{idx + 1}
                  </span>
                  <h3
                    title={pillar.title}
                    className="font-display mt-3 text-xl font-normal text-fba-text"
                  >
                    {pillar.title}
                  </h3>
                  <p
                    title={pillar.description}
                    className="mt-3 text-sm leading-relaxed text-fba-text-muted"
                  >
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      <SectionComment title="Nossos Valores — Princípios que Guiam Nossa Atuação" />
      <section
        id="escritorio-principios"
        title="Seção Nossos valores"
        className="scroll-mt-24 bg-white py-20 lg:py-24"
      >
        <div
          id="escritorio-principios-container"
          title="Container dos valores do escritório"
          className="container-fba"
        >
          <FadeInOnScroll id="escritorio-principios-animacao" title="Animação dos valores">
            <SectionHeader
              id="escritorio-principios-header"
              eyebrow="Nossos valores"
              title="Princípios que guiam nossa atuação"
            />
            <div
              id="escritorio-principios-grade"
              title="Grade dos quatro valores"
              className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2"
            >
              {firm.values.map((val) => (
                <div
                  key={val.number}
                  id={`escritorio-valor-${val.number}`}
                  title={`${val.number}. ${val.title}`}
                  className="flex items-start gap-6 border-t border-fba-border pt-6"
                >
                  <span
                    title={`Valor ${val.number}`}
                    className="font-display shrink-0 text-4xl italic leading-none text-fba-bordo/80"
                  >
                    {val.number}
                  </span>
                  <div id={`escritorio-valor-conteudo-${val.number}`} title={val.title}>
                    <h3
                      title={val.title}
                      className="font-display text-xl font-normal text-fba-text"
                    >
                      {val.title}
                    </h3>
                    <p
                      title={val.description}
                      className="mt-2.5 text-sm leading-relaxed text-fba-text-muted"
                    >
                      {val.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div
              id="escritorio-citacao-wrapper"
              title="Bloco de citação institucional"
              className="mt-16"
            >
              <QuoteBlock
                id="escritorio-citacao"
                eyebrow={firm.quote.eyebrow}
                text={firm.quote.text}
                attribution={firm.quote.attribution}
              />
            </div>

            <div
              id="escritorio-acoes"
              title="Links para áreas de atuação e equipe"
              className="mt-12 flex flex-wrap gap-4"
            >
              <Link
                href="/atuacao"
                title="Conhecer nossas áreas de atuação"
                className="btn-tactile group inline-flex items-center gap-2 bg-fba-bordo px-6 py-3 text-sm font-bold text-white hover:bg-fba-bordo-hover"
              >
                Conhecer nossas áreas de atuação
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/equipe"
                title="Conhecer a sócia-fundadora"
                className="btn-tactile inline-flex items-center gap-2 border border-fba-border bg-fba-bg px-6 py-3 text-sm font-bold text-fba-text hover:border-fba-bordo/40 hover:text-fba-bordo"
              >
                Conhecer a sócia-fundadora
              </Link>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      <CtaSection
        sectionId="escritorio-cta"
        sectionTitle="Chamada Final — Agendar Reunião (O Escritório)"
      />
    </>
  );
}
