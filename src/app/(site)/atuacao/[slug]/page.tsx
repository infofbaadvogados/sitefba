import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { CtaSection } from "@/components/sections/CtaSection";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionComment } from "@/components/seo/SectionComment";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { HorizontalCarousel } from "@/components/ui/HorizontalCarousel";
import { PracticeIcon } from "@/components/ui/PracticeIcon";
import { ReadingProgressBar } from "@/components/ui/ReadingProgressBar";
import {
  SectionScrollSpy,
  type ScrollSpySection,
} from "@/components/ui/SectionScrollSpy";
import { ServiceAccordion } from "@/components/ui/ServiceAccordion";
import {
  getInsightsByPractice,
  getPublishedInsights,
} from "@/lib/content/insights";
import {
  getAllPractices,
  getPracticeBySlug,
  getRelatedPractices,
} from "@/lib/content/practices";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildMetadata,
  getSchemaIds,
} from "@/lib/seo";

export const revalidate = 60;

interface PracticePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPractices().map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: PracticePageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeBySlug(slug);

  if (!area) {
    return { title: "Área de Atuação" };
  }

  return buildMetadata({
    title: area.seoTitle ?? area.title,
    description: area.seoDescription ?? area.summary,
    path: `/atuacao/${area.slug}`,
    keywords: [
      area.shortTitle,
      area.title,
      `${area.shortTitle} São Paulo`,
      `advogado ${area.shortTitle.toLowerCase()}`,
      ...area.deliverables.slice(0, 4).map((d) => d.title),
    ],
  });
}

