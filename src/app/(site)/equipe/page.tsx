import type { Metadata } from "next";
import Image from "next/image";
import { Check, Mail, Phone } from "lucide-react";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { CtaSection } from "@/components/sections/CtaSection";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionComment } from "@/components/seo/SectionComment";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { getAdvisoryPillars } from "@/lib/content/firm";
import { getSiteConfig } from "@/lib/content/site";
import { getTeamMembers } from "@/lib/content/team";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildMetadata,
  getSchemaIds,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Sócios e Equipe | Ana Carolina de Freitas Barbosa",
  description:
    "Conheça Ana Carolina de Freitas Barbosa, advogada e sócia-fundadora da FBA Advogados em São Paulo, atuante em Direito Societário, Holding Familiar e Sucessão.",
  path: "/equipe",
  type: "profile",
  keywords: [
    "Ana Carolina de Freitas Barbosa",
    "advogada direito societário São Paulo",
    "sócia FBA Advogados",
    "advogada holding familiar Avenida Paulista",
  ],
});

export default function EquipePage() {
  const teamMembers = getTeamMembers();
  const advisoryPillars = getAdvisoryPillars();
  const siteConfig = getSiteConfig();
  const schemaIds = getSchemaIds();
  const primaryMember = teamMembers[0];

  const equipeJsonLd: Record<string, unknown>[] = [
    buildBreadcrumbJsonLd([
      { name: "Início", path: "/" },
      { name: "Sócios e Equipe", path: "/equipe" },
    ]),
    ...(primaryMember
      ? [
          {
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            "@id": absoluteUrl("/equipe#profilepage"),
            url: absoluteUrl("/equipe"),
            name: `${primaryMember.name} — ${siteConfig.name}`,
            inLanguage: "pt-BR",
            isPartOf: { "@id": schemaIds.website },
            mainEntity: {
              "@type": "Person",
              "@id": schemaIds.founder,
              name: primaryMember.name,
              jobTitle: "Advogada e Sócia-Fundadora",
              description: primaryMember.bio.join(" "),
              email: primaryMember.email,
              telephone: siteConfig.phoneInternational,
              image: absoluteUrl(primaryMember.image),
              worksFor: { "@id": schemaIds.organization },
              knowsAbout: primaryMember.focusAreas,
            },
          },
        ]
      : []),
  ];

  return (
    <>
      <JsonLd data={equipeJsonLd} />

      <SectionComment title="Cabeçalho — Sócios e Equipe" />
      <section
        id="equipe-hero"
        title="Seção principal — Sócios e Equipe"
        className="surface-grain relative scroll-mt-24 overflow-hidden bg-fba-bordo-deep py-20 lg:py-24"
      >
        <FbaWatermark
          id="equipe-hero-watermark"
          variant="dark"
          className="absolute -right-28 top-1/2 w-[560px] -translate-y-1/2"
        />
        <div
          id="equipe-hero-container"
          title="Container do cabeçalho da equipe"
          className="container-fba relative z-10"
        >
          <p title="Sócios e equipe" className="eyebrow text-fba-gold">
            Sócios e equipe
          </p>
          <h1
            title="Atendimento direto pela liderança do escritório"
            className="font-display mt-3 max-w-3xl text-[clamp(2.15rem,4.2vw,3.35rem)] font-normal leading-[1.1] tracking-[-0.022em] text-white"
          >
            Atendimento direto pela liderança do escritório
          </h1>
          <p
            title="Resumo da estrutura de atendimento"
            className="mt-5 max-w-2xl text-base leading-relaxed text-fba-text-inverse-muted"
          >
            Cada projeto é conduzido pessoalmente pela sócia-fundadora, com
            linguagem clara, sigilo e foco em relações de confiança de longo
            prazo com empresas e famílias.
          </p>
        </div>
      </section>

      <SectionComment title="Perfil da Sócia-Fundadora e Liderança" />
      <section
        id="equipe-lideranca"
        title="Seção de perfil da sócia-fundadora"
        className="scroll-mt-24 bg-white py-20 lg:py-24"
      >
        <div
          id="equipe-lideranca-container"
          title="Container dos perfis da equipe"
          className="container-fba space-y-16"
        >
          <FadeInOnScroll id="equipe-lideranca-animacao" title="Animação do perfil da equipe">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                id={member.id}
                title={`Perfil de ${member.name}`}
                className="grid items-start gap-10 bg-fba-bg p-7 sm:p-10 lg:grid-cols-12"
              >
                <div
                  id={`${member.id}-coluna-contato`}
                  title={`Foto e canais diretos de ${member.name}`}
                  className="lg:col-span-4"
                >
                  <div
                    id={`${member.id}-foto-box`}
                    title={`Retrato de ${member.name}`}
                    className="overflow-hidden bg-white"
                  >
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.specialty}`}
                      title={member.name}
                      width={460}
                      height={520}
                      priority
                      className="aspect-[4/4.6] w-full object-cover object-top"
                    />
                  </div>
                  <div
                    id={`${member.id}-canais`}
                    title={`Contato direto de ${member.name}`}
                    className="mt-5 space-y-2.5 bg-fba-bordo p-5 text-sm text-white"
                  >
                    <a
                      href={`mailto:${member.email}`}
                      title={`Enviar e-mail para ${member.email}`}
                      className="flex items-center gap-2.5 hover:text-fba-gold"
                    >
                      <Mail
                        className="h-4 w-4 shrink-0 text-fba-gold"
                        aria-hidden="true"
                      />
                      <span title={member.email} className="break-all">
                        {member.email}
                      </span>
                    </a>
                    <div
                      id={`${member.id}-divisor`}
                      title="Linha divisória"
                      className="border-t border-fba-divider-dark"
                    />
                    <a
                      href={member.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`WhatsApp de ${member.name}: ${member.phone}`}
                      className="flex items-center gap-2.5 hover:text-fba-gold"
                    >
                      <Phone
                        className="h-4 w-4 shrink-0 text-fba-gold"
                        aria-hidden="true"
                      />
                      <span title={member.phone}>{member.phone}</span>
                    </a>
                  </div>
                </div>

                <div
                  id={`${member.id}-coluna-bio`}
                  title={`Biografia e áreas de ${member.name}`}
                  className="lg:col-span-8"
                >
                  <p title={member.eyebrow} className="eyebrow text-fba-bronze">
                    {member.eyebrow}
                  </p>
                  <h2
                    title={member.name}
                    className="font-display mt-2 text-3xl font-bold text-fba-text"
                  >
                    {member.name}
                  </h2>
                  <p
                    title={member.role}
                    className="mt-1 text-sm font-bold uppercase tracking-wider text-fba-bordo"
                  >
                    {member.role}
                  </p>

                  <div
                    id={`${member.id}-bio`}
                    title="Trajetória e forma de atuação"
                    className="mt-6 space-y-4 text-base leading-relaxed text-fba-text-muted"
                  >
                    {member.bio.map((paragraph, idx) => (
                      <p key={paragraph} title={`Biografia parágrafo ${idx + 1}`}>
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div
                    id={`${member.id}-areas`}
                    title="Áreas de atuação da sócia"
                    className="mt-8 border-t border-fba-border pt-6"
                  >
                    <p title="Áreas de atuação" className="eyebrow text-fba-bronze">
                      Áreas de atuação
                    </p>
                    <ul
                      title="Lista de áreas de atuação"
                      className="mt-4 grid gap-3 sm:grid-cols-2"
                    >
                      {member.focusAreas.map((focus) => (
                        <li
                          key={focus}
                          title={focus}
                          className="flex items-start gap-2.5 text-sm text-fba-text"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-fba-bordo"
                            aria-hidden="true"
                          />
                          <span title={focus}>{focus}</span>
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

      <SectionComment title="Atuação Integrada em Projetos Multidisciplinares" />
      <section
        id="equipe-mesa-multidisciplinar"
        title="Seção de atuação multidisciplinar"
        className="scroll-mt-24 bg-fba-bg py-20"
      >
        <div
          id="equipe-mesa-container"
          title="Container da atuação integrada"
          className="container-fba"
        >
          <FadeInOnScroll id="equipe-mesa-animacao" title="Animação da atuação integrada">
            <SectionHeader
              id="equipe-mesa-header"
              eyebrow="Trabalho em conjunto"
              title="Atuação integrada em projetos multidisciplinares"
              description="Quando o caso exige apoio contábil, tributário, imobiliário ou sobre bens no exterior, coordenamos especialistas parceiros para que você tenha um único ponto de organização jurídica."
            />
            <div
              id="equipe-pilares-grade"
              title="Grade dos pilares de atendimento"
              className="mt-10 grid gap-6 md:grid-cols-3"
            >
              {advisoryPillars.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  id={`equipe-pilar-${idx + 1}`}
                  title={pillar.title}
                  className="card-editorial p-7"
                >
                  <h3
                    title={pillar.title}
                    className="font-display text-lg font-bold text-fba-bordo"
                  >
                    {pillar.title}
                  </h3>
                  <p
                    title={pillar.description}
                    className="mt-2.5 text-sm leading-relaxed text-fba-text-muted"
                  >
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      <CtaSection
        sectionId="equipe-cta"
        sectionTitle="Chamada Final — Agendar Reunião (Equipe)"
      />
    </>
  );
}
