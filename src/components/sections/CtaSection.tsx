import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { siteConfig } from "@/data/site";

interface CtaSectionProps {
  sectionId?: string;
  sectionTitle?: string;
  eyebrow?: string;
  accentWord?: string;
  title?: string;
  description?: string;
}

export function CtaSection({
  sectionId = "cta-institucional",
  eyebrow = "Atendimento Consultivo",
  accentWord = "Sempre",
  title = "estruturado para o futuro.",
  description = "Agende uma reunião reservada em nossa sede na Avenida Paulista ou por videoconferência para avaliação inicial do cenário societário, patrimonial e sucessório.",
}: CtaSectionProps) {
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
                alt="FBA Advogados"
                width={168}
                height={44}
                className="h-9 w-auto brightness-0 invert"
              />
              <p className="eyebrow mt-8 text-fba-gold">{eyebrow}</p>
              <h2 className="font-display mt-3 text-[clamp(2rem,4vw,3.15rem)] font-bold leading-[1.1] text-white">
                <span className="block italic text-fba-gold">{accentWord}</span>
                <span>{title}</span>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-fba-text-inverse-muted">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3.5 lg:col-span-4 lg:items-end">
              <Link
                href="/contato"
                className="inline-flex w-full items-center justify-center gap-2 bg-fba-bordo px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-fba-bordo-hover lg:w-auto"
              >
                Agendar Reunião Estratégica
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
