"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { InsightCard } from "@/components/ui/InsightCard";
import type { InsightArticle } from "@/types/content";

interface InsightsFilterProps {
  articles: InsightArticle[];
  categories: string[];
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function InsightsFilter({ articles, categories }: InsightsFilterProps) {
  const [selected, setSelected] = useState<string>("Todas");
  const [query, setQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return articles.filter((item) => {
      if (selected !== "Todas" && item.category !== selected) {
        return false;
      }
      if (!normalized) return true;
      return (
        item.title.toLowerCase().includes(normalized) ||
        item.excerpt.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized) ||
        item.author.toLowerCase().includes(normalized)
      );
    });
  }, [articles, selected, query]);

  return (
    <div id="artigos-filtro-wrapper" title="Filtro e listagem de artigos">
      {/* Filter Controls Row */}
      <div
        id="artigos-filtro-controles"
        title="Filtros por categoria e busca por palavra-chave"
        className="flex flex-col justify-between gap-5 border-b border-fba-border pb-6 lg:flex-row lg:items-center"
      >
        <div
          id="artigos-filtro-categorias"
          title="Filtrar artigos por área"
          className="flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Filtrar artigos por área"
        >
          {["Todas", ...categories].map((category) => {
            const active = selected === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                title={`Filtrar artigos por: ${category}`}
                aria-selected={active}
                onClick={() => setSelected(category)}
                className={`relative cursor-pointer border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${
                  active
                    ? "border-fba-bordo text-white"
                    : "border-fba-border bg-white text-fba-text-muted hover:border-fba-bordo/40 hover:text-fba-text"
                }`}
              >
                {active ? (
                  <motion.span
                    title="Categoria selecionada"
                    layoutId="insights-category-pill"
                    transition={{
                      type: "spring",
                      stiffness: 520,
                      damping: 40,
                    }}
                    className="absolute inset-0 bg-fba-bordo"
                  />
                ) : null}
                <span title={category} className="relative z-10">
                  {category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Instant Search Input */}
        <div
          id="artigos-filtro-busca"
          title="Campo de busca nos artigos"
          className="relative w-full lg:max-w-xs"
        >
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fba-text-muted"
            aria-hidden="true"
          />
          <input
            id="artigos-busca-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            title="Filtrar artigos por palavra-chave"
            placeholder="Filtrar por tema ou palavra-chave..."
            aria-label="Filtrar artigos por palavra-chave"
            className="w-full border border-fba-border bg-white py-2.5 pl-10 pr-9 text-sm text-fba-text outline-none transition-colors duration-150 focus:border-fba-bordo"
          />
          {query ? (
            <button
              type="button"
              title="Limpar busca"
              onClick={() => setQuery("")}
              aria-label="Limpar busca"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-fba-text-muted hover:text-fba-bordo"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Results Count */}
      <div
        id="artigos-filtro-contagem"
        title="Quantidade de artigos encontrados"
        className="mt-5 flex items-center justify-between text-xs text-fba-text-muted"
      >
        <p title="Total de artigos exibidos" className="tabular-nums">
          {filtered.length}{" "}
          {filtered.length === 1 ? "artigo encontrado" : "artigos encontrados"}
          {selected !== "Todas" ? ` em ${selected}` : ""}
        </p>
        {selected !== "Todas" || query ? (
          <button
            type="button"
            title="Limpar todos os filtros"
            onClick={() => {
              setSelected("Todas");
              setQuery("");
            }}
            className="cursor-pointer font-bold uppercase tracking-wider text-fba-bordo hover:text-fba-bordo-hover"
          >
            Limpar filtros
          </button>
        ) : null}
      </div>

      {/* Articles Grid */}
      <AnimatePresence mode="wait" initial={false}>
        {filtered.length > 0 ? (
          <motion.div
            id="artigos-grade"
            title="Grade de artigos filtrados"
            key={`${selected}-${query.trim().toLowerCase()}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((article) => (
              <InsightCard key={article.slug} article={article} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            id="artigos-vazio"
            title="Nenhum artigo encontrado para o filtro aplicado"
            key="empty-insights"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="mt-8 border border-fba-border bg-white p-10 text-center"
          >
            <p title="Nenhum artigo encontrado" className="font-display text-xl font-bold text-fba-text">
              Nenhum artigo encontrado
            </p>
            <p title="Sugestão de ajuste de filtro" className="mt-2 text-sm text-fba-text-muted">
              Tente outro termo de busca ou visualize todas as áreas.
            </p>
            <button
              type="button"
              title="Exibir todos os artigos"
              onClick={() => {
                setSelected("Todas");
                setQuery("");
              }}
              className="btn-tactile mt-5 inline-flex cursor-pointer items-center bg-fba-bordo px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-fba-bordo-hover"
            >
              Ver todos os artigos
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