export default async function PracticeDetailPage({
  params,
}: PracticePageProps) {
  const { slug } = await params;
  const area = getPracticeBySlug(slug);

  if (!area) {
    notFound();
  }

  const [practiceInsights, allInsights] = await Promise.all([
    getInsightsByPractice(area.slug),
    getPublishedInsights(),
  ]);
  const carouselInsights =
    practiceInsights.length >= 2 ? practiceInsights : allInsights;
  const otherAreas = getRelatedPractices(area.slug);
  const schemaIds = getSchemaIds();
  const pageUrl = absoluteUrl(`/atuacao/${area.slug}`);

  const serviceAccordionItems = area.deliverables.map((item) => ({
    title: item.title,
    content: item.description,
  }));

  const faqAccordionItems = area.faqs.map((faq) => ({
    title: faq.question,
    content: faq.answer,
  }));

  const dossierChapters: ScrollSpySection[] = [
    { id: "servicos", number: "01", label: "O que fazemos" },
    { id: "comparativo", number: "02", label: "Comparativo" },
    { id: "metodologia", number: "03", label: "Etapas" },
    { id: "faq", number: "04", label: "Dúvidas" },
    { id: "pratica-insights", number: "05", label: "Artigos" },
  ];

  const practiceJsonLd: Record<string, unknown>[] = [
    buildBreadcrumbJsonLd([
      { name: "Início", path: "/" },
      { name: "Áreas de Atuação", path: "/atuacao" },
      { name: area.shortTitle, path: `/atuacao/${area.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: area.title,
      serviceType: area.shortTitle,
      description: area.heroDescription,
      url: pageUrl,
      provider: {
        "@id": schemaIds.organization,
      },
      areaServed: [
        { "@type": "City", name: "São Paulo" },
        { "@type": "Country", name: "Brasil" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `Serviços em ${area.shortTitle}`,
        itemListElement: area.deliverables.map((item) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: item.title,
            description: item.description,
          },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "@id": `${pageUrl}#metodologia`,
      name: `Como funciona o trabalho em ${area.shortTitle}`,
      description: `Etapas conduzidas pela FBA Advogados em ${area.title}.`,
      step: area.methodology.map((step, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: step.title,
        text: step.description,
      })),
    },
    ...(area.faqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": `${pageUrl}#faq`,
            mainEntity: area.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <JsonLd data={practiceJsonLd} />
      <ReadingProgressBar />

      {/* 1. Hero Split Assimétrico */}
      <SectionComment title={`Hero — ${area.title}`} />
      <section
        id="pratica-hero"
        title={`Seção principal — ${area.title}`}
        data-section-title={`Hero — ${area.shortTitle}`}
        className="surface-grain relative scroll-mt-24 overflow-hidden bg-fba-bordo-deep py-16 lg:py-24"
      >
        <FbaWatermark
          id="pratica-hero-watermark"
          variant="dark"
          className="absolute -right-28 top-1/2 w-[580px] -translate-y-1/2"
        />
        <div
          id="pratica-hero-container"
          title={`Container principal de ${area.shortTitle}`}
          className="container-fba relative z-10"
        >
          {/* Breadcrumb */}
          <nav
            id="pratica-breadcrumb"
            title="Caminho de navegação da página"
            aria-label="Navegação estrutural"
            className="flex flex-wrap items-center gap-2 text-xs text-fba-text-inverse-muted"
          >
            <Link href="/" title="Voltar ao início" className="hover:text-white">
              Início
            </Link>
            <ChevronRight
              className="h-3.5 w-3.5 opacity-60"
              aria-hidden="true"
            />
            <Link href="/atuacao" title="Ver todas as áreas de atuação" className="hover:text-white">
              Áreas de Atuação
            </Link>
            <ChevronRight
              className="h-3.5 w-3.5 opacity-60"
              aria-hidden="true"
            />
            <span title={area.shortTitle} className="text-fba-gold">
              {area.shortTitle}
            </span>
          </nav>

          <div
            id="pratica-hero-grid"
            title={`Apresentação e sumário de ${area.shortTitle}`}
            className="mt-8 grid items-center gap-12 lg:grid-cols-12"
          >
            <div
              id="pratica-hero-texto"
              title={`Descrição de ${area.title}`}
              className="lg:col-span-7"
            >
              <div
                id="pratica-hero-eyebrow-box"
                title={area.eyebrow}
                className="flex items-center gap-4"
              >
                <p title={area.eyebrow} className="eyebrow text-fba-gold">
                  {area.eyebrow}
                </p>
              </div>
              <h1
                title={area.title}
                className="font-display mt-5 text-[clamp(2.15rem,4.2vw,3.35rem)] font-normal leading-[1.1] tracking-[-0.022em] text-white"
              >
                {area.title}
              </h1>
              <p
                title={area.heroDescription}
                className="mt-5 max-w-2xl text-base leading-relaxed text-fba-text-inverse-muted sm:text-lg"
              >
                {area.heroDescription}
              </p>
              <div
                id="pratica-hero-acoes"
                title="Botões de ação da área"
                className="mt-8 flex flex-wrap gap-4"
              >
                <Link
                  href="/contato"
                  title={`Agendar conversa sobre ${area.shortTitle}`}
                  className="btn-tactile group inline-flex items-center gap-2 bg-fba-bordo px-6 py-3.5 text-sm font-bold text-white hover:bg-fba-bordo-hover"
                >
                  Agendar conversa sobre esta área
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href="#servicos"
                  title="Ver o que fazemos nesta área"
                  className="btn-tactile inline-flex items-center gap-2 border border-white/20 px-6 py-3.5 text-sm font-medium text-white hover:border-fba-gold hover:text-fba-gold"
                >
                  Ver o que fazemos
                </a>
              </div>
            </div>

            {/* Painel Editorial de Navegação Rápida na Página */}
            <div
              id="pratica-hero-painel-coluna"
              title="Navegação rápida da página"
              className="lg:col-span-5"
            >
              <div
                id="pratica-hero-painel"
                title="Índice desta página"
                className="border border-white/15 bg-white/[0.04] p-7 backdrop-blur-sm"
              >
                <div
                  id="pratica-hero-painel-topo"
                  title="Nesta página"
                  className="flex items-center justify-between border-b border-white/15 pb-4"
                >
                  <span title="Nesta página" className="eyebrow text-fba-gold">
                    Nesta página
                  </span>
                  <PracticeIcon
                    name={area.icon}
                    className="h-5 w-5 text-fba-gold"
                  />
                </div>
                <ul
                  title="Links de acesso rápido às seções"
                  className="mt-5 space-y-3 text-sm text-fba-text-inverse-muted"
                >
                  <li title="O que fazemos na prática">
                    <a
                      href="#servicos"
                      title="Ir para O que fazemos na prática"
                      className="link-underline hover:text-white"
                    >
                      01. O que fazemos na prática ({area.deliverables.length})
                    </a>
                  </li>
                  <li title={area.comparison.title}>
                    <a
                      href="#comparativo"
                      title={`Ir para ${area.comparison.title}`}
                      className="link-underline hover:text-white"
                    >
                      02. {area.comparison.title}
                    </a>
                  </li>
                  <li title="Como funciona em 4 etapas">
                    <a
                      href="#metodologia"
                      title="Ir para Como funciona em 4 etapas"
                      className="link-underline hover:text-white"
                    >
                      03. Como funciona em 4 etapas
                    </a>
                  </li>
                  <li title="Perguntas frequentes">
                    <a
                      href="#faq"
                      title="Ir para Perguntas frequentes"
                      className="link-underline hover:text-white"
                    >
                      04. Perguntas frequentes ({area.faqs.length})
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Faixa de Prova / Destaques */}
      <SectionComment title={`Destaques — ${area.shortTitle}`} />
      <section
        id="pratica-destaques"
        title={`Principais pontos de ${area.shortTitle}`}
        className="scroll-mt-24 border-t border-white/10 bg-fba-bordo-deep py-14 text-white"
      >
        <div
          id="pratica-destaques-container"
          title="Container de destaques da área"
          className="container-fba"
        >
          <div
            id="pratica-destaques-grade"
            title="Grade dos três destaques"
            className="grid gap-8 md:grid-cols-3"
          >
            {area.highlights.map((item, idx) => (
              <div
                key={item.label}
                id={`pratica-destaque-${idx + 1}`}
                title={`${item.label}: ${item.value}`}
                className="border-l-2 border-fba-gold/70 pl-6"
              >
                <p title={item.label} className="eyebrow text-fba-gold">
                  {item.label}
                </p>
                <p title={item.value} className="font-display mt-2 text-3xl font-bold text-white">
                  {item.value}
                </p>
                <p
                  title={item.caption}
                  className="mt-2 text-sm leading-relaxed text-fba-text-inverse-muted"
                >
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Índice Sticky de Capítulos com Scrollspy */}
      <SectionComment title={`Índice de Navegação — ${area.shortTitle}`} />
      <SectionScrollSpy
        id="pratica-indice"
        sections={dossierChapters}
        ariaLabel={`Seções de ${area.shortTitle}`}
      />

      {/* 3. Miolo Centralizado — Explicação Clara + Accordions */}
      <SectionComment title={`O que Fazemos em ${area.shortTitle}`} />
      <section
        id="servicos"
        title={`Entenda na prática e serviços em ${area.shortTitle}`}
        className="scroll-mt-36 bg-white py-20 lg:py-28"
      >
        <div
          id="pratica-servicos-container"
          title="Container de explicação e serviços"
          className="container-fba"
        >
          <FadeInOnScroll id="pratica-servicos-animacao" title="Animação dos serviços">
            <div
              id="pratica-servicos-miolo"
              title={`Explicação e serviços de ${area.shortTitle}`}
              className="mx-auto max-w-4xl"
            >
              <SectionHeader
                id="pratica-contexto-header"
                eyebrow="Entenda na prática"
                title={area.contextTitle}
              />
              <div
                id="pratica-contexto-paragrafos"
                title={`Explicação detalhada sobre ${area.shortTitle}`}
                className="mt-6 space-y-5 text-base leading-relaxed text-fba-text-muted"
              >
                {area.contextParagraphs.map((paragraph, idx) => (
                  <p key={paragraph} title={`Explicação parágrafo ${idx + 1}`}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div
                id="pratica-entregaveis-bloco"
                title={`O que fazemos em ${area.shortTitle}`}
                className="mt-14"
              >
                <p
                  title={`Serviços em ${area.shortTitle}`}
                  className="eyebrow text-fba-bronze"
                >
                  Serviços em {area.shortTitle}
                </p>
                <h2
                  title="O que fazemos nesta área"
                  className="font-display mt-2 text-2xl font-bold text-fba-text sm:text-3xl"
                >
                  O que fazemos nesta área
                </h2>
                <p
                  title="Instrução para expandir os serviços"
                  className="mt-2 text-sm text-fba-text-muted"
                >
                  Clique em cada item abaixo para ver como conduzimos o trabalho
                  e quais documentos são preparados.
                </p>
                <div
                  id="pratica-entregaveis-acordeao"
                  title="Lista de serviços e documentos preparados"
                  className="mt-7"
                >
                  <ServiceAccordion
                    id="pratica-acordeao-servicos"
                    title={`Serviços em ${area.shortTitle}`}
                    items={serviceAccordionItems}
                    defaultOpenIndex={0}
                  />
                </div>
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      {/* 4. Faixa Full-Bleed de Citação Editorial */}
      <SectionComment title={`Citação Editorial — ${area.shortTitle}`} />
      <section
        id="pratica-citacao"
        title={`Citação sobre ${area.shortTitle}`}
        className="scroll-mt-36 bg-fba-bordo py-16 text-white lg:py-20"
      >
        <div
          id="pratica-citacao-container"
          title="Container da citação"
          className="container-fba"
        >
          <FadeInOnScroll id="pratica-citacao-animacao" title="Animação da citação">
            <div
              id="pratica-citacao-conteudo"
              title={area.quote.eyebrow}
              className="max-w-4xl"
            >
              <p title={area.quote.eyebrow} className="eyebrow text-fba-gold">
                {area.quote.eyebrow}
              </p>
              <blockquote
                title={area.quote.text}
                className="font-display mt-5 text-[clamp(1.5rem,3vw,2.25rem)] italic leading-[1.35] text-white"
              >
                “{area.quote.text}”
              </blockquote>
              <div
                id="pratica-citacao-divisor"
                title="Linha divisória"
                className="mt-7 h-0.5 w-12 bg-fba-gold"
                aria-hidden="true"
              />
              <p
                title={area.quote.attribution}
                className="mt-4 text-sm text-fba-text-inverse-muted"
              >
                {area.quote.attribution}
              </p>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      {/* 5. Tabela Comparativa Institucional */}
      <SectionComment title={`Comparativo — ${area.comparison.title}`} />
      <section
        id="comparativo"
        title={`Tabela comparativa — ${area.comparison.title}`}
        className="scroll-mt-36 bg-fba-bg py-20 lg:py-24"
      >
        <div
          id="pratica-comparativo-container"
          title="Container da tabela comparativa"
          className="container-fba"
        >
          <FadeInOnScroll id="pratica-comparativo-animacao" title="Animação do comparativo">
            <SectionHeader
              id="pratica-comparativo-header"
              eyebrow={area.comparison.eyebrow}
              title={area.comparison.title}
            />

            <div
              id="pratica-comparativo-tabela-box"
              title={area.comparison.title}
              className="mt-10 overflow-x-auto border border-fba-border bg-white"
            >
              <table
                title={area.comparison.title}
                className="w-full min-w-[640px] border-collapse text-left text-sm"
              >
                <thead title="Cabeçalho da tabela comparativa">
                  <tr title="Colunas da tabela" className="bg-fba-bordo text-white">
                    <th title="Ponto analisado" className="px-6 py-4 font-bold">
                      Ponto analisado
                    </th>
                    <th title={area.comparison.leftHeader} className="px-6 py-4 font-bold">
                      {area.comparison.leftHeader}
                    </th>
                    <th title={area.comparison.rightHeader} className="px-6 py-4 font-bold">
                      {area.comparison.rightHeader}
                    </th>
                  </tr>
                </thead>
                <tbody title="Linhas comparativas">
                  {area.comparison.rows.map((row, idx) => (
                    <tr
                      key={row.criterion}
                      title={row.criterion}
                      className={`transition-colors duration-150 hover:bg-fba-surface-tint/60 ${
                        idx % 2 === 0 ? "bg-white" : "bg-fba-bg"
                      }`}
                    >
                      <td
                        title={row.criterion}
                        className="border-t border-fba-border px-6 py-4 font-bold text-fba-text"
                      >
                        {row.criterion}
                      </td>
                      <td
                        title={row.traditional}
                        className="border-t border-fba-border px-6 py-4 leading-relaxed text-fba-text-muted"
                      >
                        {row.traditional}
                      </td>
                      <td
                        title={row.structured}
                        className="border-t border-fba-border px-6 py-4 leading-relaxed text-fba-text"
                      >
                        <span title="Destaque" className="font-bold text-fba-bordo">
                          •{" "}
                        </span>
                        {row.structured}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      {/* 6. Metodologia em 4 Etapas + FAQ Expansível */}
      <SectionComment title={`Etapas do Trabalho e Perguntas Frequentes — ${area.shortTitle}`} />
      <section
        id="metodologia"
        title={`Como funciona o nosso trabalho e perguntas frequentes sobre ${area.shortTitle}`}
        className="scroll-mt-36 bg-white py-20 lg:py-24"
      >
        <div
          id="pratica-metodologia-container"
          title="Container de etapas e perguntas frequentes"
          className="container-fba"
        >
          <FadeInOnScroll id="pratica-metodologia-animacao" title="Animação de etapas e dúvidas">
            <SectionHeader
              id="pratica-metodologia-header"
              eyebrow="Passo a passo"
              title="Como funciona o nosso trabalho"
              description="Do levantamento inicial de bens e contratos até a assinatura dos documentos e o acompanhamento contínuo."
            />

            <div
              id="pratica-metodologia-grade"
              title="Grade das quatro etapas do trabalho"
              className="mt-12 grid gap-6 md:grid-cols-2"
            >
              {area.methodology.map((step, idx) => (
                <div
                  key={step.number}
                  id={`pratica-etapa-${step.number}`}
                  title={`Etapa ${step.number}: ${step.title}`}
                  className="flex items-start gap-5 border border-fba-border bg-fba-bg p-7 transition-colors duration-150"
                >
                  <div
                    id={`pratica-etapa-numero-${step.number}`}
                    title={`Etapa ${step.number}`}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center text-sm font-bold text-white ${
                      idx % 2 === 0 ? "bg-fba-bordo" : "bg-fba-bronze"
                    }`}
                  >
                    {step.number}
                  </div>
                  <div id={`pratica-etapa-texto-${step.number}`} title={step.title}>
                    <h3
                      title={step.title}
                      className="font-display text-lg font-bold text-fba-text"
                    >
                      {step.title}
                    </h3>
                    <p
                      title={step.description}
                      className="mt-2 text-sm leading-relaxed text-fba-text-muted"
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div
              id="faq"
              title={`Perguntas frequentes sobre ${area.shortTitle}`}
              className="mt-20 scroll-mt-36"
            >
              <SectionHeader
                id="pratica-faq-header"
                eyebrow="Tire suas dúvidas"
                title={`Perguntas frequentes sobre ${area.shortTitle}`}
              />
              <div
                id="pratica-faq-acordeao-box"
                title="Lista de perguntas frequentes"
                className="mt-8 max-w-4xl"
              >
                <ServiceAccordion
                  id="pratica-acordeao-faq"
                  title={`Perguntas frequentes sobre ${area.shortTitle}`}
                  items={faqAccordionItems}
                  defaultOpenIndex={0}
                />
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      {/* 7. Carrossel de Artigos Filtrados */}
      <SectionComment title={`Artigos Relacionados — ${area.shortTitle}`} />
      <section
        id="pratica-insights"
        title={`Artigos relacionados a ${area.shortTitle}`}
        className="scroll-mt-36 bg-fba-bordo py-20"
      >
        <div
          id="pratica-insights-container"
          title="Container de artigos relacionados"
          className="container-fba"
        >
          <FadeInOnScroll id="pratica-insights-animacao" title="Animação dos artigos relacionados">
            <HorizontalCarousel
              eyebrow="Leitura complementar"
              title="Artigos relacionados"
              viewAllHref="/insights"
              viewAllLabel="Ver todos os artigos"
              articles={carouselInsights}
              variant="bordo"
            />
          </FadeInOnScroll>
        </div>
      </section>

      {/* 8. Related Practices Split Band */}
      <SectionComment title={`Outras Áreas Relacionadas — ${area.shortTitle}`} />
      <section
        id="pratica-relacionadas"
        title="Outras áreas de atuação relacionadas"
        className="split-band-white-tint scroll-mt-36 py-20"
      >
        <div
          id="pratica-relacionadas-container"
          title="Container de áreas relacionadas"
          className="container-fba"
        >
          <FadeInOnScroll id="pratica-relacionadas-animacao" title="Animação de áreas relacionadas">
            <div
              id="pratica-relacionadas-cabecalho"
              title="Cabeçalho de outras áreas relacionadas"
              className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
            >
              <div id="pratica-relacionadas-titulos" title="Outras áreas relacionadas">
                <p title="Atuação integrada" className="eyebrow text-fba-bronze">
                  Atuação integrada
                </p>
                <h2
                  title="Outras áreas relacionadas"
                  className="font-display mt-2 text-2xl font-bold text-fba-text sm:text-3xl"
                >
                  Outras áreas relacionadas
                </h2>
              </div>
              <Link
                href="/atuacao"
                title="Voltar para todas as áreas"
                className="link-underline inline-flex items-center gap-1.5 text-sm font-bold text-fba-bordo"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Voltar para todas as áreas
              </Link>
            </div>

            <div
              id="pratica-relacionadas-grade"
              title="Grade de áreas relacionadas"
              className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {otherAreas.map((other) => (
                <Link
                  key={other.slug}
                  href={`/atuacao/${other.slug}`}
                  title={`Conhecer ${other.title}`}
                  className="card-editorial card-editorial-lift group flex flex-col justify-between p-6"
                >
                  <div id={`pratica-relacionada-${other.slug}`} title={other.shortTitle}>
                    <p title={other.eyebrow} className="eyebrow text-fba-bronze">
                      {other.eyebrow}
                    </p>
                    <h3
                      title={other.shortTitle}
                      className="font-display mt-1.5 text-lg font-bold text-fba-text transition-colors duration-150 group-hover:text-fba-bordo"
                    >
                      {other.shortTitle}
                    </h3>
                  </div>
                  <span
                    title={`Conhecer ${other.shortTitle}`}
                    className="mt-5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-fba-bordo"
                  >
                    Conhecer
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      <CtaSection
        sectionId="pratica-cta"
        sectionTitle={`Chamada Final — Fale sobre ${area.shortTitle}`}
        preset="practice"
        eyebrow={`Fale sobre ${area.shortTitle}`}
        accentWord={area.shortTitle}
      />
    </>
  );
}
