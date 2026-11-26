"use client";

import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useDragToScroll } from "@/hooks/useDragToScroll";
import { getHomeContent } from "@/lib/content/home";
import type { PracticeArea } from "@/types/content";

interface PracticeCarouselProps {
  areas: PracticeArea[];
}

export function PracticeCarousel({ areas }: PracticeCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { isDragging, dragHandlers } = useDragToScroll(trackRef);
  const { strategicThemes } = getHomeContent();
  const [scrollState, setScrollState] = useState({
    canPrev: false,
    canNext: true,
    progress: 0.25,
  });

  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const current = el.scrollLeft;
    const canPrev = current > 6;
    const canNext = maxScroll > 6 && current < maxScroll - 6;
    const progress =
      maxScroll <= 0
        ? 1
        : Math.max(0.18, Math.min(1, (current + el.clientWidth) / el.scrollWidth));
    setScrollState({ canPrev, canNext, progress });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    syncScrollState();
    el.addEventListener("scroll", syncScrollState, { passive: true });
    const observer = new ResizeObserver(syncScrollState);
    observer.observe(el);

    return () => {
      el.removeEventListener("scroll", syncScrollState);
      observer.disconnect();
    };
  }, [syncScrollState]);

  function scrollByCard(direction: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 404, behavior: "smooth" });
  }

  return (
    <div id="carrossel-areas-wrapper" title={strategicThemes.title}>
      <div
        id="carrossel-areas-cabecalho"
        title="Cabeçalho do carrossel de áreas de atuação"
        className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
      >
        <div id="carrossel-areas-titulos" title={strategicThemes.title}>
          <p title={strategicThemes.eyebrow} className="eyebrow text-fba-gold">
            {strategicThemes.eyebrow}
          </p>
          <h2
            title={strategicThemes.title}
            className="font-display mt-2 text-[clamp(1.85rem,3.2vw,2.75rem)] font-normal tracking-[-0.02em] text-white"
          >
            {strategicThemes.title}
          </h2>
        </div>

        <div
          id="carrossel-areas-controles"
          title="Link e setas do carrossel de áreas"
          className="flex items-center gap-4"
        >
          <Link
            href={strategicThemes.viewAllHref}
            title={strategicThemes.viewAllLabel}
            className="link-underline text-sm font-bold text-white hover:text-fba-gold"
          >
            {strategicThemes.viewAllLabel}
          </Link>
          <div
            id="carrossel-areas-setas"
            title="Navegação do carrossel"
            className="flex items-center gap-2"
          >
            <button
              type="button"
              title="Área anterior"
              onClick={() => scrollByCard(-1)}
              disabled={!scrollState.canPrev}
              aria-label="Tema anterior"
              className="btn-tactile inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/25 bg-white/5 text-white hover:border-fba-gold hover:bg-fba-bordo disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/25 disabled:hover:bg-white/5"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              title="Próxima área"
              onClick={() => scrollByCard(1)}
              disabled={!scrollState.canNext}
              aria-label="Próximo tema"
              className="btn-tactile inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/25 bg-white/5 text-white hover:border-fba-gold hover:bg-fba-bordo disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/25 disabled:hover:bg-white/5"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        id="carrossel-areas-trilho"
        title="Lista horizontal das áreas de atuação"
        ref={trackRef}
        {...dragHandlers}
        className={`no-scrollbar mt-9 flex gap-6 overflow-x-auto pb-2 pt-1 ${
          isDragging
            ? "cursor-grabbing select-none snap-none"
            : "cursor-grab snap-x snap-mandatory"
        }`}
      >
        {areas.map((area) => (
          <Link
            key={area.slug}
            href={`/atuacao/${area.slug}`}
            draggable={false}
            title={`Conhecer a área: ${area.title}`}
            className="card-editorial card-editorial-lift group flex w-[85vw] max-w-[380px] shrink-0 snap-start flex-col justify-between p-8"
          >
            <div id={`carrossel-area-card-${area.slug}`} title={area.title}>
              <div
                id={`carrossel-area-topo-${area.slug}`}
                title={`${area.eyebrow} — ${area.chapter}`}
                className="flex items-baseline justify-between gap-3"
              >
                <p title={area.eyebrow} className="eyebrow text-fba-bronze">
                  {area.eyebrow}
                </p>
                <span
                  title={`Área ${area.chapter}`}
                  className="font-display text-2xl italic leading-none text-fba-bordo/30 transition-colors duration-200 group-hover:text-fba-bordo/70"
                >
                  {area.chapter}
                </span>
              </div>
              <h3
                title={area.title}
                className="font-display mt-3 text-2xl font-normal leading-snug tracking-[-0.015em] text-fba-text transition-colors duration-200 group-hover:text-fba-bordo"
              >
                {area.title}
              </h3>
              <p title={area.summary} className="mt-3 text-sm leading-relaxed text-fba-text-muted">
                {area.summary}
              </p>
            </div>
            <div
              id={`carrossel-area-rodape-${area.slug}`}
              title="Acessar página da área"
              className="mt-7 flex items-center justify-between border-t border-fba-border pt-4 text-xs font-bold uppercase tracking-wider text-fba-bordo"
            >
              <span title="Conhecer a área">Conhecer a área</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </Link>
        ))}
      </div>

      {/* Subtle architectural scroll progress track */}
      <div
        id="carrossel-areas-progresso-trilha"
        title="Indicador de rolagem do carrossel"
        aria-hidden="true"
        className="mt-5 h-[2px] w-full overflow-hidden bg-fba-track"
      >
        <div
          id="carrossel-areas-progresso-barra"
          title="Progresso atual do carrossel"
          className="h-full w-full origin-left bg-fba-bordo transition-transform duration-200 ease-[var(--ease-out)]"
          style={{ transform: `scaleX(${scrollState.progress})` }}
        />
      </div>
    </div>
  );
}
