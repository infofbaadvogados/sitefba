"use client";

import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import type { InsightArticle } from "@/data/insights";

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
  const isBordo = variant === "bordo";

  function scrollByCard(direction: -1 | 1) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 380, behavior: "smooth" });
  }

  return (
    <div>
      {/* Noerr-style Header Row: Title Left +"Show all"& < > Controls Right */}
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p
            className={`eyebrow ${isBordo ? "text-fba-gold" : "text-fba-bronze"}`}
          >
            {eyebrow}
          </p>
          <h2
            className={`font-display mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.15] ${
              isBordo ? "text-white" : "text-fba-text"
            }`}
          >
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href={viewAllHref}
            className={`link-underline text-sm font-bold ${
              isBordo ? "text-white hover:text-fba-gold" : "text-fba-bordo"
            }`}
          >
            {viewAllLabel}
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Anterior"
              className={`inline-flex h-11 w-11 items-center justify-center border transition-colors ${
                isBordo
                  ? "border-white/25 bg-white/10 text-white hover:border-fba-gold hover:bg-white hover:text-fba-bordo-deep"
                  : "border-fba-border bg-white text-fba-text hover:border-fba-bordo hover:text-fba-bordo"
              }`}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Próximo"
              className={`inline-flex h-11 w-11 items-center justify-center border transition-colors ${
                isBordo
                  ? "border-white/25 bg-white/10 text-white hover:border-fba-gold hover:bg-white hover:text-fba-bordo-deep"
                  : "border-fba-border bg-white text-fba-text hover:border-fba-bordo hover:text-fba-bordo"
              }`}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll-Snap Track */}
      <div
        ref={trackRef}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
      >
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/insights/${article.slug}`}
            className={`group flex w-[85vw] max-w-[380px] shrink-0 snap-start flex-col justify-between p-7 transition-colors duration-200 ${
              isBordo
                ? "bg-white text-fba-text hover:border-fba-gold"
                : "bg-white text-fba-text hover:border-fba-bordo/50"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="eyebrow text-fba-bronze">
                  {article.category}
                </span>
                <span className="text-xs text-fba-text-muted">
                  {article.readTime}
                </span>
              </div>
              <h3 className="font-display mt-3 text-xl font-bold leading-snug text-fba-text transition-colors group-hover:text-fba-bordo">
                {article.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-fba-text-muted">
                {article.excerpt}
              </p>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-fba-border pt-4 text-xs">
              <span className="text-fba-text-muted">{article.publishedAt}</span>
              <span className="inline-flex h-8 w-8 items-center justify-center bg-fba-surface-tint text-fba-bordo transition-colors group-hover:bg-fba-bordo group-hover:text-white">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
