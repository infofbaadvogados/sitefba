import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionComment } from "@/components/seo/SectionComment";
import { ContactForm } from "@/components/ui/ContactForm";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { getSiteConfig } from "@/lib/content/site";
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildMetadata,
  getSchemaIds,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contato e Agendamento na Av. Paulista, São Paulo",
  description:
    "Fale com a FBA Advogados em São Paulo (Av. Paulista, 1765) ou agende reunião por videoconferência sobre Direito Societário, Holding Familiar e Sucessão.",
  path: "/contato",
  keywords: [
    "contato FBA Advogados",
    "agendar reunião advogado societário São Paulo",
    "advogado holding familiar Avenida Paulista",
  ],
});

export default function ContatoPage() {
  const siteConfig = getSiteConfig();
  const schemaIds = getSchemaIds();

  const contatoJsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Início", path: "/" },
      { name: "Contato", path: "/contato" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "@id": absoluteUrl("/contato#contactpage"),
      url: absoluteUrl("/contato"),
      name: `Contato — ${siteConfig.name}`,
      description:
        "Agendamento de atendimento presencial na Avenida Paulista, em São Paulo, ou por videoconferência em todo o Brasil.",
      inLanguage: "pt-BR",
      isPartOf: { "@id": schemaIds.website },
      mainEntity: { "@id": schemaIds.organization },
    },
  ];

  return (
    <>
      <JsonLd data={contatoJsonLd} />

      <SectionComment title="Cabeçalho — Contato e Agendamento" />
      <section
        id="contato-hero"
        title="Seção principal — Contato"
        className="surface-grain relative scroll-mt-24 overflow-hidden bg-fba-bordo-deep py-20 lg:py-24"
      >
        <FbaWatermark
          id="contato-hero-watermark"
          variant="dark"
          className="absolute -right-28 top-1/2 w-[560px] -translate-y-1/2"
        />
        <div
          id="contato-hero-container"
          title="Container do cabeçalho de contato"
          className="container-fba relative z-10"
        >
          <p title="Fale conosco" className="eyebrow text-fba-gold">
            Fale conosco
          </p>
          <h1
            title="Agende uma conversa reservada"
            className="font-display mt-3 max-w-3xl text-[clamp(2.15rem,4.2vw,3.35rem)] font-normal leading-[1.1] tracking-[-0.022em] text-white"
          >
            Agende uma conversa reservada
          </h1>
          <p
            title="Modalidades de atendimento"
            className="mt-5 max-w-2xl text-base leading-relaxed text-fba-text-inverse-muted"
          >
            Atendemos presencialmente em nossa sede na Avenida Paulista, em São
            Paulo, ou por videoconferência para empresários, sócios e famílias
            em todo o Brasil.
          </p>
        </div>
      </section>

      <SectionComment title="Canais Diretos e Formulário de Contato" />
      <section
        id="contato-atendimento"
        title="Seção de canais diretos e formulário de atendimento"
        className="scroll-mt-24 bg-fba-bg py-20 lg:py-24"
      >
        <div
          id="contato-atendimento-container"
          title="Container de atendimento"
          className="container-fba"
        >
          <FadeInOnScroll id="contato-atendimento-animacao" title="Animação do atendimento">
            <div
              id="contato-atendimento-grid"
              title="Grade com canais diretos e formulário"
              className="grid items-start gap-10 lg:grid-cols-12"
            >
              {/* Cartão Bordô */}
              <div
                id="contato-cartao-canais"
                title="Cartão com canais diretos da FBA Advogados"
                className="border border-fba-divider-dark/30 bg-fba-bordo p-8 text-white sm:p-10 lg:col-span-5"
              >
                <p title="Canais diretos" className="eyebrow text-fba-gold">
                  Canais diretos
                </p>
                <h2 title={siteConfig.name} className="font-display mt-2 text-2xl font-bold text-white">
                  {siteConfig.name}
                </h2>
                <p
                  title="Especialidades do escritório"
                  className="mt-2 text-sm text-fba-text-inverse-muted"
                >
                  Direito Societário, Empresarial, Holding Familiar e Sucessão
                </p>

                <div
                  id="contato-links-diretos"
                  title="E-mails e WhatsApp"
                  className="mt-8 space-y-5 text-sm"
                >
                  <a
                    href={`mailto:${siteConfig.email}`}
                    title={`Enviar e-mail para ${siteConfig.email}`}
                    className="flex items-center gap-3 text-white transition-colors hover:text-fba-gold"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-fba-gold"
                      aria-hidden="true"
                    />
                    <span title={siteConfig.email}>{siteConfig.email}</span>
                  </a>
                  <a
                    href={`mailto:${siteConfig.partnerEmail}`}
                    title={`Enviar e-mail direto para ${siteConfig.partnerEmail}`}
                    className="flex items-center gap-3 text-fba-text-inverse-muted transition-colors hover:text-white"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-fba-gold"
                      aria-hidden="true"
                    />
                    <span title={siteConfig.partnerEmail}>{siteConfig.partnerEmail}</span>
                  </a>
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Conversar pelo WhatsApp: ${siteConfig.phone}`}
                    className="flex items-center gap-3 text-white transition-colors hover:text-fba-gold"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-fba-gold"
                      aria-hidden="true"
                    />
                    <span title={`${siteConfig.phone} (WhatsApp)`}>
                      {siteConfig.phone} (WhatsApp)
                    </span>
                  </a>
                </div>

                <div
                  id="contato-divisor"
                  title="Linha divisória"
                  className="my-7 border-t border-fba-divider-dark"
                />

                <div
                  id="contato-endereco-horario"
                  title="Endereço e horário de atendimento"
                  className="space-y-4 text-sm text-fba-text-inverse-muted"
                >
                  <div
                    id="contato-endereco"
                    title="Endereço da sede"
                    className="flex items-start gap-3"
                  >
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-fba-gold"
                      aria-hidden="true"
                    />
                    <span title={siteConfig.address.full}>{siteConfig.address.full}</span>
                  </div>
                  <div
                    id="contato-horario"
                    title="Horário de atendimento"
                    className="flex items-start gap-3"
                  >
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-fba-gold"
                      aria-hidden="true"
                    />
                    <span title={siteConfig.businessHours}>{siteConfig.businessHours}</span>
                  </div>
                </div>
              </div>

              {/* Formulário Consultivo */}
              <div
                id="contato-formulario-coluna"
                title="Coluna do formulário de contato"
                className="lg:col-span-7"
              >
                <ContactForm />
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </section>
    </>
  );
}
