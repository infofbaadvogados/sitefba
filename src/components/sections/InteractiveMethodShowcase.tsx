"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { MethodRow } from "@/types/content";

interface InteractiveMethodShowcaseProps {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  rows: MethodRow[];
}

export function InteractiveMethodShowcase({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
  rows,
}: InteractiveMethodShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div id="metodo-grid" title="Grade da metodologia de trabalho FBA" className="grid gap-12 lg:grid-cols-12">
      {/* Left Narrative Column */}
      <div
        id="metodo-narrativa"
        title="Descrição do método de trabalho"
        className="flex flex-col justify-between lg:col-span-5"
      >
        <div id="metodo-cabecalho" title={title}>
          <p title={eyebrow} className="eyebrow text-fba-gold">
            {eyebrow}
          </p>
          <h2
            title={title}
            className="font-display mt-3 text-[clamp(2rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em] text-white"
          >
            {title}
          </h2>
          <p title={description} className="mt-5 text-base leading-relaxed text-fba-text-inverse-muted">
            {description}
          </p>

          <div id="metodo-acao" title={ctaLabel} className="mt-9">
            <Link
              href={ctaHref}
              title={ctaLabel}
              className="btn-tactile group inline-flex items-center gap-2.5 bg-white px-6 py-3.5 text-sm font-bold text-fba-bordo-deep hover:bg-fba-surface-tint"
            >
              {ctaLabel}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <p
          title={`Etapa selecionada: 0${activeIndex + 1} de 0${rows.length}`}
          className="mt-10 hidden text-xs font-medium uppercase tracking-wider text-fba-gold/80 lg:block"
        >
          Etapa selecionada •{" "}
          <span title="Contador da etapa selecionada" className="font-display italic text-sm text-white">
            0{activeIndex + 1} / 0{rows.length}
          </span>
        </p>
      </div>

      {/* Right Editorial Hairline Stepper */}
      <div
        id="metodo-etapas"
        title="Etapas do atendimento"
        className="divide-y divide-white/20 border-y border-white/20 lg:col-span-7"
      >
        {rows.map((row, idx) => {
          const isActive = idx === activeIndex;
          const chapterNum = String(idx + 1).padStart(2, "0");

          return (
            <button
              key={row.tag}
              type="button"
              title={`${row.tag}: ${row.title}`}
              aria-expanded={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`group relative grid w-full cursor-pointer gap-4 px-4 py-6 text-left transition-colors duration-200 sm:grid-cols-12 sm:items-start sm:px-5 ${
                isActive ? "bg-fba-bordo-deep/35" : "hover:bg-white/[0.04]"
              }`}
            >
              {isActive ? (
                <motion.span
                  title="Etapa ativa"
                  layoutId="method-active-rail"
                  transition={{ type: "spring", stiffness: 520, damping: 40 }}
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[2px] bg-fba-gold"
                />
              ) : null}

              <div
                id={`metodo-etapa-numero-${chapterNum}`}
                title={`Etapa ${chapterNum}`}
                className="flex items-baseline gap-3 sm:col-span-2"
              >
                <span
                  title={`Número ${chapterNum}`}
                  className={`font-display text-3xl italic leading-none tabular-nums transition-colors duration-200 ${
                    isActive
                      ? "text-fba-gold"
                      : "text-white/35 group-hover:text-fba-gold/80"
                  }`}
                >
                  {chapterNum}
                </span>
              </div>

              <div
                id={`metodo-etapa-conteudo-${chapterNum}`}
                title={row.title}
                className="sm:col-span-10"
              >
                <div
                  id={`metodo-etapa-cabecalho-${chapterNum}`}
                  title={row.eyebrow}
                  className="flex items-start justify-between gap-4"
                >
                  <div id={`metodo-etapa-titulos-${chapterNum}`} title={row.title}>
                    <p title={row.eyebrow} className="text-[11px] font-bold uppercase tracking-[0.12em] text-fba-gold">
                      {row.eyebrow}
                    </p>
                    <h3
                      title={row.title}
                      className="font-display mt-1.5 text-xl font-normal leading-snug text-white sm:text-2xl"
                    >
                      {row.title}
                    </h3>
                  </div>
                  <ChevronRight
                    className={`mt-1.5 h-4 w-4 shrink-0 text-fba-gold transition-transform duration-200 ease-[var(--ease-out)] ${
                      isActive
                        ? "rotate-90"
                        : "opacity-55 group-hover:translate-x-0.5 group-hover:opacity-100"
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div
                  id={`metodo-etapa-detalhe-box-${chapterNum}`}
                  title="Detalhe da etapa"
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-out)] ${
                    isActive
                      ? "mt-3 grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div id={`metodo-etapa-detalhe-inner-${chapterNum}`} title="Conteúdo da etapa" className="overflow-hidden">
                    <p
                      title={row.detail}
                      className="border-t border-white/15 pt-3 text-sm leading-relaxed text-fba-text-inverse-muted"
                    >
                      {row.detail}
                    </p>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
