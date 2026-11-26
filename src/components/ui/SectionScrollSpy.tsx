"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export interface ScrollSpySection {
  id: string;
  label: string;
  number?: string;
}

interface SectionScrollSpyProps {
  id?: string;
  sections: ScrollSpySection[];
  ariaLabel?: string;
}

export function SectionScrollSpy({
  id = "navegacao-capitulos",
  sections,
  ariaLabel = "Navegação de capítulos da página",
}: SectionScrollSpyProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    if (sections.length === 0) return;

    const elements = sections
      .map((sec) => document.getElementById(sec.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-130px 0px -55% 0px",
        threshold: 0,
      },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [sections]);

  if (sections.length < 2) return null;

  return (
    <nav
      id={id}
      title={ariaLabel}
      aria-label={ariaLabel}
      className="sticky top-[74px] z-30 border-y border-fba-border bg-white/95 backdrop-blur-md"
    >
      <div
        id={`${id}-container`}
        title="Container dos links de navegação da página"
        className="container-fba"
      >
        <ul
          title="Capítulos da página"
          className="no-scrollbar flex items-center gap-1 overflow-x-auto sm:gap-2"
        >
          {sections.map((section) => {
            const isActive = activeId === section.id;
            return (
              <li key={section.id} title={section.label} className="shrink-0">
                <a
                  href={`#${section.id}`}
                  title={`Ir para a seção: ${section.label}`}
                  onClick={() => setActiveId(section.id)}
                  className={`relative inline-flex items-center gap-1.5 px-3 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors duration-150 ${
                    isActive
                      ? "text-fba-bordo"
                      : "text-fba-text-muted hover:text-fba-text"
                  }`}
                >
                  {section.number ? (
                    <span title={`Capítulo ${section.number}`} className="font-mono text-[11px] opacity-65">
                      {section.number}
                    </span>
                  ) : null}
                  <span title={section.label}>{section.label}</span>
                  {isActive ? (
                    <motion.span
                      title="Seção visível no momento"
                      layoutId="dossier-chapter-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 520,
                        damping: 40,
                      }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-fba-bordo"
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
