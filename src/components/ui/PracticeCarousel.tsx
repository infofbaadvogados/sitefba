"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { getHomeContent } from "@/lib/content/home";
import type { PracticeArea } from "@/types/content";

interface PracticeCarouselProps {
  areas: PracticeArea[];
}

export function PracticeCarousel({ areas }: PracticeCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { strategicThemes } = getHomeContent();

  function scrollByCard(direction: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 390, behavior: "smooth" });
  }

  return (
    <div>
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow text-fba-gold">{strategicThemes.eyebrow}</p>
          <h2 className="font-display mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-white">
            {strategicThemes.title}
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href={strategicThemes.viewAllHref}
            className="link-underline text-sm font-bold text-white hover:text-fba-gold"
          >
            {strategicThemes.viewAllLabel}
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Tema anterior"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-white/5 text-white transition-colors hover:border-fba-gold hover:bg-fba-bordo"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Próximo tema"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-white/5 text-white transition-colors hover:border-fba-gold hover:bg-fba-bordo"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
      >
        {areas.map((area) => (
          <Link
            key={area.slug}
            href={`/atuacao/${area.slug}`}
            className="group flex w-[85vw] max-w-[380px] shrink-0 snap-start flex-col justify-between border border-fba-border bg-white p-8 transition-all duration-200 hover:-translate-y-1 hover:border-fba-bordo"
          >
            <div>
              <p className="eyebrow text-fba-bronze">{area.eyebrow}</p>
              <h3 className="font-display mt-2 text-2xl font-bold leading-snug text-fba-text transition-colors group-hover:text-fba-bordo">
                {area.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-fba-text-muted">
                {area.summary}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
