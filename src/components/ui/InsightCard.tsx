import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { InsightArticle } from "@/types/content";

interface InsightCardProps {
  article: InsightArticle;
}

export function InsightCard({ article }: InsightCardProps) {
  return (
    <Link
      href={`/insights/${article.slug}`}
      className="group flex h-full flex-col bg-white p-7 transition-colors duration-200 hover:border-fba-bordo/45"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="eyebrow text-fba-bronze">{article.category}</span>
        <span className="text-xs text-fba-text-muted">{article.readTime}</span>
      </div>
      <h3 className="font-display mt-3 text-xl font-bold leading-snug text-fba-text transition-colors group-hover:text-fba-bordo">
        {article.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-fba-text-muted">
        {article.excerpt}
      </p>
      <div className="mt-6 flex items-center justify-between border-t border-fba-border pt-4 text-xs">
        <span className="text-fba-text-muted">{article.publishedAt}</span>
        <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-fba-bordo">
          Ler análise
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
