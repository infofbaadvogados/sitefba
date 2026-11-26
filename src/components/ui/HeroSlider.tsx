"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useRef, useState } from "react";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { SectionComment } from "@/components/seo/SectionComment";
import { getHeroSlides } from "@/lib/content/home";

const heroSlides = getHeroSlides();
const SWIPE_DISTANCE_PX = 44;
const SWIPE_VELOCITY_PX_MS = 0.35;
const AUTO_ADVANCE_MS = 7500;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 24 : -24,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: EASE_OUT,
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -18 : 18,
    opacity: 0,
    transition: {
      duration: 0.18,
      ease: EASE_OUT,
    },
  }),
};

const reducedMotionVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.16 } },
  exit: { opacity: 0, transition: { duration: 0.12 } },
};

export function HeroSlider() {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [touchPaused, setTouchPaused] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchStartTime = useRef<number>(0);
  const isHorizontalSwipe = useRef<boolean | null>(null);

  const isPaused = hoverPaused || touchPaused;

  const prevSlide = useCallback(() => {
    setSlide(([prev]) => [
      (prev - 1 + heroSlides.length) % heroSlides.length,
      -1,
    ]);
  }, []);

  const nextSlide = useCallback(() => {
    setSlide(([prev]) => [(prev + 1) % heroSlides.length, 1]);
  }, []);

  const goToSlide = useCallback((targetIndex: number) => {
    setSlide(([prev]) => {
      if (targetIndex === prev) return [prev, 1];
      return [targetIndex, targetIndex > prev ? 1 : -1];
    });
  }, []);

  function handleTouchStart(e: React.TouchEvent<HTMLDivElement>) {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
    touchStartTime.current = performance.now();
    isHorizontalSwipe.current = null;
    setTouchPaused(true);
  }

  function handleTouchMove(e: React.TouchEvent<HTMLDivElement>) {
    const touch = e.touches[0];
    if (
      !touch ||
      touchStartX.current === null ||
      touchStartY.current === null
    ) {
      return;
    }

    const deltaX = touch.clientX - touchStartX.current;
    const deltaY = touch.clientY - touchStartY.current;

    if (isHorizontalSwipe.current === null) {
      if (Math.abs(deltaX) > 8 || Math.abs(deltaY) > 8) {
        isHorizontalSwipe.current = Math.abs(deltaX) > Math.abs(deltaY);
      }
    }

    if (isHorizontalSwipe.current) {
      const damped = Math.max(-96, Math.min(96, deltaX * 0.45));
      setDragOffset(damped);
    }
  }

  function handleTouchEnd(e: React.TouchEvent<HTMLDivElement>) {
    const touch = e.changedTouches[0];
    if (
      touch &&
      touchStartX.current !== null &&
      isHorizontalSwipe.current
    ) {
      const deltaX = touch.clientX - touchStartX.current;
      const elapsedMs = Math.max(1, performance.now() - touchStartTime.current);
      const velocity = Math.abs(deltaX) / elapsedMs;
      const passedThreshold =
        Math.abs(deltaX) >= SWIPE_DISTANCE_PX ||
        (Math.abs(deltaX) >= 22 && velocity >= SWIPE_VELOCITY_PX_MS);

      if (passedThreshold) {
        if (deltaX < 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
    isHorizontalSwipe.current = null;
    setDragOffset(0);
    setTouchPaused(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLElement>) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    }
  }

  const current = heroSlides[index];

  return (
    <>
      <SectionComment title="Hero Principal — Destaques FBA Advogados" />
      <section
        id="home-hero"
        title="Seção principal — Destaques FBA Advogados"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        onFocusCapture={() => setHoverPaused(true)}
        onBlurCapture={() => setHoverPaused(false)}
        onKeyDown={handleKeyDown}
        aria-roledescription="carousel"
        aria-label="Destaques FBA Advogados"
        className="surface-grain relative scroll-mt-24 overflow-hidden bg-fba-bordo-deep pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16"
      >
        <FbaWatermark
          id="home-hero-watermark"
          variant="dark"
          className="absolute -left-24 bottom-0 w-[520px]"
        />

        <div
          id="home-hero-container"
          title="Container do carrossel principal"
          className="container-fba relative z-10"
        >
          {/* Slide Viewport */}
          <div
            id="home-hero-viewport"
            title="Área de exibição dos destaques"
            className="relative min-h-[540px] overflow-hidden touch-pan-y select-none sm:min-h-[520px] sm:select-auto lg:min-h-[440px]"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
          >
            <div
              id="home-hero-drag-track"
              title="Faixa interativa de deslize dos slides"
              style={
                dragOffset !== 0
                  ? {
                      transform: `translate3d(${dragOffset}px, 0, 0)`,
                      transition: "none",
                    }
                  : {
                      transform: "translate3d(0, 0, 0)",
                      transition: "transform 220ms var(--ease-out)",
                    }
              }
            >
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                  id={`home-hero-slide-${current.chapter}`}
                  title={`Destaque ${current.chapter}: ${current.panelTitle}`}
                  key={current.chapter}
                  custom={direction}
                  variants={
                    prefersReducedMotion ? reducedMotionVariants : slideVariants
                  }
                  initial="enter"
                  animate="center"
                  exit="exit"
                  role="tabpanel"
                  aria-roledescription="slide"
                  aria-label={current.panelTitle}
                  className="grid w-full items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Left Editorial Typography Column */}
                  <div
                    id="home-hero-texto"
                    title="Coluna de título e proposta de valor"
                    className="lg:col-span-7"
                  >
                    <p title={current.eyebrow} className="eyebrow text-fba-gold">
                      {current.eyebrow}
                    </p>

                    <h1
                      title={`${current.title} ${current.highlight}`}
                      className="font-display mt-5 text-[clamp(2.25rem,4.5vw,3.85rem)] font-normal leading-[1.08] tracking-[-0.022em] text-white"
                    >
                      {current.title}{" "}
                      <span title={current.highlight} className="italic text-fba-gold">
                        {current.highlight}
                      </span>
                    </h1>

                    <p
                      title="Resumo do destaque"
                      className="mt-5 max-w-xl text-base leading-[1.7] text-fba-text-inverse-muted sm:mt-6 sm:text-[17px]"
                    >
                      {current.description}
                    </p>

                    <div
                      id="home-hero-acoes"
                      title="Botões de ação do destaque"
                      className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-5"
                    >
                      <Link
                        href={current.ctaHref}
                        title={current.ctaLabel}
                        className="btn-tactile group inline-flex items-center justify-center gap-2.5 bg-fba-bordo px-7 py-3.5 text-sm font-bold text-white hover:bg-fba-bordo-hover"
                      >
                        {current.ctaLabel}
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                      <Link
                        href={current.secondaryHref}
                        title={current.secondaryLabel}
                        className="link-underline inline-flex items-center justify-center py-2 text-sm font-medium text-fba-text-inverse-muted transition-colors duration-150 hover:text-white"
                      >
                        {current.secondaryLabel}
                      </Link>
                    </div>
                  </div>

                  {/* Right Editorial Architectural Photograph */}
                  <div
                    id="home-hero-imagem"
                    title="Coluna da imagem editorial"
                    className="lg:col-span-5"
                  >
                    <Link
                      href={current.ctaHref}
                      title={`${current.panelTitle} — ${current.ctaLabel}`}
                      className="group relative block overflow-hidden border border-white/15 bg-fba-bordo-deep"
                    >
                      <div
                        id="home-hero-imagem-moldura"
                        title="Moldura da fotografia institucional"
                        className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-[4/4.35]"
                      >
                        {current.image ? (
                          <Image
                            src={current.image}
                            alt={current.imageAlt ?? current.panelTitle}
                            title={current.imageAlt ?? current.panelTitle}
                            fill
                            priority={index === 0}
                            sizes="(min-width: 1024px) 42vw, 100vw"
                            className="object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                          />
                        ) : null}
                        <div
                          id="home-hero-imagem-gradiente"
                          title="Sobreposição gradiente"
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-fba-bordo-deep/90 via-fba-bordo-deep/20 to-fba-bordo-deep/10"
                        />

                        {/* Minimalist Editorial Caption Overlay */}
                        <div
                          id="home-hero-imagem-legenda"
                          title="Legenda do destaque"
                          className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6"
                        >
                          <div id="home-hero-imagem-texto" title={current.panelTitle}>
                            <p title={current.panelTitle} className="eyebrow text-fba-gold">
                              {current.panelTitle}
                            </p>
                            {current.imageCaption ? (
                              <p
                                title={current.imageCaption}
                                className="mt-1 text-xs text-fba-text-inverse-muted/90"
                              >
                                {current.imageCaption}
                              </p>
                            ) : null}
                          </div>
                          <span
                            title="Abrir página do destaque"
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-white/25 bg-fba-bordo-deep/70 text-fba-gold transition-[background-color,border-color,color] duration-200 group-hover:border-fba-gold group-hover:bg-fba-bordo group-hover:text-white"
                          >
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Editorial Topic Tabs + Navigation Arrows */}
          <div
            id="home-hero-controles"
            title="Controles de navegação dos destaques"
            className="mt-10 border-t border-white/10 pt-5 lg:mt-12 lg:pt-6"
          >
            <div
              id="home-hero-controles-linha"
              title="Abas e setas do carrossel"
              className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between"
            >
              <div
                id="home-hero-abas"
                title="Selecionar destaque"
                className="grid flex-1 grid-cols-3 gap-3 sm:gap-5"
                role="tablist"
                aria-label="Selecionar destaque"
              >
                {heroSlides.map((slide, idx) => {
                  const active = idx === index;
                  return (
                    <button
                      key={slide.chapter}
                      type="button"
                      role="tab"
                      title={`Exibir destaque: ${slide.panelTitle}`}
                      aria-selected={active}
                      aria-label={slide.panelTitle}
                      onClick={() => goToSlide(idx)}
                      className="group flex min-h-[44px] cursor-pointer touch-manipulation flex-col justify-start text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fba-gold"
                    >
                      <span
                        title="Barra de progresso do slide"
                        className="relative block h-[2px] w-full overflow-hidden bg-white/15"
                      >
                        {active ? (
                          <span
                            key={`bar-${current.chapter}`}
                            title="Progresso atual do slide"
                            onAnimationEnd={() => {
                              if (!isPaused && !prefersReducedMotion) {
                                nextSlide();
                              }
                            }}
                            className="hero-progress-bar block h-full w-full bg-fba-gold"
                            style={{
                              animationDuration: `${AUTO_ADVANCE_MS}ms`,
                              animationPlayState: isPaused ? "paused" : "running",
                            }}
                          />
                        ) : (
                          <span
                            title="Indicador inativo"
                            className="block h-full w-full origin-left scale-x-0 bg-white/40 transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-x-100"
                          />
                        )}
                      </span>

                      <span
                        title={slide.panelTitle}
                        className={`mt-2.5 block truncate text-[11px] font-medium transition-colors duration-150 sm:text-xs ${
                          active
                            ? "text-white"
                            : "text-fba-text-inverse-muted/60 group-hover:text-white"
                        }`}
                      >
                        {slide.panelTitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                id="home-hero-setas"
                title="Botões de slide anterior e próximo"
                className="flex shrink-0 items-center justify-between gap-3 md:justify-end"
              >
                <span
                  title="Instrução para dispositivos móveis"
                  className="text-xs text-fba-text-inverse-muted/75 md:hidden"
                >
                  Deslize para explorar
                </span>

                <div
                  id="home-hero-botoes-navegacao"
                  title="Navegação por setas"
                  className="flex items-center gap-2"
                >
                  <button
                    type="button"
                    title="Slide anterior"
                    onClick={prevSlide}
                    aria-label="Slide anterior"
                    className="btn-tactile inline-flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center border border-white/20 bg-white/5 text-white hover:border-fba-gold hover:bg-fba-bordo"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    title="Próximo slide"
                    onClick={nextSlide}
                    aria-label="Próximo slide"
                    className="btn-tactile inline-flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center border border-white/20 bg-white/5 text-white hover:border-fba-gold hover:bg-fba-bordo"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
