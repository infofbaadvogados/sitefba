import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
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
  const primaryButtonLabel =
    base.primaryButtonLabel ?? "Agendar Reunião Estratégica";

  return (
    <section
      id={sectionId}
      className="relative scroll-mt-24 overflow-hidden bg-fba-bordo-deep py-20 lg:py-24"
    >
      <FbaWatermark
        variant="dark"
        className="absolute -right-24 top-1/2 w-[560px] -translate-y-1/2"
      />
      <div className="container-fba relative z-10">
        <FadeInOnScroll>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Image
                src="/images/fba-logo.png"
                alt={siteConfig.name}
                width={168}
                height={44}
                className="h-9 w-auto brightness-0 invert"
              />
              <p className="eyebrow mt-8 text-fba-gold">{resolvedEyebrow}</p>
              <h2 className="font-display mt-3 text-[clamp(2rem,4vw,3.15rem)] font-bold leading-[1.1] text-white">
                <span className="block italic text-fba-gold">
                  {resolvedAccentWord}
                </span>
                <span>{resolvedTitle}</span>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-fba-text-inverse-muted">
                {resolvedDescription}
              </p>
            </div>

            <div className="flex flex-col gap-3.5 lg:col-span-4 lg:items-end">
              <Link
                href="/contato"
                className="inline-flex w-full items-center justify-center gap-2 bg-fba-bordo px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-fba-bordo-hover lg:w-auto"
              >
                {primaryButtonLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-fba-gold hover:text-fba-gold lg:w-auto"
              >
                {siteConfig.email} • {siteConfig.phone}
              </a>
              <p className="mt-1 text-xs font-medium text-fba-gold lg:text-right">
                {siteConfig.address.full}
              </p>
            </div>
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}
