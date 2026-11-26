import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { CtaSection } from "@/components/sections/CtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionComment } from "@/components/seo/SectionComment";
import { CopyLinkButton } from "@/components/ui/CopyLinkButton";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { ReadingProgressBar } from "@/components/ui/ReadingProgressBar";
import {
  SectionScrollSpy,
  type ScrollSpySection,
} from "@/components/ui/SectionScrollSpy";
import {
  getInsightBySlug,
  getPublishedInsights,
} from "@/lib/content/insights";
import { slugifyInsight, toIsoDate } from "@/lib/content/insights-utils";
import { getPracticeBySlug } from "@/lib/content/practices";
import { getSiteConfig } from "@/lib/content/site";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildMetadata,
  getSchemaIds,
} from "@/lib/seo";

export const dynamicParams = true;
export const revalidate = 60;

interface InsightDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = await getPublishedInsights();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: InsightDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getInsightBySlug(slug);

  if (!article) {
    return { title: "Artigos" };
  }

  const publishedTime =
    toIsoDate(article.publishedAt) ?? toIsoDate(article.createdAt);
  const modifiedTime = toIsoDate(article.updatedAt) ?? publishedTime;

  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    type: "article",
    publishedTime,
    modifiedTime,
    authors: [article.author],
    section: article.category,
    keywords: [
      article.category,
      ...article.sections.map((s) => s.heading).slice(0, 3),
      "FBA Advogados",
      "São Paulo",
    ],
  });
}

