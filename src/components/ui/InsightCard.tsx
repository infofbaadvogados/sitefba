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
      title={`Ler artigo: ${article.title}`}
      className="card-editorial card-editorial-lift group flex h-full flex-col p-7"
    >
      <div
        id={`card-artigo-meta-${article.slug}`}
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
        className="font-display mt-3 text-xl font-bold leading-snug text-fba-text transition-colors duration-200 group-hover:text-fba-bordo"
      >
        {article.title}
      </h3>
      <p title={article.excerpt} className="mt-3 flex-1 text-sm leading-relaxed text-fba-text-muted">
        {article.excerpt}
      </p>
      <div
        id={`card-artigo-rodape-${article.slug}`}
        title={`Publicado em ${article.publishedAt}`}
        className="mt-6 flex items-center justify-between border-t border-fba-border pt-4 text-xs"
      >
        <span title={article.publishedAt} className="text-fba-text-muted">
          {article.publishedAt}
        </span>
        <span
          title="Ler artigo"
          className="inline-flex items-center gap-1 font-bold uppercase tracking-wider text-fba-bordo"
        >
          Ler artigo
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
