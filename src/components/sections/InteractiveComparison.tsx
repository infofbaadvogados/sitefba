"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus } from "lucide-react";
import { useMemo, useState } from "react";
import { SectionHeader } from "@/components/sections/SectionHeader";
import type { HomeContent } from "@/types/content";

interface InteractiveComparisonProps {
  comparison: HomeContent["comparisonSection"];
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function InteractiveComparison({
  comparison,
}: InteractiveComparisonProps) {
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);

  const tabs = useMemo(() => {
    const criteria = comparison.traditional.items.map((item, idx) => ({
      index: idx,
      label: item.label.replace(/:$/, ""),
    }));
    return [{ index: -1, label: "Ver tudo" }, ...criteria];
  }, [comparison.traditional.items]);

  const activeTraditional =
    selectedIndex >= 0 ? comparison.traditional.items[selectedIndex] : null;
  const activeStructured =
    selectedIndex >= 0 ? comparison.structured.items[selectedIndex] : null;

  return (
    <div id="comparativo-wrapper" title="Bloco comparativo patrimonial e societário">
      <div
        id="comparativo-cabecalho"
        title="Cabeçalho e filtros do comparativo"
        className="flex flex-col gap-8"
      >
        <SectionHeader
          id="comparativo-header"
          eyebrow={comparison.eyebrow}
          title={comparison.title}
          description={comparison.description}
        />

        {/* Editorial Underline Tab Strip */}
        <div
          id="comparativo-abas"
          role="tablist"
          title="Filtrar critério comparativo"
          aria-label="Filtrar critério comparativo"
          className="flex w-full flex-wrap gap-1"
        >
          {tabs.map((tab) => {
            const active = selectedIndex === tab.index;
            return (
              <button
                key={tab.label}
                type="button"
                role="tab"
                title={`Filtrar comparativo por: ${tab.label}`}
                aria-selected={active}
                onClick={() => setSelectedIndex(tab.index)}
                className={`relative cursor-pointer px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${
                  active
                    ? "text-fba-bordo"
                    : "text-fba-text-muted hover:text-fba-text"
                }`}
              >
                <span title={tab.label}>{tab.label}</span>
                {active ? (
                  <motion.span
                    title="Aba selecionada"
                    layoutId="comparison-tab-bg"
                    transition={{ type: "spring", stiffness: 520, damping: 40 }}
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-fba-bordo"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {selectedIndex === -1 ? (
          <motion.div
            id="comparativo-colunas-completas"
            title="Comparação completa entre modelo tradicional e planejado"
            key="all-criteria"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12"
          >
            {/* Sem planejamento */}
            <div
              id="comparativo-coluna-tradicional"
              title={comparison.traditional.title}
              className="border-t-2 border-fba-text/25 pt-7"
            >
              <p title={comparison.traditional.eyebrow} className="eyebrow text-fba-text-muted">
                {comparison.traditional.eyebrow}
              </p>
              <h3
                title={comparison.traditional.title}
                className="font-display mt-2 text-2xl font-normal tracking-[-0.015em] text-fba-text sm:text-[26px]"
              >
                {comparison.traditional.title}
              </h3>
              <ul
                title="Itens do cenário sem planejamento"
                className="mt-7 divide-y divide-fba-border border-y border-fba-border text-sm leading-relaxed text-fba-text-muted"
              >
                {comparison.traditional.items.map((item, idx) => (
                  <li key={item.label} title={item.label}>
                    <button
                      type="button"
                      title={`Detalhar critério ${item.label.replace(/:$/, "")}`}
                      onClick={() => setSelectedIndex(idx)}
                      className="group flex w-full cursor-pointer items-start gap-3 py-4 text-left transition-colors duration-150 hover:text-fba-text"
                    >
                      <Minus
                        className="mt-0.5 h-4 w-4 shrink-0 text-fba-text-muted/50 transition-colors group-hover:text-fba-bordo"
                        aria-hidden="true"
                      />
                      <span title={item.text}>
                        <strong title={item.label} className="text-fba-text">
                          {item.label}
                        </strong>{" "}
                        {item.text}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Com planejamento FBA */}
            <div
              id="comparativo-coluna-fba"
              title={comparison.structured.title}
              className="border-t-2 border-fba-bordo bg-fba-surface-tint/70 p-7 sm:p-9"
            >
              <p title={comparison.structured.eyebrow} className="eyebrow text-fba-bordo">
                {comparison.structured.eyebrow}
              </p>
              <h3
                title={comparison.structured.title}
                className="font-display mt-2 text-2xl font-normal tracking-[-0.015em] text-fba-bordo sm:text-[26px]"
              >
                {comparison.structured.title}
              </h3>
              <ul
                title="Itens do modelo estruturado FBA"
                className="mt-7 divide-y divide-fba-bordo/12 border-y border-fba-bordo/15 text-sm leading-relaxed text-fba-text"
              >
                {comparison.structured.items.map((item, idx) => (
                  <li key={item.label} title={item.label}>
                    <button
                      type="button"
                      title={`Detalhar critério ${item.label.replace(/:$/, "")}`}
                      onClick={() => setSelectedIndex(idx)}
                      className="group flex w-full cursor-pointer items-start gap-3 py-4 text-left transition-colors duration-150 hover:text-fba-bordo-deep"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-fba-bordo"
                        aria-hidden="true"
                      />
                      <span title={item.text}>
                        <strong title={item.label}>{item.label}</strong> {item.text}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ) : (
          <motion.div
            id={`comparativo-detalhe-${selectedIndex}`}
            title="Detalhe do critério comparado"
            key={`criterion-${selectedIndex}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12"
          >
            <div
              id="comparativo-detalhe-tradicional"
              title={comparison.traditional.eyebrow}
              className="border-t-2 border-fba-text/25 pt-7"
            >
              <div
                id="comparativo-detalhe-tradicional-topo"
                title="Cabeçalho do cenário sem planejamento"
                className="flex items-center justify-between gap-4 border-b border-fba-border pb-4"
              >
                <p title={comparison.traditional.eyebrow} className="eyebrow text-fba-text-muted">
                  {comparison.traditional.eyebrow}
                </p>
                <span title="Sem planejamento" className="text-xs font-medium text-fba-text-muted">
                  Sem planejamento
                </span>
              </div>
              <h3
                title={activeTraditional?.label.replace(/:$/, "")}
                className="font-display mt-6 text-3xl font-normal text-fba-text"
              >
                {activeTraditional?.label.replace(/:$/, "")}
              </h3>
              <p
                title={activeTraditional?.text}
                className="mt-4 text-base leading-[1.75] text-fba-text-muted"
              >
                {activeTraditional?.text}
              </p>
            </div>

            <div
              id="comparativo-detalhe-fba"
              title={comparison.structured.eyebrow}
              className="border-t-2 border-fba-bordo bg-fba-surface-tint/70 p-7 sm:p-9"
            >
              <div
                id="comparativo-detalhe-fba-topo"
                title="Cabeçalho do modelo estruturado FBA"
                className="flex items-center justify-between gap-4 border-b border-fba-bordo/15 pb-4"
              >
                <p title={comparison.structured.eyebrow} className="eyebrow text-fba-bordo">
                  {comparison.structured.eyebrow}
                </p>
                <span
                  title="Modelo FBA"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-fba-bordo"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Modelo FBA
                </span>
              </div>
              <h3
                title={activeStructured?.label.replace(/:$/, "")}
                className="font-display mt-6 text-3xl font-normal text-fba-bordo"
              >
                {activeStructured?.label.replace(/:$/, "")}
              </h3>
              <p
                title={activeStructured?.text}
                className="mt-4 text-base leading-[1.75] text-fba-text"
              >
                {activeStructured?.text}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