export default async function InsightDetailPage({
  params,
}: InsightDetailProps) {
  const { slug } = await params;
  const article = await getInsightBySlug(slug);

  if (!article) {
    notFound();
  }

  const linkedPractice = getPracticeBySlug(article.practiceSlug);
  const siteConfig = getSiteConfig();
  const schemaIds = getSchemaIds();
  const articleUrl = absoluteUrl(`/insights/${article.slug}`);
  const isoPublished =
    toIsoDate(article.publishedAt) ?? toIsoDate(article.createdAt);
  const isoModified = toIsoDate(article.updatedAt) ?? isoPublished;

  const indexedSections = article.sections.map((section, idx) => ({
    ...section,
    anchorId: `secao-${idx + 1}-${slugifyInsight(section.heading).slice(0, 32)}`,
    number: String(idx + 1).padStart(2, "0"),
  }));

  const spyItems: ScrollSpySection[] = indexedSections.map((sec) => ({
    id: sec.anchorId,
    number: sec.number,
    label:
      sec.heading.length > 36
        ? `${sec.heading.slice(0, 36).trim()}…`
        : sec.heading,
  }));

  const articleJsonLd: Record<string, unknown>[] = [
    buildBreadcrumbJsonLd([
      { name: "Início", path: "/" },
      { name: "Artigos", path: "/insights" },
      { name: article.title, path: `/insights/${article.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${articleUrl}#article`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": articleUrl,
      },
      headline: article.title,
      description: article.excerpt,
      ...(article.keyTakeaways.length > 0
        ? { abstract: article.keyTakeaways.join(" ") }
        : {}),
      articleSection: article.category,
      inLanguage: "pt-BR",
      ...(isoPublished ? { datePublished: isoPublished } : {}),
      ...(isoModified ? { dateModified: isoModified } : {}),
      image: [absoluteUrl("/opengraph-image")],
      author: {
        "@type": "Person",
        "@id": schemaIds.founder,
        name: article.author,
        url: absoluteUrl("/equipe"),
      },
      publisher: {
        "@id": schemaIds.organization,
      },
      ...(linkedPractice
        ? {
            about: {
              "@type": "Service",
              name: linkedPractice.title,
              url: absoluteUrl(`/atuacao/${linkedPractice.slug}`),
            },
          }
        : {}),
    },
  ];

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <ReadingProgressBar />

      <SectionComment title={`Artigo — ${article.title}`} />
      <article id="artigo-pagina" title={article.title}>
        <SectionComment title={`Cabeçalho do Artigo — ${article.title}`} />
        <header
          id="artigo-hero"
          title={`Cabeçalho do artigo: ${article.title}`}
          className="surface-grain scroll-mt-24 bg-fba-bordo-deep py-16 lg:py-20"
        >
          <div
            id="artigo-hero-container"
            title="Container do cabeçalho do artigo"
            className="container-fba"
          >
            <div
              id="artigo-hero-topo"
              title="Navegação de retorno e compartilhamento"
              className="flex flex-wrap items-center justify-between gap-4"
            >
              <Link
                href="/insights"
                title="Voltar para a lista de artigos"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-fba-gold transition-colors duration-150 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Voltar para Artigos
              </Link>
              <CopyLinkButton />
            </div>

            <div
              id="artigo-hero-titulos"
              title={article.title}
              className="mt-7 max-w-3xl"
            >
              <p title={article.category} className="eyebrow text-fba-gold">
                {article.category}
              </p>
              <h1
                title={article.title}
                className="font-display mt-3 text-[clamp(2rem,4vw,3rem)] font-normal leading-[1.12] tracking-[-0.02em] text-white"
              >
                {article.title}
              </h1>
              <p
                title={article.excerpt}
                className="mt-5 text-base leading-relaxed text-fba-text-inverse-muted"
              >
                {article.excerpt}
              </p>
              <div
                id="artigo-metadados"
                title="Autoria, data e tempo de leitura"
                className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-5 text-xs text-fba-text-inverse-muted"
              >
                <span title={`Autora: ${article.author}`}>
                  Por{" "}
                  <Link
                    href="/equipe"
                    title={`Ver perfil de ${article.author}`}
                    className="underline-offset-4 hover:text-white hover:underline"
                  >
                    {article.author}
                  </Link>
                </span>
                <span title="Separador">•</span>
                {isoPublished ? (
                  <time dateTime={isoPublished} title={`Publicado em ${article.publishedAt}`}>
                    {article.publishedAt}
                  </time>
                ) : (
                  <span title={article.publishedAt}>{article.publishedAt}</span>
                )}
                <span title="Separador">•</span>
                <span title={article.readTime}>{article.readTime}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Navegação sticky entre seções do artigo */}
        <SectionComment title="Índice das Seções do Artigo" />
        <SectionScrollSpy
          id="artigo-indice"
          sections={spyItems}
          ariaLabel="Seções deste artigo"
        />

        <SectionComment title="Corpo Editorial do Artigo" />
        <section
          id="artigo-conteudo"
          title="Texto completo do artigo"
          className="scroll-mt-36 bg-white py-16 lg:py-20"
        >
          <div
            id="artigo-conteudo-container"
            title="Container do texto do artigo"
            className="container-fba"
          >
            <FadeInOnScroll id="artigo-conteudo-animacao" title="Animação do artigo">
              <div
                id="artigo-miolo"
                title="Coluna principal de leitura"
                className="mx-auto max-w-3xl"
              >
                {/* Resumo Executivo */}
                {article.keyTakeaways.length > 0 ? (
                  <div
                    id="artigo-resumo-executivo"
                    title="Em resumo: o que você precisa saber"
                    className="border border-fba-bordo/15 border-l-2 border-l-fba-bordo bg-fba-surface-tint p-7 sm:p-8"
                  >
                    <p
                      title="Em resumo: o que você precisa saber"
                      className="eyebrow text-fba-bordo"
                    >
                      Em resumo: o que você precisa saber
                    </p>
                    <ul
                      title="Principais conclusões do artigo"
                      className="mt-4 space-y-3 text-sm leading-relaxed text-fba-text"
                    >
                      {article.keyTakeaways.map((point) => (
                        <li
                          key={point}
                          title={point}
                          className="flex items-start gap-2.5"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-fba-bordo"
                            aria-hidden="true"
                          />
                          <span title={point}>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {/* Corpo Editorial */}
                <div
                  id="artigo-secoes"
                  title="Seções do artigo"
                  className="mt-12 space-y-12"
                >
                  {indexedSections.map((section) => (
                    <section
                      key={section.anchorId}
                      id={section.anchorId}
                      title={`Parte ${section.number}: ${section.heading}`}
                      className="scroll-mt-36"
                    >
                      <p title={`Parte ${section.number}`} className="eyebrow text-fba-bronze">
                        Parte {section.number}
                      </p>
                      <h2
                        title={section.heading}
                        className="font-display mt-1.5 text-2xl font-bold text-fba-text"
                      >
                        {section.heading}
                      </h2>
                      <div
                        id={`${section.anchorId}-paragrafos`}
                        title={section.heading}
                        className="mt-4 space-y-4 text-base leading-[1.78] text-fba-text-muted"
                      >
                        {section.paragraphs.map((paragraph, idx) => (
                          <p
                            key={`${section.anchorId}-${idx}`}
                            title={`${section.heading} — parágrafo ${idx + 1}`}
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>

                {/* Área Relacionada */}
                {linkedPractice ? (
                  <div
                    id="artigo-area-relacionada"
                    title={`Área relacionada: ${linkedPractice.title}`}
                    className="card-editorial mt-14 bg-fba-bg p-7"
                  >
                    <p title="Área relacionada a este tema" className="eyebrow text-fba-bronze">
                      Área relacionada a este tema
                    </p>
                    <h3
                      title={linkedPractice.title}
                      className="font-display mt-2 text-xl font-bold text-fba-text"
                    >
                      {linkedPractice.title}
                    </h3>
                    <p
                      title={linkedPractice.summary}
                      className="mt-2 text-sm leading-relaxed text-fba-text-muted"
                    >
                      {linkedPractice.summary}
                    </p>
                    <Link
                      href={`/atuacao/${linkedPractice.slug}`}
                      title={`Ver como atuamos em ${linkedPractice.shortTitle}`}
                      className="group mt-4 inline-flex items-center gap-2 text-sm font-bold text-fba-bordo hover:text-fba-bordo-hover"
                    >
                      Ver como atuamos nesta área
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                ) : null}

                <p
                  title="Aviso informativo OAB"
                  className="mt-10 border-t border-fba-border pt-6 text-xs leading-relaxed text-fba-text-muted"
                >
                  {siteConfig.oabNotice}
                </p>
              </div>
            </FadeInOnScroll>
          </div>
        </section>
      </article>

      <CtaSection
        sectionId="artigo-cta"
        sectionTitle="Chamada Final — Agendar Reunião (Artigo)"
      />
    </>
  );
}
