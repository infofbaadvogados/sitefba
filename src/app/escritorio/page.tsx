import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { CtaSection } from "@/components/sections/CtaSection";
import { QuoteBlock } from "@/components/sections/QuoteBlock";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { siteConfig } from "@/data/site";
import { advisoryPillars } from "@/data/team";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";

export const metadata: Metadata = {
  title: "O Escritório",
  description:
    "Conheça a FBA Advogados: escritório boutique na Avenida Paulista focado em Direito Societário, Empresarial, Holdings Familiares e Governança.",
};

const values = [
  {
    number: "01",
    title: "Rigor Técnico",
    description:
      "Cada estrutura societária, acordo ou planejamento sucessório é fundamentado na legislação vigente, jurisprudência atualizada e leitura econômica real.",
  },
  {
    number: "02",
    title: "Discrição Absoluta",
    description:
      "Assuntos patrimoniais e familiares exigem ambiente sigiloso, linguagem sóbria e proteção rigorosa de informações estratégicas.",
  },
  {
    number: "03",
    title: "Visão de Longo Prazo",
    description:
      "Não buscamos atalhos de curto prazo. Projetamos soluções jurídicas sustentáveis para resistir a auditorias, ciclos de mercado e transições geracionais.",
  },
  {
    number: "04",
    title: "Proximidade com os Sócios",
    description:
      "Atuação boutique com interlocução direta entre clientes, fundadores, conselheiros e a liderança técnica do escritório.",
  },
];

export default function EscritorioPage() {
  return (
    <>
      <section
        id="escritorio-hero"
        className="relative scroll-mt-24 overflow-hidden bg-fba-bordo-deep py-20 lg:py-24"
      >
        <FbaWatermark
          variant="dark"
          className="absolute -right-28 top-1/2 w-[560px] -translate-y-1/2"
        />
        <div className="container-fba relative z-10">
<FadeInOnScroll>
          <p className="eyebrow text-fba-gold">O Escritório</p>
          <h1 className="font-display mt-3 max-w-3xl text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.15] text-white">
            Advocacia boutique orientada à continuidade empresarial e
            patrimonial
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-fba-text-inverse-muted">
            Sediada na Avenida Paulista, em São Paulo, a FBA Advogados reúne
            profundidade em Direito Societário, Empresarial e Planejamento
            Patrimonial para assessorar empresários, sócios e famílias em
            decisões estruturais.
          </p>
        </FadeInOnScroll>
</div>
      </section>

      <section
        id="escritorio-proposito"
        className="scroll-mt-24 bg-white py-20 lg:py-24"
      >
        <div className="container-fba">
<FadeInOnScroll>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Propósito Estratégico"
                title="Unimos precisão societária e sensibilidade para o legado familiar"
              />
            </div>
            <div className="space-y-5 text-base leading-relaxed text-fba-text-muted lg:col-span-7">
              <p>
                Empresas familiares e sociedades fechadas enfrentam um desafio
                singular: decisões jurídicas sobre capital, contratos e sucessão
                impactam ao mesmo tempo a performance operacional do negócio e a
                harmonia entre sócios e herdeiros.
              </p>
              <p>
                A FBA Advogados nasceu para atuar exatamente nessa interseção.
                Em vez de entregar minutas padronizadas, conduzimos diagnósticos
                individualizados que conectam o Contrato Social, o Acordo de
                Sócios, a estrutura de Holding Familiar, o Protocolo Familiar e
                a eficiência tributária lícita.
              </p>
              <div className="-[12px] bg-fba-surface-tint p-6">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-fba-bordo"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-fba-bordo">
                      Sede Institucional
                    </p>
                    <p className="mt-1 text-sm text-fba-text">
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

      <section
        id="escritorio-modelo"
        className="scroll-mt-24 bg-fba-bg py-20 lg:py-24"
      >
        <div className="container-fba">
<FadeInOnScroll>
          <SectionHeader
            eyebrow="Modelo de Atuação"
            title="Como conduzimos cada projeto"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {advisoryPillars.map((pillar) => (
              <div key={pillar.title} className="-[12px] bg-white p-8">
                <div className="h-0.5 w-12 bg-fba-bordo" aria-hidden="true" />
                <h3 className="font-display mt-5 text-xl font-bold text-fba-text">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fba-text-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </FadeInOnScroll>
</div>
      </section>

      <section
        id="escritorio-principios"
        className="scroll-mt-24 bg-white py-20 lg:py-24"
      >
        <div className="container-fba">
<FadeInOnScroll>
          <SectionHeader
            eyebrow="Princípios"
            title="Pilares que sustentam nossa prática"
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {values.map((val, idx) => (
              <div key={val.number} className="flex items-start gap-5">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center text-sm font-bold text-white ${
                    idx % 2 === 0 ? "bg-fba-bordo" : "bg-fba-bronze"
                  }`}
                >
                  {val.number}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-fba-text">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fba-text-muted">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <QuoteBlock
              eyebrow="Visão de Futuro"
              text="Proteger hoje o patrimônio construído para que a família siga unida e os negócios prosperem com solidez nas próximas décadas."
              attribution="FBA Advogados"
            />
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/atuacao"
              className="inline-flex items-center gap-2 bg-fba-bordo px-6 py-3 text-sm font-bold text-white hover:bg-fba-bordo-hover"
            >
              Conhecer nossas áreas de atuação
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/equipe"
              className="inline-flex items-center gap-2 bg-fba-bg px-6 py-3 text-sm font-bold text-fba-text hover:border-fba-bordo/40 hover:text-fba-bordo"
            >
              Conhecer a liderança
            </Link>
          </div>
        </FadeInOnScroll>
</div>
      </section>

      <CtaSection
        sectionId="escritorio-cta"
        sectionTitle="CTA Final — O Escritório"
      />
    </>
  );
}
