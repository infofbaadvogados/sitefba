import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { CtaSection } from "@/components/sections/CtaSection";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { HeroSlider } from "@/components/ui/HeroSlider";
import { HorizontalCarousel } from "@/components/ui/HorizontalCarousel";
import { PracticeCarousel } from "@/components/ui/PracticeCarousel";
import { getHomeContent } from "@/lib/content/home";
import { getPublishedInsights } from "@/lib/content/insights";
import { getAllPractices } from "@/lib/content/practices";
import { getLeadPartner } from "@/lib/content/team";

export const revalidate = 60;

export default async function HomePage() {
  const homeContent = getHomeContent();
  const practiceAreas = getAllPractices();
  const leadPartner = getLeadPartner();
  const insightArticles = await getPublishedInsights();

  const { methodSection, comparisonSection, insightsSection } = homeContent;

  return (
    <>
      {/* 1. Hero Editorial Interativo */}
      <HeroSlider />

      {/* 2. Signature 50/50 Color-Block Split Band */}
      <section
        id="home-temas-estrategicos"
        className="split-band-dark-light scroll-mt-24 pb-20 pt-8 lg:pb-24 lg:pt-12"
      >
        <div className="container-fba">
          <FadeInOnScroll>
            <PracticeCarousel areas={practiceAreas} />
          </FadeInOnScroll>
        </div>
      </section>

      {/* 3. Asymmetric 5/7 Split Band em Bordô FBA (#890D32) */}
      <section
        id="home-metodo-consultivo"
        className="relative scroll-mt-24 overflow-hidden bg-fba-bordo py-20 text-white lg:py-28"
      >
        <FbaWatermark
          variant="dark"
          className="absolute -left-24 bottom-0 w-[520px]"
        />
        <div className="container-fba relative z-10">
          <FadeInOnScroll>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="eyebrow text-fba-gold">{methodSection.eyebrow}</p>
                <h2 className="font-display mt-3 text-[clamp(2rem,3.5vw,2.75rem)] font-bold leading-[1.12] text-white">
                  {methodSection.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-fba-text-inverse-muted">
                  {methodSection.description}
                </p>
                <div className="mt-8">
                  <Link
                    href={methodSection.ctaHref}
                    className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-sm font-bold text-fba-bordo-deep transition-colors hover:bg-fba-surface-tint"
                  >
                    {methodSection.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="divide-y divide-white/20 border-y border-white/20 lg:col-span-7">
                {methodSection.rows.map((row) => (
                  <div
                    key={row.tag}
                    className="grid gap-4 py-6 sm:grid-cols-12 sm:items-start"
                  >
                    <div className="sm:col-span-3">
                      <span className="inline-block bg-fba-bordo-deep px-3 py-1 text-xs font-bold uppercase tracking-wider text-fba-gold">
                        {row.tag}
                      </span>
                    </div>
                    <div className="sm:col-span-9">
                      <p className="text-xs font-bold uppercase tracking-wider text-fba-gold">
                        {row.eyebrow}
                      </p>
                      <h3 className="font-display mt-1 text-xl font-bold text-white">
                        {row.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-fba-text-inverse-muted">
                        {row.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      {/* 4. Comparativo Editorial */}
      <section
        id="home-comparativo"
        className="scroll-mt-24 bg-white py-20 lg:py-28"
      >
        <div className="container-fba">
          <FadeInOnScroll>
            <SectionHeader
              eyebrow={comparisonSection.eyebrow}
              title={comparisonSection.title}
              description={comparisonSection.description}
            />

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <div className="-[14px] bg-white p-8 sm:p-10">
                <p className="eyebrow text-fba-text-muted">
                  {comparisonSection.traditional.eyebrow}
                </p>
                <h3 className="font-display mt-2 text-2xl font-bold text-fba-text">
                  {comparisonSection.traditional.title}
                </h3>
                <ul className="mt-7 space-y-5 text-sm leading-relaxed text-fba-text-muted">
                  {comparisonSection.traditional.items.map((item) => (
                    <li key={item.label}>
                      <strong className="text-fba-text">{item.label}</strong>{" "}
                      {item.text}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between bg-fba-surface-tint p-8 sm:p-10">
                <div>
                  <p className="eyebrow text-fba-bordo">
                    {comparisonSection.structured.eyebrow}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-bold text-fba-bordo">
                    {comparisonSection.structured.title}
                  </h3>
                  <ul className="mt-7 space-y-5 text-sm leading-relaxed text-fba-text">
                    {comparisonSection.structured.items.map((item) => (
                      <li key={item.label} className="flex items-start gap-3">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-fba-bordo"
                          aria-hidden="true"
                        />
                        <span>
                          <strong>{item.label}</strong> {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      {/* 5. Carrossel Horizontal de Insights */}
      <section
        id="home-insights"
        className="scroll-mt-24 bg-fba-bg py-20 lg:py-28"
      >
        <div className="container-fba">
          <FadeInOnScroll>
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
        <section
          id="home-lideranca"
          className="scroll-mt-24 bg-white py-20 lg:py-28"
        >
          <div className="container-fba">
            <FadeInOnScroll>
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-4">
                  <div className="overflow-hidden bg-fba-bg">
                    <Image
                      src={leadPartner.image}
                      alt={leadPartner.name}
                      width={480}
                      height={560}
                      className="aspect-[4/4.6] w-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <p className="eyebrow text-fba-bronze">
                    {leadPartner.eyebrow}
                  </p>
                  <h2 className="font-display mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-bold text-fba-text">
                    {leadPartner.name}
                  </h2>
                  <p className="mt-1.5 text-sm font-bold uppercase tracking-wider text-fba-bordo">
                    {leadPartner.role}
                  </p>
                  {leadPartner.bio.map((paragraph, idx) => (
                    <p
                      key={paragraph}
                      className={`${idx === 0 ? "mt-5" : "mt-4"} text-base leading-relaxed text-fba-text-muted`}
                    >
                      {paragraph}
                    </p>
                  ))}

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href="/equipe"
                      className="inline-flex items-center gap-2 bg-fba-bordo px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-fba-bordo-hover"
                    >
                      Ver perfil completo e estrutura
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={`mailto:${leadPartner.email}`}
                      className="inline-flex items-center gap-2 bg-fba-bg px-6 py-3.5 text-sm font-medium text-fba-text transition-colors hover:border-fba-bordo/40 hover:text-fba-bordo"
                    >
                      {leadPartner.email}
                    </a>
                  </div>
                </div>
              </div>
            </FadeInOnScroll>
          </div>
        </section>
      ) : null}

      {/* 7. Fechamento Editorial Bicolor */}
      <CtaSection
        sectionId="home-cta"
        sectionTitle="CTA Final — Home"
        preset="home"
      />
    </>
  );
}
