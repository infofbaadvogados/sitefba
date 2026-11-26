import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { SectionComment } from "@/components/seo/SectionComment";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { getCtaPreset, getSiteConfig } from "@/lib/content/site";
import type { CtaPresetKey } from "@/types/content";

interface CtaSectionProps {
  sectionId?: string;
  sectionTitle?: string;
  preset?: CtaPresetKey;
  eyebrow?: string;
  accentWord?: string;
  title?: string;
  description?: string;
}

export function CtaSection({
  sectionId = "cta-institucional",
  sectionTitle = "Chamada para Agendamento e Contato",
  preset = "default",
  eyebrow,
  accentWord,
  title,
  description,
}: CtaSectionProps) {
  const siteConfig = getSiteConfig();
  const base = getCtaPreset(preset);

  const resolvedEyebrow = eyebrow ?? base.eyebrow;
  const resolvedAccentWord = accentWord ?? base.accentWord;
  const resolvedTitle = title ?? base.title;
  const resolvedDescription = description ?? base.description;
  const primaryButtonLabel = base.primaryButtonLabel ?? "Agendar reunião";

  return (
    <>
      <SectionComment title={sectionTitle} />
      <section
        id={sectionId}
        title={sectionTitle}
        className="surface-grain relative scroll-mt-24 overflow-hidden bg-fba-bordo-deep py-20 lg:py-28"
      >
        <FbaWatermark
          variant="dark"
          className="absolute -right-24 top-1/2 w-[560px] -translate-y-1/2"
        />
        <div
          id={`${sectionId}-container`}
          title="Container da chamada para agendamento"
          className="container-fba relative z-10"
        >
          <FadeInOnScroll id={`${sectionId}-animacao`} title="Animação da seção de contato">
            <div
              id={`${sectionId}-grid`}
              title="Grade de conteúdo da chamada para contato"
              className="grid items-end gap-10 lg:grid-cols-12"
            >
              <div
                id={`${sectionId}-conteudo`}
                title="Texto e botão de agendamento"
                className="lg:col-span-8"
              >
                <Image
                  src="/images/fba-logo.png"
                  alt={siteConfig.name}
                  title="Logotipo FBA Advogados"
                  width={168}
                  height={44}
                  className="h-9 w-auto brightness-0 invert"
                />
                <p title={resolvedEyebrow} className="eyebrow mt-8 text-fba-gold">
                  {resolvedEyebrow}
                </p>
                <h2
                  title={`${resolvedAccentWord} ${resolvedTitle}`}
                  className="font-display mt-3 text-[clamp(2.15rem,4.2vw,3.4rem)] font-normal leading-[1.08] tracking-[-0.022em] text-white"
                >
                  <span title={resolvedAccentWord} className="block italic text-fba-gold">
                    {resolvedAccentWord}
                  </span>
                  <span title={resolvedTitle}>{resolvedTitle}</span>
                </h2>
                <p
                  title="Descrição do atendimento"
                  className="mt-5 max-w-2xl text-base leading-relaxed text-fba-text-inverse-muted"
                >
                  {resolvedDescription}
                </p>
                <div
                  id={`${sectionId}-acoes`}
                  title="Botão de agendamento de reunião"
                  className="mt-5 flex flex-col gap-3.5 lg:col-span-4 lg:items-start"
                >
                  <Link
                    href="/contato"
                    title={`${primaryButtonLabel} — ir para a página de contato`}
                    className="btn-tactile group inline-flex w-full items-center justify-center gap-2 bg-fba-bordo px-7 py-4 text-sm font-bold text-white hover:bg-fba-bordo-hover lg:w-auto"
                  >
                    {primaryButtonLabel}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </section>
    </>
  );
}
