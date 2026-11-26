import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PracticeArea } from "@/types/content";

interface PracticeCardProps {
  area: PracticeArea;
}

export function PracticeCard({ area }: PracticeCardProps) {
  return (
    <Link
      href={`/atuacao/${area.slug}`}
      title={`Conhecer a área: ${area.title}`}
      className="card-editorial card-editorial-lift group flex h-full flex-col justify-between p-7 sm:p-8"
    >
      <div id={`card-pratica-${area.slug}`} title={area.title}>
        <div
          id={`card-pratica-topo-${area.slug}`}
          title={`${area.eyebrow} — ${area.chapter}`}
          className="flex items-center justify-between gap-3"
        >
          <p title={area.eyebrow} className="eyebrow text-fba-bronze">
            {area.eyebrow}
          </p>
          <span
            title={`Área ${area.chapter}`}
            className="font-display text-sm font-bold text-fba-bordo/60"
          >
            {area.chapter}
          </span>
        </div>
        <h3
          title={area.title}
          className="font-display mt-2.5 text-xl font-bold leading-snug text-fba-text transition-colors duration-200 group-hover:text-fba-bordo"
        >
          {area.title}
        </h3>
        <p title={area.summary} className="mt-3 text-sm leading-relaxed text-fba-text-muted">
          {area.summary}
        </p>
      </div>
      <span
        title={`Abrir página de ${area.shortTitle}`}
        className="mt-6 inline-flex items-center gap-1.5 border-t border-fba-border pt-4 text-xs font-bold uppercase tracking-wider text-fba-bordo"
      >
        <span title="Conhecer a área">Conhecer a área</span>
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}
