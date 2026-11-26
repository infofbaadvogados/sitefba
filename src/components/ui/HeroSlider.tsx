"use client";

import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { getHeroSlides } from "@/lib/content/home";

const heroSlides = getHeroSlides();

const SWIPE_THRESHOLD = 48;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? "-100%" : "100%",
    opacity: 0,
  }),
};

const reducedMotionVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 },
};

export function HeroSlider() {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isHorizontalSwipe = useRef<boolean | null>(null);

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

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % heroSlides.length, 1]);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [paused, index]);

  function handleTouchStart(e: React.TouchEvent<HTMLDivElement>) {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
    isHorizontalSwipe.current = null;
    setPaused(true);
  }

  function handleTouchMove(e: React.TouchEvent<HTMLDivElement>) {
    const touch = e.touches[0];
    if (!touch || touchStartX.current === null || touchStartY.current === null) {
      return;
    }

    const deltaX = touch.clientX - touchStartX.current;
    const deltaY = touch.clientY - touchStartY.current;

    if (isHorizontalSwipe.current === null) {
      if (Math.abs(deltaX) > 10 || Math.abs(deltaY) > 10) {
        isHorizontalSwipe.current = Math.abs(deltaX) > Math.abs(deltaY);
      }
    }

    if (isHorizontalSwipe.current) {
      // Gentle resistance while dragging the active slide
      const damped = Math.max(-140, Math.min(140, deltaX * 0.65));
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
      if (deltaX <= -SWIPE_THRESHOLD) {
        nextSlide();
      } else if (deltaX >= SWIPE_THRESHOLD) {
        prevSlide();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
    isHorizontalSwipe.current = null;
    setDragOffset(0);
    setPaused(false);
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
    <section
      id="home-hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label="Destaques FBA Advogados"
      className="relative scroll-mt-24 overflow-hidden bg-fba-bordo-deep pb-16 pt-14 lg:pb-24 lg:pt-20"
    >
      <FbaWatermark
        variant="dark"
        className="absolute -right-24 top-1/2 w-[660px] -translate-y-1/2"
      />

      {/* Signature Subtle Vertical Slit Accent inspired by Noerr, in FBA Bordô/Gold */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 overflow-hidden lg:block"
      >
        <div className="flex h-full justify-end gap-3 pr-10 opacity-30">
          <div className="h-full w-6 bg-gradient-to-b from-fba-bordo via-fba-bordo/30 to-transparent" />
          <div className="h-full w-3 bg-gradient-to-b from-fba-gold/40 via-fba-bordo/20 to-transparent" />
          <div className="h-full w-10 bg-gradient-to-b from-fba-bordo/80 via-fba-bordo-dark/40 to-transparent" />
        </div>
      </div>

      <div className="container-fba relative z-10">
        <FadeInOnScroll>
          {/* Horizontal Slide Viewport with Touch Swipe Support */}
          <div
            className="relative overflow-hidden touch-pan-y select-none sm:select-auto"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
          >
            <div
              style={
                dragOffset !== 0
                  ? {
                      transform: `translate3d(${dragOffset}px, 0, 0)`,
                      transition: "none",
                    }
                  : {
                      transform: "translate3d(0, 0, 0)",
                      transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }
              }
            >
              <AnimatePresence
                initial={false}
                custom={direction}
                mode="popLayout"
              >
                <motion.div
                  key={current.chapter}
                  custom={direction}
                  variants={
                    prefersReducedMotion ? reducedMotionVariants : slideVariants
                  }
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: {
                      type: "tween",
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    },
                    opacity: { duration: 0.35 },
                  }}
                  role="tabpanel"
                  aria-roledescription="slide"
                  aria-label={`Slide ${index + 1} de ${heroSlides.length}: ${current.panelTitle}`}
                  className="grid w-full items-center gap-12 lg:grid-cols-12"
                >
                  {/* Left Editorial Column */}
                  <div className="lg:col-span-7">
                    <p className="eyebrow text-fba-gold">{current.eyebrow}</p>
                    <h1 className="font-display mt-4 text-[clamp(2.35rem,4.6vw,3.65rem)] font-bold leading-[1.1] tracking-tight text-white">
                      {current.title}{" "}
                      <span className="italic text-fba-gold">
                        {current.highlight}
                      </span>
                    </h1>
                    <p className="mt-6 max-w-2xl text-base leading-relaxed text-fba-text-inverse-muted sm:text-lg">
                      {current.description}
                    </p>

                    <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                      <Link
                        href={current.ctaHref}
                        className="inline-flex items-center justify-center gap-2 bg-fba-bordo px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-fba-bordo-hover"
                      >
                        {current.ctaLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href={current.secondaryHref}
                        className="inline-flex items-center justify-center gap-2 border border-white/25 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-fba-gold hover:text-fba-gold"
                      >
                        {current.secondaryLabel}
                      </Link>
                    </div>
                  </div>

                  {/* Right Architectural Brief Panel (oculto no mobile) */}
                  <div className="hidden lg:col-span-5 lg:block">
                    <div className="border border-white/15 bg-white/[0.04] p-7 backdrop-blur-sm sm:p-8">
                      <div className="flex items-center justify-between border-b border-white/15 pb-4">
                        <span className="eyebrow text-fba-gold">
                          {current.panelTitle}
                        </span>
                      </div>
                      <ul className="mt-6 space-y-4">
                        {current.panelItems.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-relaxed text-fba-text-inverse-muted"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-fba-gold"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Noerr-style Carousel Controls & Rectangular Pagination Bars */}
          <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/10 pt-6 lg:mt-14">
            <div
              className="flex items-center gap-1.5 sm:gap-2"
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
                    aria-selected={active}
                    aria-label={`Slide ${idx + 1}: ${slide.panelTitle}`}
                    onClick={() => goToSlide(idx)}
                    className="group flex cursor-pointer touch-manipulation items-center py-3 px-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fba-gold"
                  >
                    <span
                      className={`block transition-all duration-300 ${
                        active
                          ? "h-2.5 w-8 bg-fba-gold"
                          : "h-1.5 w-4 bg-white/30 group-hover:bg-white/60"
                      }`}
                    />
                  </button>
                );
              })}
              <span className="ml-2 text-xs font-medium text-fba-text-inverse-muted sm:ml-3">
                0{index + 1} / 0{heroSlides.length}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Slide anterior"
                className="inline-flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:border-fba-gold hover:bg-fba-bordo active:scale-95 active:border-fba-gold active:bg-fba-bordo"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Próximo slide"
                className="inline-flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:border-fba-gold hover:bg-fba-bordo active:scale-95 active:border-fba-gold active:bg-fba-bordo"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}
