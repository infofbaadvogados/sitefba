"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export interface AccordionItem {
  title: string;
  content: string;
}

interface ServiceAccordionProps {
  id?: string;
  title?: string;
  items: AccordionItem[];
  defaultOpenIndex?: number;
}

export function ServiceAccordion({
  id = "lista-acordeao",
  title = "Lista expansível de informações",
  items,
  defaultOpenIndex = 0,
}: ServiceAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div
      id={id}
      title={title}
      className="divide-y divide-fba-border border-y border-fba-border"
    >
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.title}
            id={`${id}-item-${idx + 1}`}
            title={item.title}
            className={`relative transition-colors duration-200 ${
              isOpen ? "bg-fba-surface-tint/45" : "bg-transparent"
            }`}
          >
            <span
              title="Indicador de item aberto"
              aria-hidden="true"
              className={`absolute inset-y-0 left-0 w-[2px] bg-fba-bordo transition-transform duration-200 ease-[var(--ease-out)] ${
                isOpen ? "scale-y-100" : "scale-y-0"
              }`}
              style={{ transformOrigin: "top" }}
            />
            <button
              type="button"
              title={`${isOpen ? "Recolher" : "Expandir"}: ${item.title}`}
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="group flex w-full cursor-pointer items-center justify-between gap-6 px-4 py-5 text-left transition-colors duration-150 active:scale-[0.995]"
            >
              <span
                title={item.title}
                className={`font-display text-lg font-bold transition-colors duration-150 sm:text-xl ${
                  isOpen
                    ? "text-fba-bordo"
                    : "text-fba-text group-hover:text-fba-bordo"
                }`}
              >
                {item.title}
              </span>
              <span
                title={isOpen ? "Recolher conteúdo" : "Expandir conteúdo"}
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-[background-color,border-color,color] duration-200 ${
                  isOpen
                    ? "border-fba-bordo bg-fba-bordo text-white"
                    : "border-fba-border bg-white text-fba-text group-hover:border-fba-bordo/50 group-hover:text-fba-bordo"
                }`}
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </span>
            </button>
            <div
              id={`${id}-conteudo-${idx + 1}`}
              title={`Conteúdo de ${item.title}`}
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-out)] ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div
                id={`${id}-texto-box-${idx + 1}`}
                title="Texto explicativo"
                className="overflow-hidden"
              >
                <p
                  title={item.content}
                  className="px-4 pb-6 pr-8 text-sm leading-relaxed text-fba-text-muted sm:text-base"
                >
                  {item.content}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
