import type { Metadata } from "next";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { CtaSection } from "@/components/sections/CtaSection";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { PracticeCard } from "@/components/ui/PracticeCard";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { getAllPractices } from "@/lib/content/practices";

export const metadata: Metadata = {
  title: "Áreas de Atuação",
  description:
    "Conheça em profundidade as áreas de atuação da FBA Advogados: Holding Familiar, Direito Societário, Governança Corporativa, Planejamento Sucessório e M&A.",
};

export default function AtuacaoPage() {
  const practiceAreas = getAllPractices();
  return (
    <>
      <section
        id="atuacao-hero"
        className="relative scroll-mt-24 overflow-hidden bg-fba-bordo-deep py-20 lg:py-24"
      >
        <FbaWatermark
          variant="dark"
          className="absolute -right-28 top-1/2 w-[560px] -translate-y-1/2"
        />
        <div className="container-fba relative z-10">
<FadeInOnScroll>
          <p className="eyebrow text-fba-gold">Especialidades Jurídicas</p>
          <h1 className="font-display mt-3 max-w-3xl text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.15] text-white">
            Áreas de Atuação
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-fba-text-inverse-muted">
            Selecione uma frente específica abaixo para explorar em profundidade
            o escopo técnico, comparativos jurídicos, metodologia em etapas e
            perguntas frequentes de cada prática.
          </p>
        </FadeInOnScroll>
</div>
      </section>

      <section
        id="atuacao-grid"
        className="relative scroll-mt-24 overflow-hidden bg-fba-bg py-20 lg:py-24"
      >
        <FbaWatermark
          variant="light"
          className="absolute -right-24 top-12 w-[540px]"
        />
        <div className="container-fba relative z-10">
<FadeInOnScroll>
          <SectionHeader
            eyebrow="Práticas Integradas"
            title="Cinco frentes complementares para empresas e famílias"
            description="Nossas áreas dialogam entre si para evitar lacunas entre o contrato da empresa, o patrimônio pessoal dos sócios e o planejamento das próximas gerações."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {practiceAreas.map((area) => (
              <PracticeCard key={area.slug} area={area} />
            ))}
          </div>
        </FadeInOnScroll>
</div>
      </section>

      <CtaSection
        sectionId="atuacao-cta"
        sectionTitle="CTA Final — Áreas de Atuação"
      />
    </>
  );
}
