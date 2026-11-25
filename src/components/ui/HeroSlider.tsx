"use client";

import Link from"next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from"lucide-react";
import { useEffect, useState } from"react";
import { FbaWatermark } from"@/components/brand/FbaWatermark";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";

interface HeroSlide {
 eyebrow: string;
 title: string;
 highlight: string;
 description: string;
 ctaLabel: string;
 ctaHref: string;
 secondaryLabel: string;
 secondaryHref: string;
 chapter: string;
 panelTitle: string;
 panelItems: string[];
}

const heroSlides: HeroSlide[] = [
 {
 eyebrow:"Direito Societário • Holding Familiar • Governança",
 title:"Arquitetura jurídica para empresas,",
 highlight:"famílias e legados.",
 description:
"Estruturamos holdings familiares, acordos de sócios e governança corporativa com rigor técnico, discrição e atendimento direto pela liderança na Avenida Paulista.",
 ctaLabel:"Explorar Holding Familiar",
 ctaHref:"/atuacao/holding-familiar",
 secondaryLabel:"Agendar Reunião",
 secondaryHref:"/contato",
 chapter:"01",
 panelTitle:"Arquitetura Patrimonial",
 panelItems: [
"Doação de cotas com reserva de usufruto vitalício",
"Segregação entre patrimônio estratégico e risco operacional",
"Adequação legal frente ao ITCMD progressivo (EC 132/2023)",
 ],
 },
 {
 eyebrow:"Estrutura Empresarial • Acordos & Conselhos",
 title:"Segurança societária para crescer",
 highlight:"sem ruídos decisórios.",
 description:
"Desenhamos contratos sociais, acordos confidenciais de sócios e regras claras de entrada, saída e quóruns qualificados para sociedades fechadas e grupos familiares.",
 ctaLabel:"Explorar Direito Societário",
 ctaHref:"/atuacao/direito-societario",
 secondaryLabel:"Ver Todas as Áreas",
 secondaryHref:"/atuacao",
 chapter:"02",
 panelTitle:"Blindagem Societária",
 panelItems: [
"Acordo de Sócios privado com critérios claros de valuation",
"Regras de voto, preferência e saída programada",
"Cláusula compromissória de mediação e arbitragem",
 ],
 },
 {
 eyebrow:"Coesão Multigeracional • Reforma Tributária",
 title:"Governança que une tradição familiar",
 highlight:"e eficiência fiscal.",
 description:
"Conectamos Protocolo Familiar, Conselhos e Planejamento Sucessório para proteger a liquidez do grupo e preparar a transição entre gerações com previsibilidade.",
 ctaLabel:"Explorar Governança",
 ctaHref:"/atuacao/governanca-corporativa",
 secondaryLabel:"Ler Insights Técnicos",
 secondaryHref:"/insights",
 chapter:"03",
 panelTitle:"Continuidade Geracional",
 panelItems: [
"Separação prática entre Família, Propriedade e Gestão",
"Política formal de dividendos e reservas de liquidez",
"Critérios objetivos para herdeiros na administração",
 ],
 },
];

export function HeroSlider() {
 const [index, setIndex] = useState(0);
 const [paused, setPaused] = useState(false);

 useEffect(() => {
 if (paused) return;
 const timer = window.setInterval(() => {
 setIndex((prev) => (prev + 1) % heroSlides.length);
 }, 7500);
 return () => window.clearInterval(timer);
 }, [paused]);

 const current = heroSlides[index];

 function prevSlide() {
 setIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
 }

 function nextSlide() {
 setIndex((prev) => (prev + 1) % heroSlides.length);
 }

 return (
 <section
 id="home-hero"
 onMouseEnter={() => setPaused(true)}
 onMouseLeave={() => setPaused(false)}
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
 <div className="h-full w-6 bg-gradient-to-b from-fba-bordo via-fba-bordo/30 to-transparent"/>
 <div className="h-full w-3 bg-gradient-to-b from-fba-gold/40 via-fba-bordo/20 to-transparent"/>
 <div className="h-full w-10 bg-gradient-to-b from-fba-bordo/80 via-fba-bordo-dark/40 to-transparent"/>
 </div>
 </div>

 <div className="container-fba relative z-10">
<FadeInOnScroll>
 <div className="grid items-center gap-12 lg:grid-cols-12">
 {/* Left Editorial Column */}
 <div key={current.chapter} className="lg:col-span-7">
 <p className="eyebrow text-fba-gold">{current.eyebrow}</p>
 <h1 className="font-display mt-4 text-[clamp(2.35rem,4.6vw,3.65rem)] font-bold leading-[1.1] tracking-tight text-white">
 {current.title}{""}
 <span className="italic text-fba-gold">{current.highlight}</span>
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
 <ArrowRight className="h-4 w-4"aria-hidden="true"/>
 </Link>
 <Link
 href={current.secondaryHref}
 className="inline-flex items-center justify-center gap-2 border border-white/25 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:border-fba-gold hover:text-fba-gold"
 >
 {current.secondaryLabel}
 </Link>
 </div>
 </div>

 {/* Right Architectural Brief Panel */}
 <div className="lg:col-span-5">
 <div className="-[12px] border border-white/15 bg-white/[0.04] p-7 backdrop-blur-sm sm:p-8">
 <div className="flex items-center justify-between border-b border-white/15 pb-4">
 <span className="eyebrow text-fba-gold">{current.panelTitle}</span>
 <span className="font-display text-3xl font-bold italic text-fba-gold">
 {current.chapter}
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
 <div className="mt-7 border-t border-white/10 pt-4 text-xs uppercase tracking-widest text-fba-text-inverse-muted/75">
 Avenida Paulista • São Paulo, SP
 </div>
 </div>
 </div>
 </div>

 {/* Noerr-style Carousel Controls & Rectangular Pagination Bars */}
 <div className="mt-14 flex items-center justify-between border-t border-white/10 pt-6">
 <div className="flex items-center gap-2.5"role="tablist"aria-label="Selecionar destaque">
 {heroSlides.map((slide, idx) => {
 const active = idx === index;
 return (
 <button
 key={slide.chapter}
 type="button"
 role="tab"
 aria-selected={active}
 aria-label={`Slide ${idx + 1}: ${slide.panelTitle}`}
 onClick={() => setIndex(idx)}
 className={`transition-all duration-300 ${
 active
 ?"h-2.5 w-8 bg-fba-gold"
 :"h-1.5 w-4 bg-white/30 hover:bg-white/60"
 }`}
 />
 );
 })}
 <span className="ml-3 text-xs font-medium text-fba-text-inverse-muted">
 0{index + 1} / 0{heroSlides.length}
 </span>
 </div>

 <div className="flex items-center gap-2">
 <button
 type="button"
 onClick={prevSlide}
 aria-label="Slide anterior"
 className="inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:border-fba-gold hover:bg-fba-bordo"
 >
 <ChevronLeft className="h-5 w-5"aria-hidden="true"/>
 </button>
 <button
 type="button"
 onClick={nextSlide}
 aria-label="Próximo slide"
 className="inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-white/5 text-white transition-colors hover:border-fba-gold hover:bg-fba-bordo"
 >
 <ChevronRight className="h-5 w-5"aria-hidden="true"/>
 </button>
 </div>
 </div>
 </FadeInOnScroll>
</div>
 </section>
 );
}
