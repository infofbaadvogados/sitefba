"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export interface AccordionItem {
  title: string;
  content: string;
}

interface ServiceAccordionProps {
  items: AccordionItem[];
  defaultOpenIndex?: number;
}

export function ServiceAccordion({
  items,
  defaultOpenIndex = 0,
}: ServiceAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="divide-y divide-fba-border border-y border-fba-border">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.title}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="group flex w-full items-center justify-between gap-6 py-5 text-left transition-colors"
            >
              <span
                className={`font-display text-lg font-bold transition-colors sm:text-xl ${
                  isOpen
                    ? "text-fba-bordo"
                    : "text-fba-text group-hover:text-fba-bordo"
                }`}
              >
                {item.title}
              </span>
              <span
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center transition-colors ${
                  isOpen
                    ? "bg-fba-bordo text-white"
                    : "bg-fba-bg text-fba-text group-hover:border-fba-bordo/50"
                }`}
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-6 pr-8 text-sm leading-relaxed text-fba-text-muted sm:text-base">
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
