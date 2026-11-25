import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { CtaSection } from "@/components/sections/CtaSection";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { HorizontalCarousel } from "@/components/ui/HorizontalCarousel";
import { PracticeIcon } from "@/components/ui/PracticeIcon";
import { ServiceAccordion } from "@/components/ui/ServiceAccordion";
import { getInsightsByPractice, insightArticles } from "@/data/insights";
import { getPracticeBySlug, practiceAreas } from "@/data/practices";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";

interface PracticePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return practiceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: PracticePageProps): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeBySlug(slug);

  if (!area) {
    return { title: "Área de Atuação" };
  }

  return {
    title: area.title,
    description: area.heroDescription,
  };
}

export default async function PracticeDetailPage({
  params,
}: PracticePageProps) {
  const { slug } = await params;
  const area = getPracticeBySlug(slug);

  if (!area) {
    notFound();
  }

  const practiceInsights = getInsightsByPractice(area.slug);
  const carouselInsights =
    practiceInsights.length >= 2 ? practiceInsights : insightArticles;
  const otherAreas = practiceAreas.filter((item) => item.slug !== area.slug);

  const serviceAccordionItems = area.deliverables.map((item) => ({
    title: item.title,
    content: item.description,
  }));

  const faqAccordionItems = area.faqs.map((faq) => ({
    title: faq.question,
    content: faq.answer,
  }));

  return (
    <>
      {/* 1. Hero Split Assimétrico (50/50 estilo Noerr Expertise em #240811) */}
      <section
        id="pratica-hero"
        data-section-title={`Hero — ${area.shortTitle}`}
        className="relative scroll-mt-24 overflow-hidden bg-fba-bordo-deep py-16 lg:py-24"
      >
        <FbaWatermark
          variant="dark"
          className="absolute -right-28 top-1/2 w-[580px] -translate-y-1/2"
        />
        <div className="container-fba relative z-10">
<FadeInOnScroll>
          {/* Breadcrumb */}
          <nav
            aria-label="Navegação estrutural"
            className="flex flex-wrap items-center gap-2 text-xs text-fba-text-inverse-muted"
          >
            <Link href="/" className="hover:text-white">
              Início
            </Link>
            <ChevronRight
              className="h-3.5 w-3.5 opacity-60"
              aria-hidden="true"
            />
            <Link href="/atuacao" className="hover:text-white">
              Áreas de Atuação
            </Link>
            <ChevronRight
              className="h-3.5 w-3.5 opacity-60"
              aria-hidden="true"
            />
            <span className="text-fba-gold">{area.shortTitle}</span>
          </nav>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4">
                <p className="eyebrow text-fba-gold">{area.eyebrow}</p>
              </div>
              <h1 className="font-display mt-5 text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.12] text-white">
                {area.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-fba-text-inverse-muted sm:text-lg">
                {area.heroDescription}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contato"
                  className="inline-flex items-center gap-2 bg-fba-bordo px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-fba-bordo-hover"
                >
                  Agendar Diagnóstico nesta Área
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#servicos"
                  className="inline-flex items-center gap-2 border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-fba-gold hover:text-fba-gold"
                >
                  Ver Escopo de Serviços
                </a>
              </div>
            </div>

            {/* Painel Editorial de Navegação Rápida na Página */}
            <div className="lg:col-span-5">
              <div className="-[12px] border border-white/15 bg-white/[0.04] p-7 backdrop-blur-sm">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <span className="eyebrow text-fba-gold">
                    Neste Aprofundamento
                  </span>
                  <PracticeIcon
                    name={area.icon}
                    className="h-5 w-5 text-fba-gold"
                  />
                </div>
                <ul className="mt-5 space-y-3 text-sm text-fba-text-inverse-muted">
                  <li>
                    <a
                      href="#servicos"
                      className="link-underline hover:text-white"
                    >
                      01. Escopo Técnico e Entregáveis (
                      {area.deliverables.length})
                    </a>
                  </li>
                  <li>
                    <a
                      href="#comparativo"
                      className="link-underline hover:text-white"
                    >
                      02. {area.comparison.eyebrow}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#metodologia"
                      className="link-underline hover:text-white"
                    >
                      03. Metodologia de Implantação em 4 Etapas
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="link-underline hover:text-white">
                      04. Perguntas Frequentes Técnicas
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </FadeInOnScroll>
</div>
      </section>

      {/* 2. Faixa de Prova / Destaques (3 colunas em #240811 com linha superior sutil) */}
      <section
        id="pratica-destaques"
        className="scroll-mt-24 border-t border-white/10 bg-fba-bordo-deep py-14 text-white"
      >
        <div className="container-fba">
<FadeInOnScroll>
          <div className="grid gap-8 md:grid-cols-3">
            {area.highlights.map((item) => (
              <div
                key={item.label}
                className="border-l-2 border-fba-gold/70 pl-6"
              >
                <p className="eyebrow text-fba-gold">{item.label}</p>
                <p className="font-display mt-2 text-3xl font-bold text-white">
                  {item.value}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-fba-text-inverse-muted">
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        </FadeInOnScroll>
</div>
      </section>

      {/* 3. Miolo Centralizado — Editorial + Accordions "Nossos Serviços" */}
      <section id="servicos" className="scroll-mt-24 bg-white py-20 lg:py-28">
        <div className="container-fba">
<FadeInOnScroll>
          <div className="mx-auto max-w-4xl">
            <SectionHeader
              eyebrow="Contexto Jurídico"
              title={area.contextTitle}
            />
            <div className="mt-6 space-y-5 text-base leading-relaxed text-fba-text-muted">
              {area.contextParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-14">
              <p className="eyebrow text-fba-bronze">
                Nossos Serviços nesta Prática
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold text-fba-text sm:text-3xl">
                Escopo Técnico Detalhado
              </h2>
              <p className="mt-2 text-sm text-fba-text-muted">
                Clique em cada frente abaixo para visualizar como estruturamos
                os entregáveis jurídicos.
              </p>
              <div className="mt-7">
                <ServiceAccordion
                  items={serviceAccordionItems}
                  defaultOpenIndex={0}
                />
              </div>
            </div>
          </div>
        </FadeInOnScroll>
</div>
      </section>

      {/* 4. Faixa Full-Bleed de Citação Editorial (#890D32) */}
      <section
        id="pratica-citacao"
        className="scroll-mt-24 bg-fba-bordo py-16 text-white lg:py-20"
      >
        <div className="container-fba">
<FadeInOnScroll>
          <div className="max-w-4xl">
            <p className="eyebrow text-fba-gold">{area.quote.eyebrow}</p>
            <blockquote className="font-display mt-5 text-[clamp(1.5rem,3vw,2.25rem)] italic leading-[1.35] text-white">
              “{area.quote.text}”
            </blockquote>
            <div className="mt-7 h-0.5 w-12 bg-fba-gold" aria-hidden="true" />
            <p className="mt-4 text-sm text-fba-text-inverse-muted">
              {area.quote.attribution}
            </p>
          </div>
        </FadeInOnScroll>
</div>
      </section>

      {/* 5. Tabela Comparativa Institucional (#comparativo) */}
      <section
        id="comparativo"
        className="scroll-mt-24 bg-fba-bg py-20 lg:py-24"
      >
        <div className="container-fba">
<FadeInOnScroll>
          <SectionHeader
            eyebrow={area.comparison.eyebrow}
            title={area.comparison.title}
          />

          <div className="mt-10 overflow-x-auto bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-fba-bordo text-white">
                  <th className="px-6 py-4 font-bold">Critério</th>
                  <th className="px-6 py-4 font-bold">
                    {area.comparison.leftHeader}
                  </th>
                  <th className="px-6 py-4 font-bold">
                    {area.comparison.rightHeader}
                  </th>
                </tr>
              </thead>
              <tbody>
                {area.comparison.rows.map((row, idx) => (
                  <tr
                    key={row.criterion}
                    className={idx % 2 === 0 ? "bg-white" : "bg-fba-bg"}
                  >
                    <td className="border-t border-fba-border px-6 py-4 font-bold text-fba-text">
                      {row.criterion}
                    </td>
                    <td className="border-t border-fba-border px-6 py-4 leading-relaxed text-fba-text-muted">
                      {row.traditional}
                    </td>
                    <td className="border-t border-fba-border px-6 py-4 leading-relaxed text-fba-text">
                      <span className="font-bold text-fba-bordo">• </span>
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

      {/* 6. Metodologia em 4 Etapas (#metodologia) + FAQ Expansível (#faq) */}
      <section
        id="metodologia"
        className="scroll-mt-24 bg-white py-20 lg:py-24"
      >
        <div className="container-fba">
<FadeInOnScroll>
          <SectionHeader
            eyebrow="Plano de Execução"
            title="Metodologia de Implantação"
            description="Fluxo estruturado do levantamento patrimonial à assinatura final e acompanhamento contínuo."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {area.methodology.map((step, idx) => (
              <div
                key={step.number}
                className="flex items-start gap-5 bg-fba-bg p-7"
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center text-sm font-bold text-white ${
                    idx % 2 === 0 ? "bg-fba-bordo" : "bg-fba-bronze"
                  }`}
                >
                  {step.number}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-fba-text">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fba-text-muted">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div id="faq" className="mt-20 scroll-mt-24">
            <SectionHeader
              eyebrow="Dúvidas Recorrentes"
              title="Perguntas Frequentes"
            />
            <div className="mt-8 max-w-4xl">
              <ServiceAccordion
                items={faqAccordionItems}
                defaultOpenIndex={0}
              />
            </div>
          </div>
        </FadeInOnScroll>
</div>
      </section>

      {/* 7. Carrossel de Insights Filtrados (em #890D32 estilo Noerr!) */}
      <section
        id="pratica-insights"
        className="scroll-mt-24 bg-fba-bordo py-20"
      >
        <div className="container-fba">
<FadeInOnScroll>
          <HorizontalCarousel
            eyebrow="Leitura Recomendada"
            title="Insights Relacionados"
            viewAllHref="/insights"
            viewAllLabel="Ver todos os insights"
            articles={carouselInsights}
            variant="bordo"
          />
        </FadeInOnScroll>
</div>
      </section>

      {/* 8. Related Practices Split Band (estilo Topics da Noerr) */}
      <section
        id="pratica-relacionadas"
        className="split-band-white-tint scroll-mt-24 py-20"
      >
        <div className="container-fba">
<FadeInOnScroll>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-fba-bronze">Atuação Integrada</p>
              <h2 className="font-display mt-2 text-2xl font-bold text-fba-text sm:text-3xl">
                Outras Áreas Relacionadas
              </h2>
            </div>
            <Link
              href="/atuacao"
              className="link-underline inline-flex items-center gap-1.5 text-sm font-bold text-fba-bordo"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Voltar para todas as áreas
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {otherAreas.map((other) => (
              <Link
                key={other.slug}
                href={`/atuacao/${other.slug}`}
                className="group flex flex-col justify-between bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-fba-bordo"
              >
                <div>
                  <p className="eyebrow text-fba-bronze">{other.eyebrow}</p>
                  <h3 className="font-display mt-1.5 text-lg font-bold text-fba-text group-hover:text-fba-bordo">
                    {other.shortTitle}
                  </h3>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-fba-bordo">
                  Explorar
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </FadeInOnScroll>
</div>
      </section>

      <CtaSection
        sectionId="pratica-cta"
        sectionTitle={`CTA Final — ${area.shortTitle}`}
        eyebrow={`Consulta em ${area.shortTitle}`}
        accentWord={area.shortTitle}
        title="com segurança jurídica sob medida."
        description="Conduzimos reuniões reservadas para analisar o cenário societário, familiar e tributário antes de propor qualquer modelagem."
      />
    </>
  );
}
