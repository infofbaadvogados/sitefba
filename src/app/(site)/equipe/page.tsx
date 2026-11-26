import type { Metadata } from "next";
import Image from "next/image";
import { Check, Mail, Phone } from "lucide-react";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { CtaSection } from "@/components/sections/CtaSection";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { getAdvisoryPillars } from "@/lib/content/firm";
import { getTeamMembers } from "@/lib/content/team";

export const metadata: Metadata = {
  title: "Sócios e Equipe",
  description:
    "Conheça a liderança técnica da FBA Advogados em Direito Societário, Empresarial e Estruturação Patrimonial.",
};

export default function EquipePage() {
  const teamMembers = getTeamMembers();
  const advisoryPillars = getAdvisoryPillars();
  return (
    <>
      <section
        id="equipe-hero"
        className="relative scroll-mt-24 overflow-hidden bg-fba-bordo-deep py-20 lg:py-24"
      >
        <FbaWatermark
          variant="dark"
          className="absolute -right-28 top-1/2 w-[560px] -translate-y-1/2"
        />
        <div className="container-fba relative z-10">
<FadeInOnScroll>
          <p className="eyebrow text-fba-gold">Liderança & Senioridade</p>
          <h1 className="font-display mt-3 max-w-3xl text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.15] text-white">
            Sócios e Estrutura Consultiva
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-fba-text-inverse-muted">
            Atendimento liderado diretamente por especialistas em Direito
            Societário, Empresarial e Planejamento Patrimonial, com foco em
            relacionamento de longo prazo.
          </p>
        </FadeInOnScroll>
</div>
      </section>

      <section
        id="equipe-lideranca"
        className="scroll-mt-24 bg-white py-20 lg:py-24"
      >
        <div className="container-fba space-y-16">
<FadeInOnScroll>
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="grid items-start gap-10 bg-fba-bg p-7 sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <div className="overflow-hidden bg-white">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={460}
                    height={520}
                    priority
                    className="aspect-[4/4.6] w-full object-cover object-top"
                  />
                </div>
                <div className="mt-5 space-y-2.5 bg-fba-bordo p-5 text-sm text-white">
                  <a
                    href={`mailto:${member.email}`}
                    className="flex items-center gap-2.5 hover:text-fba-gold"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-fba-gold"
                      aria-hidden="true"
                    />
                    <span className="break-all">{member.email}</span>
                  </a>
                  <div className="border-t border-fba-divider-dark" />
                  <a
                    href={member.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 hover:text-fba-gold"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-fba-gold"
                      aria-hidden="true"
                    />
                    <span>{member.phone}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="eyebrow text-fba-bronze">{member.eyebrow}</p>
                <h2 className="font-display mt-2 text-3xl font-bold text-fba-text">
                  {member.name}
                </h2>
                <p className="mt-1 text-sm font-bold uppercase tracking-wider text-fba-bordo">
                  {member.role}
                </p>

                <div className="mt-6 space-y-4 text-base leading-relaxed text-fba-text-muted">
                  {member.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 border-t border-fba-border pt-6">
                  <p className="eyebrow text-fba-bronze">
                    Frentes de Especialização
                  </p>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {member.focusAreas.map((focus) => (
                      <li
                        key={focus}
                        className="flex items-start gap-2.5 text-sm text-fba-text"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-fba-bordo"
                          aria-hidden="true"
                        />
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </FadeInOnScroll>
</div>
      </section>

      <section
        id="equipe-mesa-multidisciplinar"
        className="scroll-mt-24 bg-fba-bg py-20"
      >
        <div className="container-fba">
<FadeInOnScroll>
          <SectionHeader
            eyebrow="Atuação Coordenada"
            title="Mesa multidisciplinar para projetos complexos"
            description="Quando a estrutura demanda frentes tributárias, contábeis, imobiliárias ou internacionais específicas, coordenamos especialistas parceiros sob ponto único de governança jurídica."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {advisoryPillars.map((pillar) => (
              <div key={pillar.title} className="-[12px] bg-white p-7">
                <h3 className="font-display text-lg font-bold text-fba-bordo">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-fba-text-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </FadeInOnScroll>
</div>
      </section>

      <CtaSection sectionId="equipe-cta" sectionTitle="CTA Final — Equipe" />
    </>
  );
}
