"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { insightArticles } from "@/data/insights";
import { practiceAreas } from "@/data/practices";
import { siteConfig } from "@/data/site";

type MegaMenuKey = "atuacao" | "insights" | "escritorio" | null;

interface MegaColumn {
  heading: string;
  href: string;
  links: { label: string; href: string; sub?: string }[];
}

const megaMenus: Record<
  Exclude<MegaMenuKey, null>,
  { colsClass: string; columns: MegaColumn[] }
> = {
  atuacao: {
    colsClass: "grid-cols-1 md:grid-cols-3",
    columns: [
      {
        heading: "Patrimônio & Sucessão",
        href: "/atuacao/holding-familiar",
        links: [
          {
            label: "Holding Familiar e Proteção Patrimonial",
            href: "/atuacao/holding-familiar",
            sub: "Controladoras, imóveis e reserva de usufruto",
          },
          {
            label: "Planejamento Sucessório e Tributário",
            href: "/atuacao/planejamento-sucessorio",
            sub: "ITCMD progressivo, doações e Reforma Tributária",
          },
          {
            label: "Cláusulas Restritivas e Blindagem",
            href: "/atuacao/holding-familiar#servicos",
          },
          {
            label: "Comparativo: Pessoa Física vs. Holding",
            href: "/atuacao/holding-familiar#comparativo",
          },
        ],
      },
      {
        heading: "Societário & Governança",
        href: "/atuacao/direito-societario",
        links: [
          {
            label: "Direito Societário e Empresarial",
            href: "/atuacao/direito-societario",
            sub: "Contratos sociais, acordos de sócios e quóruns",
          },
          {
            label: "Governança Corporativa e Familiar",
            href: "/atuacao/governanca-corporativa",
            sub: "Protocolo familiar, conselhos e profissionalização",
          },
          {
            label: "Contrato Social vs. Acordo de Sócios",
            href: "/atuacao/direito-societario#comparativo",
          },
          {
            label: "Modelo dos Três Círculos",
            href: "/atuacao/governanca-corporativa#servicos",
          },
        ],
      },
      {
        heading: "Operações & Visão Geral",
        href: "/atuacao",
        links: [
          {
            label: "Contratos Empresariais, M&A e Reorganizações",
            href: "/atuacao/contratos-e-operacoes",
            sub: "Cisões, incorporações, due diligence e SPA",
          },
          {
            label: "Todas as Áreas de Atuação",
            href: "/atuacao",
            sub: "Panorama integrado das 5 frentes do escritório",
          },
          {
            label: "Agendar Diagnóstico Jurídico",
            href: "/contato",
          },
        ],
      },
    ],
  },
  insights: {
    colsClass: "grid-cols-1 md:grid-cols-2 max-w-4xl",
    columns: [
      {
        heading: "Temas em Foco",
        href: "/insights",
        links: insightArticles.map((article) => ({
          label: article.title,
          href: `/insights/${article.slug}`,
          sub: `${article.category} • ${article.readTime}`,
        })),
      },
      {
        heading: "Navegar por Assunto",
        href: "/insights",
        links: [
          { label: "Todas as Publicações e Notas Técnicas", href: "/insights" },
          {
            label: "Holding Familiar e Usufruto",
            href: "/atuacao/holding-familiar",
          },
          {
            label: "Reforma Tributária e ITCMD",
            href: "/atuacao/planejamento-sucessorio",
          },
          {
            label: "Governança e Protocolo Familiar",
            href: "/atuacao/governanca-corporativa",
          },
        ],
      },
    ],
  },
  escritorio: {
    colsClass: "grid-cols-1 md:grid-cols-2 max-w-4xl",
    columns: [
      {
        heading: "O Escritório",
        href: "/escritorio",
        links: [
          { label: "Quem Somos e Método Consultivo", href: "/escritorio" },
          { label: "Sócios e Liderança Técnica", href: "/equipe" },
          { label: "Política de Privacidade (LGPD)", href: "/privacidade" },
          { label: "Aviso Legal e Sigilo Profissional", href: "/aviso-legal" },
        ],
      },
      {
        heading: "Sede & Atendimento",
        href: "/contato",
        links: [
          {
            label: "Sede Avenida Paulista — São Paulo",
            href: "/contato",
            sub: "Av. Paulista, 1765, 7º andar, Conj. 72",
          },
          {
            label: "Agendar Reunião Estratégica",
            href: "/contato",
            sub: "Presencial ou videoconferência reservada",
          },
        ],
      },
    ],
  },
};

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuState, setMenuState] = useState<{
    path: string;
    active: MegaMenuKey;
  }>({ path: "", active: null });
  const [searchState, setSearchState] = useState<{
    path: string;
    open: boolean;
  }>({ path: "", open: false });
  const [mobileState, setMobileState] = useState<{
    path: string;
    open: boolean;
  }>({ path: "", open: false });
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const activeMegaMenu = menuState.path === pathname ? menuState.active : null;
  const searchOpen = searchState.path === pathname && searchState.open;
  const mobileOpen = mobileState.path === pathname && mobileState.open;

  const isOverlayOpen = Boolean(activeMegaMenu || searchOpen || mobileOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuState({ path: pathname, active: null });
        setSearchState({ path: pathname, open: false });
        setMobileState({ path: pathname, open: false });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized)
      return {
        practices: practiceAreas.slice(0, 3),
        insights: insightArticles.slice(0, 2),
      };

    const practices = practiceAreas.filter(
      (area) =>
        area.title.toLowerCase().includes(normalized) ||
        area.summary.toLowerCase().includes(normalized) ||
        area.eyebrow.toLowerCase().includes(normalized) ||
        area.deliverables.some(
          (d) =>
            d.title.toLowerCase().includes(normalized) ||
            d.description.toLowerCase().includes(normalized),
        ),
    );

    const insights = insightArticles.filter(
      (article) =>
        article.title.toLowerCase().includes(normalized) ||
        article.category.toLowerCase().includes(normalized) ||
        article.excerpt.toLowerCase().includes(normalized),
    );

    return { practices, insights };
  }, [query]);

  function openMega(key: MegaMenuKey) {
    setSearchState({ path: pathname, open: false });
    setMenuState({ path: pathname, active: key });
  }

  function closeAll() {
    setMenuState({ path: pathname, active: null });
    setSearchState({ path: pathname, open: false });
    setMobileState({ path: pathname, open: false });
  }

  const useLightBar = scrolled && !activeMegaMenu && !searchOpen && !mobileOpen;

  return (
    <>
      <header
        id="navbar-principal"
        onMouseLeave={() => {
          if (activeMegaMenu) setMenuState({ path: pathname, active: null });
        }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          useLightBar
            ? "border-b border-fba-border bg-white/95 backdrop-blur-md"
            : "border-b border-white/10 bg-fba-bordo-deep"
        }`}
      >
        <div
          className={`container-fba flex items-center justify-between gap-6 transition-[height] duration-200 ${
            scrolled && !isOverlayOpen ? "h-[74px]" : "h-[92px]"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            onClick={closeAll}
            className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fba-gold"
            aria-label="FBA Advogados — Página Inicial"
          >
            <Image
              src="/images/fba-logo.png"
              alt="FBA Advogados"
              width={176}
              height={46}
              priority
              className={`h-9 w-auto transition-[filter] duration-200 ${
                useLightBar ? "" : "brightness-0 invert"
              }`}
            />
          </Link>

          {/* Desktop Navigation (Noerr mega-menu dynamics + FBA colors) */}
          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Navegação principal"
          >
            {/* Atuação (Mega-Menu) */}
            <Link
              href="/atuacao"
              onMouseEnter={() => openMega("atuacao")}
              onFocus={() => openMega("atuacao")}
              onClick={closeAll}
              className={`relative inline-flex items-center gap-1.5 py-2 text-[15px] font-medium transition-colors ${
                activeMegaMenu === "atuacao" || pathname.startsWith("/atuacao")
                  ? useLightBar
                    ? "text-fba-bordo"
                    : "text-white"
                  : useLightBar
                    ? "text-fba-text hover:text-fba-bordo"
                    : "text-fba-text-inverse-muted hover:text-white"
              }`}
            >
              <span>Atuação</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  activeMegaMenu === "atuacao"
                    ? "rotate-180 text-fba-gold"
                    : "opacity-70"
                }`}
                aria-hidden="true"
              />
              {activeMegaMenu === "atuacao" ||
              pathname.startsWith("/atuacao") ? (
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] ${
                    useLightBar ? "bg-fba-bordo" : "bg-fba-gold"
                  }`}
                />
              ) : null}
            </Link>

            {/* Insights (Mega-Menu) */}
            <Link
              href="/insights"
              onMouseEnter={() => openMega("insights")}
              onFocus={() => openMega("insights")}
              onClick={closeAll}
              className={`relative inline-flex items-center gap-1.5 py-2 text-[15px] font-medium transition-colors ${
                activeMegaMenu === "insights" ||
                pathname.startsWith("/insights")
                  ? useLightBar
                    ? "text-fba-bordo"
                    : "text-white"
                  : useLightBar
                    ? "text-fba-text hover:text-fba-bordo"
                    : "text-fba-text-inverse-muted hover:text-white"
              }`}
            >
              <span>Insights</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  activeMegaMenu === "insights"
                    ? "rotate-180 text-fba-gold"
                    : "opacity-70"
                }`}
                aria-hidden="true"
              />
              {activeMegaMenu === "insights" ||
              pathname.startsWith("/insights") ? (
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] ${
                    useLightBar ? "bg-fba-bordo" : "bg-fba-gold"
                  }`}
                />
              ) : null}
            </Link>

            {/* Equipe (Link direto como"Professionals"na Noerr) */}
            <Link
              href="/equipe"
              onMouseEnter={() => openMega(null)}
              onClick={closeAll}
              className={`relative py-2 text-[15px] font-medium transition-colors ${
                pathname === "/equipe"
                  ? useLightBar
                    ? "text-fba-bordo"
                    : "text-white"
                  : useLightBar
                    ? "text-fba-text hover:text-fba-bordo"
                    : "text-fba-text-inverse-muted hover:text-white"
              }`}
            >
              Equipe
              {pathname === "/equipe" ? (
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] ${
                    useLightBar ? "bg-fba-bordo" : "bg-fba-gold"
                  }`}
                />
              ) : null}
            </Link>

            {/* O Escritório (Mega-Menu) */}
            <Link
              href="/escritorio"
              onMouseEnter={() => openMega("escritorio")}
              onFocus={() => openMega("escritorio")}
              onClick={closeAll}
              className={`relative inline-flex items-center gap-1.5 py-2 text-[15px] font-medium transition-colors ${
                activeMegaMenu === "escritorio" || pathname === "/escritorio"
                  ? useLightBar
                    ? "text-fba-bordo"
                    : "text-white"
                  : useLightBar
                    ? "text-fba-text hover:text-fba-bordo"
                    : "text-fba-text-inverse-muted hover:text-white"
              }`}
            >
              <span>O Escritório</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  activeMegaMenu === "escritorio"
                    ? "rotate-180 text-fba-gold"
                    : "opacity-70"
                }`}
                aria-hidden="true"
              />
              {activeMegaMenu === "escritorio" || pathname === "/escritorio" ? (
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] ${
                    useLightBar ? "bg-fba-bordo" : "bg-fba-gold"
                  }`}
                />
              ) : null}
            </Link>
          </nav>

          {/* Utility Controls (Search Drawer + CTA + Mobile Menu) */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setMenuState({ path: pathname, active: null });
                setMobileState({ path: pathname, open: false });
                setSearchState((prev) => ({
                  path: pathname,
                  open: !(prev.path === pathname && prev.open),
                }));
              }}
              aria-expanded={searchOpen}
              aria-label="Buscar no site"
              className={`inline-flex h-11 w-11 items-center justify-center transition-colors ${
                searchOpen
                  ? " text-white"
                  : useLightBar
                    ? "text-fba-text hover:text-fba-bordo"
                    : " text-white hover:text-fba-gold"
              }`}
            >
              {searchOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Search className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <Link
              href="/contato"
              onClick={closeAll}
              className="hidden items-center justify-center bg-fba-bordo px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-fba-bordo-hover lg:inline-flex"
            >
              Contato
            </Link>

            <button
              type="button"
              onClick={() => {
                setMenuState({ path: pathname, active: null });
                setSearchState({ path: pathname, open: false });
                setMobileState((prev) => ({
                  path: pathname,
                  open: !(prev.path === pathname && prev.open),
                }));
              }}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
              className={`inline-flex h-11 w-11 items-center justify-center border lg:hidden ${
                useLightBar
                  ? "border-fba-border text-fba-text"
                  : "border-white/20 text-white"
              }`}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* FULL-WIDTH MEGA-MENU DRAWER (Noerr architectural typography, FBA #240811) */}
        {activeMegaMenu ? (
          <div className="hidden border-t border-white/10 bg-fba-bordo-deep text-white lg:block">
            <div className="container-fba relative py-12">
              <button
                type="button"
                onClick={() => setMenuState({ path: pathname, active: null })}
                aria-label="Fechar menu"
                className="absolute right-12 top-8 inline-flex h-9 w-9 items-center justify-center border border-white/15 text-fba-text-inverse-muted transition-colors hover:border-fba-gold hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div
                className={`grid gap-12 ${megaMenus[activeMegaMenu].colsClass}`}
              >
                {megaMenus[activeMegaMenu].columns.map((col) => (
                  <div key={col.heading}>
                    <Link
                      href={col.href}
                      onClick={closeAll}
                      className="group inline-flex items-center gap-2 text-base font-bold text-white transition-colors hover:text-fba-gold"
                    >
                      <span className="font-display text-lg">
                        {col.heading}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-fba-gold transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                    <div className="mt-3 h-px w-full bg-white/10" />
                    <ul className="mt-5 space-y-3.5">
                      {col.links.map((item) => (
                        <li key={item.href + item.label}>
                          <Link
                            href={item.href}
                            onClick={closeAll}
                            className="group block"
                          >
                            <span className="link-underline text-sm font-medium text-fba-text-inverse-muted transition-colors group-hover:text-white">
                              {item.label}
                            </span>
                            {item.sub ? (
                              <span className="mt-0.5 block text-xs text-fba-text-inverse-muted/65">
                                {item.sub}
                              </span>
                            ) : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {/* FULL-WIDTH SEARCH DRAWER (Noerr Search Drawer adapted to FBA) */}
        {searchOpen ? (
          <div className="border-t border-white/10 bg-fba-bordo-deep text-white">
            <div className="container-fba py-10">
              <div className="flex items-center gap-4 border-b border-white/25 pb-4">
                <Search
                  className="h-6 w-6 shrink-0 text-fba-gold"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar por Holding Familiar, Acordo de Sócios, ITCMD, Governança..."
                  className="w-full bg-transparent text-xl font-medium text-white placeholder:text-fba-text-inverse-muted/60 focus:outline-none sm:text-2xl"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-xs font-bold uppercase tracking-wider text-fba-gold hover:text-white"
                  >
                    Limpar
                  </button>
                ) : null}
              </div>

              <div className="mt-8 grid gap-10 md:grid-cols-2">
                <div>
                  <p className="eyebrow text-fba-gold">
                    {query
                      ? "Áreas de Atuação Encontradas"
                      : "Áreas Mais Procuradas"}
                  </p>
                  {searchResults.practices.length > 0 ? (
                    <ul className="mt-4 space-y-3">
                      {searchResults.practices.map((area) => (
                        <li key={area.slug}>
                          <Link
                            href={`/atuacao/${area.slug}`}
                            onClick={closeAll}
                            className="group flex items-start justify-between gap-4 border border-white/10 px-4 py-3 transition-colors hover:border-fba-gold/60 hover:bg-white/5"
                          >
                            <div>
                              <span className="text-xs font-bold uppercase tracking-wider text-fba-gold">
                                {area.chapter} • {area.eyebrow}
                              </span>
                              <span className="mt-0.5 block text-sm font-bold text-white">
                                {area.title}
                              </span>
                            </div>
                            <ArrowRight
                              className="mt-1 h-4 w-4 shrink-0 text-fba-gold transition-transform group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-sm text-fba-text-inverse-muted">
                      Nenhuma área encontrada para “{query}”.
                    </p>
                  )}
                </div>

                <div>
                  <p className="eyebrow text-fba-gold">
                    {query
                      ? "Insights & Artigos Relacionados"
                      : "Publicações Recentes"}
                  </p>
                  {searchResults.insights.length > 0 ? (
                    <ul className="mt-4 space-y-3">
                      {searchResults.insights.map((article) => (
                        <li key={article.slug}>
                          <Link
                            href={`/insights/${article.slug}`}
                            onClick={closeAll}
                            className="group block border border-white/10 px-4 py-3 transition-colors hover:border-fba-gold/60 hover:bg-white/5"
                          >
                            <span className="text-xs font-bold uppercase tracking-wider text-fba-gold">
                              {article.category}
                            </span>
                            <span className="mt-0.5 block text-sm font-medium text-white group-hover:text-fba-gold">
                              {article.title}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-sm text-fba-text-inverse-muted">
                      Nenhum artigo encontrado para “{query}”.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* Mobile Drawer */}
        {mobileOpen ? (
          <div className="max-h-[calc(100vh-92px)] overflow-y-auto border-t border-white/10 bg-fba-bordo-deep text-white lg:hidden">
            <nav
              className="container-fba flex flex-col gap-2 py-6"
              aria-label="Navegação mobile"
            >
              {siteConfig.navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeAll}
                  className="-[10px] px-3 py-2.5 text-base font-bold text-white hover:bg-white/5"
                >
                  {item.label}
                </Link>
              ))}
              <div className="my-2 border-t border-white/10 pt-4">
                <p className="eyebrow px-3 pb-2 text-fba-gold">
                  Páginas de Atuação
                </p>
                {practiceAreas.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/atuacao/${area.slug}`}
                    onClick={closeAll}
                    className="block px-3 py-2 text-sm text-fba-text-inverse-muted hover:bg-white/5 hover:text-white"
                  >
                    {area.chapter} • {area.shortTitle}
                  </Link>
                ))}
              </div>
              <Link
                href="/contato"
                onClick={closeAll}
                className="mt-3 inline-flex w-full items-center justify-center bg-fba-bordo px-5 py-3.5 text-sm font-bold text-white"
              >
                Agendar Reunião Estratégica
              </Link>
            </nav>
          </div>
        ) : null}
      </header>

      {/* Dark Backdrop when Mega-Menu or Search Drawer is open */}
      {activeMegaMenu || searchOpen ? (
        <div
          aria-hidden="true"
          onClick={closeAll}
          className="fixed inset-0 z-40 bg-black/55 backdrop-blur-[2px] transition-opacity"
        />
      ) : null}
    </>
  );
}
