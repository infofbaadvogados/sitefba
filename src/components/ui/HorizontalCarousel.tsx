"use client";

import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useDragToScroll } from "@/hooks/useDragToScroll";
import type { InsightArticle } from "@/types/content";

interface HorizontalCarouselProps {
  eyebrow: string;
  title: string;
  viewAllHref: string;
  viewAllLabel?: string;
  articles: InsightArticle[];
  variant?: "light" | "bordo";
}

export function HorizontalCarousel({
  eyebrow,
  title,
  viewAllHref,
  viewAllLabel = "Ver todos",
  articles,
  variant = "light",
}: HorizontalCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { isDragging, dragHandlers } = useDragToScroll(trackRef);
  const isBordo = variant === "bordo";
  const [scrollState, setScrollState] = useState({
    canPrev: false,
    canNext: true,
    progress: 0.35,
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
        : Math.max(0.2, Math.min(1, (current + el.clientWidth) / el.scrollWidth));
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
  }, [syncScrollState, articles.length]);

  function scrollByCard(direction: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 404, behavior: "smooth" });
  }

  return (
    <div id="carrossel-artigos-wrapper" title={title}>
      {/* Header Row */}
      <div
        id="carrossel-artigos-cabecalho"
        title="Cabeçalho do carrossel de artigos"
        className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
      >
        <div id="carrossel-artigos-titulos" title={title}>
          <p
            title={eyebrow}
            className={`eyebrow ${isBordo ? "text-fba-gold" : "text-fba-bronze"}`}
          >
            {eyebrow}
          </p>
          <h2
            title={title}
            className={`font-display mt-3 text-[clamp(1.85rem,3.2vw,2.65rem)] font-normal leading-[1.14] tracking-[-0.02em] ${
              isBordo ? "text-white" : "text-fba-text"
            }`}
          >
            {title}
          </h2>
        </div>

        <div
          id="carrossel-artigos-controles"
          title="Link e setas do carrossel de artigos"
          className="flex items-center gap-4"
        >
          <Link
            href={viewAllHref}
            title={viewAllLabel}
            className={`link-underline text-sm font-bold ${
              isBordo ? "text-white hover:text-fba-gold" : "text-fba-bordo"
            }`}
          >
            {viewAllLabel}
          </Link>
          <div
            id="carrossel-artigos-setas"
            title="Navegação do carrossel de artigos"
            className="flex items-center gap-2"
          >
            <button
              type="button"
              title="Artigo anterior"
              onClick={() => scrollByCard(-1)}
              disabled={!scrollState.canPrev}
              aria-label="Anterior"
              className={`btn-tactile inline-flex h-11 w-11 cursor-pointer items-center justify-center border disabled:cursor-not-allowed disabled:opacity-35 ${
                isBordo
                  ? "border-white/25 bg-white/10 text-white hover:border-fba-gold hover:bg-white hover:text-fba-bordo-deep disabled:hover:border-white/25 disabled:hover:bg-white/10 disabled:hover:text-white"
                  : "border-fba-border bg-white text-fba-text hover:border-fba-bordo hover:text-fba-bordo disabled:hover:border-fba-border disabled:hover:text-fba-text"
              }`}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              title="Próximo artigo"
              onClick={() => scrollByCard(1)}
              disabled={!scrollState.canNext}
              aria-label="Próximo"
              className={`btn-tactile inline-flex h-11 w-11 cursor-pointer items-center justify-center border disabled:cursor-not-allowed disabled:opacity-35 ${
                isBordo
                  ? "border-white/25 bg-white/10 text-white hover:border-fba-gold hover:bg-white hover:text-fba-bordo-deep disabled:hover:border-white/25 disabled:hover:bg-white/10 disabled:hover:text-white"
                  : "border-fba-border bg-white text-fba-text hover:border-fba-bordo hover:text-fba-bordo disabled:hover:border-fba-border disabled:hover:text-fba-text"
              }`}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll-Snap Track */}
      <div
        id="carrossel-artigos-trilho"
        title="Lista horizontal de artigos"
        ref={trackRef}
        {...dragHandlers}
        className={`no-scrollbar mt-9 flex gap-6 overflow-x-auto pb-2 pt-1 ${
          isDragging
            ? "cursor-grabbing select-none snap-none"
            : "cursor-grab snap-x snap-mandatory"
        }`}
      >
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/insights/${article.slug}`}
            draggable={false}
            title={`Ler artigo: ${article.title}`}
            className="card-editorial card-editorial-lift group flex w-[85vw] max-w-[380px] shrink-0 snap-start flex-col justify-between p-7 text-fba-text"
          >
            <div id={`carrossel-artigo-card-${article.slug}`} title={article.title}>
              <div
                id={`carrossel-artigo-meta-${article.slug}`}
                title={`${article.category} • ${article.readTime}`}
                className="flex items-center justify-between gap-3"
              >
                <span title={article.category} className="eyebrow text-fba-bronze">
                  {article.category}
                </span>
                <span title={article.readTime} className="text-xs text-fba-text-muted">
                  {article.readTime}
                </span>
              </div>
              <h3
                title={article.title}
                className="font-display mt-3 text-xl font-normal leading-snug tracking-[-0.01em] text-fba-text transition-colors duration-200 group-hover:text-fba-bordo"
              >
                {article.title}
              </h3>
              <p title={article.excerpt} className="mt-3 text-sm leading-relaxed text-fba-text-muted">
                {article.excerpt}
              </p>
            </div>

            <div
              id={`carrossel-artigo-rodape-${article.slug}`}
              title={`Publicado em ${article.publishedAt}`}
              className="mt-7 flex items-center justify-between border-t border-fba-border pt-4 text-xs"
            >
              <span title={article.publishedAt} className="text-fba-text-muted">
                {article.publishedAt}
              </span>
              <span
                title="Ler artigo completo"
                className="inline-flex h-8 w-8 items-center justify-center bg-fba-surface-tint text-fba-bordo transition-colors duration-200 group-hover:bg-fba-bordo group-hover:text-white"
              >
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Subtle Scroll Progress Track */}
      <div
        id="carrossel-artigos-progresso-trilha"
        title="Indicador de rolagem dos artigos"
        aria-hidden="true"
        className={`mt-5 h-[2px] w-full overflow-hidden ${
          isBordo ? "bg-white/20" : "bg-fba-track"
        }`}
      >
        <div
          id="carrossel-artigos-progresso-barra"
          title="Progresso atual dos artigos"
          className={`h-full w-full origin-left transition-transform duration-200 ease-[var(--ease-out)] ${
            isBordo ? "bg-fba-gold" : "bg-fba-bordo"
          }`}
          style={{ transform: `scaleX(${scrollState.progress})` }}
        />
      </div>
    </div>
  );
}
