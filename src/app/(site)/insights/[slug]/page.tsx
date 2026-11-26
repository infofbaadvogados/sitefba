import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { CtaSection } from "@/components/sections/CtaSection";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import {
  getInsightBySlug,
  getPublishedInsights,
} from "@/lib/content/insights";
import { getPracticeBySlug } from "@/lib/content/practices";
import { getSiteConfig } from "@/lib/content/site";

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
    return { title: "Insights" };
  }

  return {
    title: article.title,
    description: article.excerpt,
  };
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

  return (
    <>
      <article>
        <header
          id="artigo-hero"
          className="scroll-mt-24 bg-fba-bordo-deep py-16 lg:py-20"
        >
          <div className="container-fba">
            <FadeInOnScroll>
              <div>
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-fba-gold hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Voltar para Insights
                </Link>
              </div>

              <div className="mt-7 max-w-3xl">
                <p className="eyebrow text-fba-gold">{article.category}</p>
                <h1 className="font-display mt-3 text-[clamp(1.875rem,3.8vw,2.75rem)] font-bold leading-[1.16] text-white">
                  {article.title}
                </h1>
                <p className="mt-5 text-base leading-relaxed text-fba-text-inverse-muted">
                  {article.excerpt}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-5 text-xs text-fba-text-inverse-muted">
                  <span>Por {article.author}</span>
                  <span>•</span>
                  <span>{article.publishedAt}</span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>
              </div>
            </FadeInOnScroll>
          </div>
        </header>

        <section
          id="artigo-conteudo"
          className="scroll-mt-24 bg-white py-16 lg:py-20"
        >
          <div className="container-fba">
            <FadeInOnScroll>
              <div className="mx-auto max-w-3xl">
                {/* Resumo Executivo */}
                {article.keyTakeaways.length > 0 ? (
                  <div className="-[14px] bg-fba-surface-tint p-7 sm:p-8">
                    <p className="eyebrow text-fba-bordo">
                      Pontos-Chave desta Análise
                    </p>
                    <ul className="mt-4 space-y-3 text-sm leading-relaxed text-fba-text">
                      {article.keyTakeaways.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-fba-bordo"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {/* Corpo Editorial */}
                <div className="mt-12 space-y-10">
                  {article.sections.map((section) => (
                    <section key={section.heading}>
                      <h2 className="font-display text-2xl font-bold text-fba-text">
                        {section.heading}
                      </h2>
                      <div className="mt-4 space-y-4 text-base leading-[1.75] text-fba-text-muted">
                        {section.paragraphs.map((paragraph, idx) => (
                          <p key={`${section.heading}-${idx}`}>{paragraph}</p>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>

                {/* Área Relacionada */}
                {linkedPractice ? (
                  <div className="mt-14 bg-fba-bg p-7">
                    <p className="eyebrow text-fba-bronze">
                      Prática Relacionada
                    </p>
                    <h3 className="font-display mt-2 text-xl font-bold text-fba-text">
                      {linkedPractice.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-fba-text-muted">
                      {linkedPractice.summary}
                    </p>
                    <Link
                      href={`/atuacao/${linkedPractice.slug}`}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-fba-bordo hover:text-fba-bordo-hover"
                    >
                      Explorar página completa da área
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                ) : null}

                <p className="mt-10 border-t border-fba-border pt-6 text-xs leading-relaxed text-fba-text-muted">
                  {siteConfig.oabNotice}
                </p>
              </div>
            </FadeInOnScroll>
          </div>
        </section>
      </article>

      <CtaSection sectionId="artigo-cta" sectionTitle="CTA Final — Artigo" />
    </>
  );
}
