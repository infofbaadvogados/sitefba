"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { getAllPractices, searchPractices } from "@/lib/content/practices";
import { getNavigationConfig } from "@/lib/content/site";
import type { MegaMenuColumn } from "@/types/content";

type MegaMenuKey = "atuacao" | "insights" | "escritorio" | null;

export interface NavbarInsightItem {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
}

interface NavbarProps {
  insights: NavbarInsightItem[];
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Navbar({ insights }: NavbarProps) {
  const pathname = usePathname();
  const navigation = getNavigationConfig();
  const practiceAreas = getAllPractices();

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

  const megaMenus = useMemo<
    Record<
      Exclude<MegaMenuKey, null>,
      { colsClass: string; columns: MegaMenuColumn[] }
    >
  >(
    () => ({
      atuacao: navigation.megaMenus.atuacao,
      insights: {
        colsClass: "grid-cols-1 md:grid-cols-2 max-w-4xl",
        columns: [
          {
            heading: "Artigos Recentes",
            href: "/insights",
            links: insights.slice(0, 4).map((article) => ({
              label: article.title,
              href: `/insights/${article.slug}`,
              sub: `${article.category} • ${article.readTime}`,
            })),
          },
          navigation.megaMenus.insightsExtraColumn,
        ],
      },
      escritorio: navigation.megaMenus.escritorio,
    }),
    [insights, navigation],
  );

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
        return;
      }

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMenuState({ path: pathname, active: null });
        setMobileState({ path: pathname, open: false });
        setSearchState((prev) => ({
          path: pathname,
          open: !(prev.path === pathname && prev.open),
        }));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      const id = window.requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(id);
    }
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const practices = searchPractices(query);

    if (!normalized) {
      return {
        practices,
        insights: insights.slice(0, 2),
      };
    }

    const filteredInsights = insights.filter(
      (article) =>
        article.title.toLowerCase().includes(normalized) ||
        article.category.toLowerCase().includes(normalized) ||
        article.excerpt.toLowerCase().includes(normalized),
    );

    return { practices, insights: filteredInsights };
  }, [query, insights]);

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

  const activeNavKey = activeMegaMenu
    ? activeMegaMenu
    : pathname.startsWith("/atuacao")
      ? "atuacao"
      : pathname.startsWith("/insights")
        ? "insights"
        : pathname === "/equipe"
          ? "equipe"
          : pathname === "/escritorio"
            ? "escritorio"
            : null;

  const indicatorColorClass = useLightBar ? "bg-fba-bordo" : "bg-fba-gold";

  return (
    <>
      <header
        id="navbar-principal"
        title="Cabeçalho e barra de navegação principal"
        onMouseLeave={() => {
          if (activeMegaMenu) setMenuState({ path: pathname, active: null });
        }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-200 ease-[var(--ease-out)] ${
          useLightBar
            ? "border-b border-fba-border bg-white/95 backdrop-blur-md"
            : "border-b border-white/10 bg-fba-bordo-deep"
        }`}
      >
        <div
          id="navbar-container"
          title="Container da barra de navegação"
          className={`container-fba flex items-center justify-between gap-6 transition-[height] duration-200 ease-[var(--ease-out)] ${
            scrolled && !isOverlayOpen ? "h-[74px]" : "h-[92px]"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            onClick={closeAll}
            title="FBA Advogados — Ir para a página inicial"
            className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fba-gold"
            aria-label="FBA Advogados — Página Inicial"
          >
            <Image
              src="/images/fba-logo.png"
              alt="FBA Advogados"
              title="Logotipo FBA Advogados"
              width={176}
              height={46}
              priority
              className={`h-9 w-auto transition-[filter] duration-200 ${
                useLightBar ? "" : "brightness-0 invert"
              }`}
            />
          </Link>

          {/* Desktop Navigation with gliding layoutId indicator */}
          <nav
            id="navbar-desktop"
            title="Navegação principal"
            className="hidden items-center gap-8 lg:flex"
            aria-label="Navegação principal"
          >
            {/* Atuação */}
            <Link
              href="/atuacao"
              title="Explorar Áreas de Atuação"
              onMouseEnter={() => openMega("atuacao")}
              onFocus={() => openMega("atuacao")}
              onClick={closeAll}
              className={`relative inline-flex items-center gap-1.5 py-2 text-[15px] font-medium transition-colors duration-150 ${
                activeNavKey === "atuacao"
                  ? useLightBar
                    ? "text-fba-bordo"
                    : "text-white"
                  : useLightBar
                    ? "text-fba-text hover:text-fba-bordo"
                    : "text-fba-text-inverse-muted hover:text-white"
              }`}
            >
              <span title="Atuação">Atuação</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] ${
                  activeMegaMenu === "atuacao"
                    ? "rotate-180 text-fba-gold"
                    : "opacity-70"
                }`}
                aria-hidden="true"
              />
              {activeNavKey === "atuacao" ? (
                <motion.span
                  title="Indicador de seção ativa"
                  layoutId="navbar-active-indicator"
                  transition={{ type: "spring", stiffness: 520, damping: 40 }}
                  className={`absolute inset-x-0 bottom-0 h-[2px] ${indicatorColorClass}`}
                />
              ) : null}
            </Link>

            {/* Artigos */}
            <Link
              href="/insights"
              title="Ler Artigos e Análises Jurídicas"
              onMouseEnter={() => openMega("insights")}
              onFocus={() => openMega("insights")}
              onClick={closeAll}
              className={`relative inline-flex items-center gap-1.5 py-2 text-[15px] font-medium transition-colors duration-150 ${
                activeNavKey === "insights"
                  ? useLightBar
                    ? "text-fba-bordo"
                    : "text-white"
                  : useLightBar
                    ? "text-fba-text hover:text-fba-bordo"
                    : "text-fba-text-inverse-muted hover:text-white"
              }`}
            >
              <span title="Artigos">Artigos</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] ${
                  activeMegaMenu === "insights"
                    ? "rotate-180 text-fba-gold"
                    : "opacity-70"
                }`}
                aria-hidden="true"
              />
              {activeNavKey === "insights" ? (
                <motion.span
                  title="Indicador de seção ativa"
                  layoutId="navbar-active-indicator"
                  transition={{ type: "spring", stiffness: 520, damping: 40 }}
                  className={`absolute inset-x-0 bottom-0 h-[2px] ${indicatorColorClass}`}
                />
              ) : null}
            </Link>

            {/* Equipe */}
            <Link
              href="/equipe"
              title="Conhecer Sócios e Equipe"
              onMouseEnter={() => openMega(null)}
              onClick={closeAll}
              className={`relative py-2 text-[15px] font-medium transition-colors duration-150 ${
                activeNavKey === "equipe"
                  ? useLightBar
                    ? "text-fba-bordo"
                    : "text-white"
                  : useLightBar
                    ? "text-fba-text hover:text-fba-bordo"
                    : "text-fba-text-inverse-muted hover:text-white"
              }`}
            >
              Equipe
              {activeNavKey === "equipe" ? (
                <motion.span
                  title="Indicador de seção ativa"
                  layoutId="navbar-active-indicator"
                  transition={{ type: "spring", stiffness: 520, damping: 40 }}
                  className={`absolute inset-x-0 bottom-0 h-[2px] ${indicatorColorClass}`}
                />
              ) : null}
            </Link>

            {/* O Escritório */}
            <Link
              href="/escritorio"
              title="Conhecer o Escritório"
              onMouseEnter={() => openMega("escritorio")}
              onFocus={() => openMega("escritorio")}
              onClick={closeAll}
              className={`relative inline-flex items-center gap-1.5 py-2 text-[15px] font-medium transition-colors duration-150 ${
                activeNavKey === "escritorio"
                  ? useLightBar
                    ? "text-fba-bordo"
                    : "text-white"
                  : useLightBar
                    ? "text-fba-text hover:text-fba-bordo"
                    : "text-fba-text-inverse-muted hover:text-white"
              }`}
            >
              <span title="O Escritório">O Escritório</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)] ${
                  activeMegaMenu === "escritorio"
                    ? "rotate-180 text-fba-gold"
                    : "opacity-70"
                }`}
                aria-hidden="true"
              />
              {activeNavKey === "escritorio" ? (
                <motion.span
                  title="Indicador de seção ativa"
                  layoutId="navbar-active-indicator"
                  transition={{ type: "spring", stiffness: 520, damping: 40 }}
                  className={`absolute inset-x-0 bottom-0 h-[2px] ${indicatorColorClass}`}
                />
              ) : null}
            </Link>
          </nav>

          {/* Utility Controls */}
          <div
            id="navbar-acoes"
            title="Controles de busca, contato e menu"
            className="flex items-center gap-3"
          >
            <button
              type="button"
              title="Abrir busca no site (Ctrl+K)"
              onClick={() => {
                setMenuState({ path: pathname, active: null });
                setMobileState({ path: pathname, open: false });
                setSearchState((prev) => ({
                  path: pathname,
                  open: !(prev.path === pathname && prev.open),
                }));
              }}
              aria-expanded={searchOpen}
              aria-label="Buscar no site (Ctrl+K)"
              className={`btn-tactile inline-flex h-10 cursor-pointer items-center gap-2 border px-3 text-xs font-medium ${
                searchOpen
                  ? "border-fba-gold/60 bg-white/10 text-white"
                  : useLightBar
                    ? "border-fba-border text-fba-text-muted hover:border-fba-bordo/50 hover:text-fba-bordo"
                    : "border-white/15 text-fba-text-inverse-muted hover:border-fba-gold/60 hover:text-white"
              }`}
            >
              {searchOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Search className="h-4 w-4" aria-hidden="true" />
              )}
              <span title="Buscar" className="hidden sm:inline">
                Buscar
              </span>
              <kbd
                title="Atalho Ctrl+K ou Command+K"
                className={`hidden border px-1.5 py-0.5 font-mono text-[10px] lg:inline-block ${
                  useLightBar && !searchOpen
                    ? "border-fba-border bg-fba-bg text-fba-text-muted"
                    : "border-white/20 bg-white/5 text-fba-gold"
                }`}
              >
                ⌘K
              </kbd>
            </button>

            <Link
              href="/contato"
              onClick={closeAll}
              title="Ir para a página de contato e agendamento"
              className="btn-tactile hidden items-center justify-center bg-fba-bordo px-5 py-2.5 text-sm font-bold text-white hover:bg-fba-bordo-hover lg:inline-flex"
            >
              Contato
            </Link>

            <button
              type="button"
              title={mobileOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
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
              className={`btn-tactile inline-flex h-10 w-10 cursor-pointer items-center justify-center border lg:hidden ${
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

        {/* FULL-WIDTH MEGA-MENU DRAWER */}
        <AnimatePresence>
          {activeMegaMenu ? (
            <motion.div
              id="navbar-megamenu"
              title={`Submenu de ${activeMegaMenu}`}
              key="mega-menu-shell"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              style={{ transformOrigin: "top center" }}
              className="hidden border-t border-white/10 bg-fba-bordo-deep text-white lg:block"
            >
              <div
                id="navbar-megamenu-container"
                title="Conteúdo do submenu"
                className="container-fba relative py-12"
              >
                <button
                  type="button"
                  title="Fechar submenu"
                  onClick={() => setMenuState({ path: pathname, active: null })}
                  aria-label="Fechar menu"
                  className="btn-tactile absolute right-12 top-8 inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-white/15 text-fba-text-inverse-muted hover:border-fba-gold hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>

                <motion.div
                  id="navbar-megamenu-colunas"
                  title="Colunas do submenu"
                  key={activeMegaMenu}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.16, ease: EASE_OUT }}
                  className={`grid gap-12 ${megaMenus[activeMegaMenu].colsClass}`}
                >
                  {megaMenus[activeMegaMenu].columns.map((col, colIdx) => (
                    <div
                      key={col.heading}
                      id={`navbar-megamenu-col-${colIdx}`}
                      title={col.heading}
                    >
                      <Link
                        href={col.href}
                        onClick={closeAll}
                        title={`Ir para ${col.heading}`}
                        className="group inline-flex items-center gap-2 text-base font-bold text-white transition-colors duration-150 hover:text-fba-gold"
                      >
                        <span title={col.heading} className="font-display text-lg">
                          {col.heading}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 text-fba-gold transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                      <div
                        id={`navbar-megamenu-divisor-${colIdx}`}
                        title="Linha divisória"
                        className="mt-3 h-px w-full bg-white/10"
                      />
                      <ul title={`Links de ${col.heading}`} className="mt-5 space-y-3.5">
                        {col.links.map((item) => (
                          <li key={item.href + item.label} title={item.label}>
                            <Link
                              href={item.href}
                              onClick={closeAll}
                              title={item.label}
                              className="group block"
                            >
                              <span
                                title={item.label}
                                className="link-underline text-sm font-medium text-fba-text-inverse-muted transition-colors duration-150 group-hover:text-white"
                              >
                                {item.label}
                              </span>
                              {item.sub ? (
                                <span
                                  title={item.sub}
                                  className="mt-0.5 block text-xs text-fba-text-inverse-muted/65"
                                >
                                  {item.sub}
                                </span>
                              ) : null}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* FULL-WIDTH SEARCH DRAWER */}
        <AnimatePresence>
          {searchOpen ? (
            <motion.div
              id="navbar-busca"
              title="Painel de busca no site"
              key="search-drawer"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              style={{ transformOrigin: "top center" }}
              className="border-t border-white/10 bg-fba-bordo-deep text-white"
            >
              <div
                id="navbar-busca-container"
                title="Container da busca"
                className="container-fba py-10"
              >
                <div
                  id="navbar-busca-campo"
                  title="Campo de pesquisa rápida"
                  className="flex items-center gap-4 border-b border-white/25 pb-4"
                >
                  <Search
                    className="h-6 w-6 shrink-0 text-fba-gold"
                    aria-hidden="true"
                  />
                  <input
                    id="navbar-busca-input"
                    ref={searchInputRef}
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    title="Digite para buscar áreas de atuação ou artigos"
                    placeholder="Buscar por Holding Familiar, Acordo de Sócios, ITCMD, Governança..."
                    className="w-full bg-transparent text-xl font-medium text-white placeholder:text-fba-text-inverse-muted/60 focus:outline-none sm:text-2xl"
                  />
                  {query ? (
                    <button
                      type="button"
                      title="Limpar campo de busca"
                      onClick={() => setQuery("")}
                      className="btn-tactile cursor-pointer text-xs font-bold uppercase tracking-wider text-fba-gold hover:text-white"
                    >
                      Limpar
                    </button>
                  ) : (
                    <span
                      title="Pressione ESC para fechar a busca"
                      className="hidden text-xs text-fba-text-inverse-muted/60 sm:inline"
                    >
                      ESC para fechar
                    </span>
                  )}
                </div>

                <div
                  id="navbar-busca-resultados"
                  title="Resultados da busca"
                  className="mt-8 grid gap-10 md:grid-cols-2"
                >
                  <div id="navbar-busca-areas" title="Áreas de atuação encontradas">
                    <p title="Título de resultados de áreas" className="eyebrow text-fba-gold">
                      {query
                        ? "Áreas de Atuação Encontradas"
                        : "Áreas Mais Procuradas"}
                    </p>
                    {searchResults.practices.length > 0 ? (
                      <ul title="Lista de áreas encontradas" className="mt-4 space-y-3">
                        {searchResults.practices.map((area) => (
                          <li key={area.slug} title={area.title}>
                            <Link
                              href={`/atuacao/${area.slug}`}
                              onClick={closeAll}
                              title={`Ir para ${area.title}`}
                              className="group flex items-start justify-between gap-4 border border-white/10 px-4 py-3 transition-[border-color,background-color] duration-150 hover:border-fba-gold/60 hover:bg-white/5"
                            >
                              <div id={`busca-area-${area.slug}`} title={area.title}>
                                <span
                                  title={`${area.chapter} • ${area.eyebrow}`}
                                  className="text-xs font-bold uppercase tracking-wider text-fba-gold"
                                >
                                  {area.chapter} • {area.eyebrow}
                                </span>
                                <span
                                  title={area.title}
                                  className="mt-0.5 block text-sm font-bold text-white"
                                >
                                  {area.title}
                                </span>
                              </div>
                              <ArrowRight
                                className="mt-1 h-4 w-4 shrink-0 text-fba-gold transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
                                aria-hidden="true"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p
                        title="Nenhuma área encontrada"
                        className="mt-4 text-sm text-fba-text-inverse-muted"
                      >
                        Nenhuma área encontrada para “{query}”.
                      </p>
                    )}
                  </div>

                  <div id="navbar-busca-artigos" title="Artigos encontrados">
                    <p title="Título de resultados de artigos" className="eyebrow text-fba-gold">
                      {query ? "Artigos Relacionados" : "Artigos Recentes"}
                    </p>
                    {searchResults.insights.length > 0 ? (
                      <ul title="Lista de artigos encontrados" className="mt-4 space-y-3">
                        {searchResults.insights.map((article) => (
                          <li key={article.slug} title={article.title}>
                            <Link
                              href={`/insights/${article.slug}`}
                              onClick={closeAll}
                              title={`Ler artigo: ${article.title}`}
                              className="group block border border-white/10 px-4 py-3 transition-[border-color,background-color] duration-150 hover:border-fba-gold/60 hover:bg-white/5"
                            >
                              <span
                                title={article.category}
                                className="text-xs font-bold uppercase tracking-wider text-fba-gold"
                              >
                                {article.category}
                              </span>
                              <span
                                title={article.title}
                                className="mt-0.5 block text-sm font-medium text-white transition-colors duration-150 group-hover:text-fba-gold"
                              >
                                {article.title}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p
                        title="Nenhum artigo encontrado"
                        className="mt-4 text-sm text-fba-text-inverse-muted"
                      >
                        Nenhum artigo encontrado para “{query}”.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              id="navbar-mobile-drawer"
              title="Menu de navegação móvel"
              key="mobile-drawer"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
              className="max-h-[calc(100vh-92px)] overflow-y-auto border-t border-white/10 bg-fba-bordo-deep text-white lg:hidden"
            >
              <nav
                id="navbar-mobile-nav"
                title="Navegação mobile"
                className="container-fba flex flex-col gap-2 py-6"
                aria-label="Navegação mobile"
              >
                {navigation.navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeAll}
                    title={`Ir para ${item.label}`}
                    className="px-3 py-2.5 text-base font-bold text-white transition-colors duration-150 hover:bg-white/5"
                  >
                    {item.label}
                  </Link>
                ))}
                <div
                  id="navbar-mobile-areas"
                  title="Links diretos das áreas de atuação"
                  className="my-2 border-t border-white/10 pt-4"
                >
                  <p title="Páginas de Atuação" className="eyebrow px-3 pb-2 text-fba-gold">
                    Páginas de Atuação
                  </p>
                  {practiceAreas.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/atuacao/${area.slug}`}
                      onClick={closeAll}
                      title={`Conhecer ${area.title}`}
                      className="block px-3 py-2 text-sm text-fba-text-inverse-muted transition-colors duration-150 hover:bg-white/5 hover:text-white"
                    >
                      {area.chapter} • {area.shortTitle}
                    </Link>
                  ))}
                </div>
                <Link
                  href="/contato"
                  onClick={closeAll}
                  title="Agendar reunião na FBA Advogados"
                  className="btn-tactile mt-3 inline-flex w-full items-center justify-center bg-fba-bordo px-5 py-3.5 text-sm font-bold text-white"
                >
                  Agendar Reunião
                </Link>
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      {/* Smooth Dark Backdrop */}
      <AnimatePresence>
        {activeMegaMenu || searchOpen ? (
          <motion.div
            id="navbar-backdrop"
            title="Fundo escuro do menu aberto"
            key="navbar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            aria-hidden="true"
            onClick={closeAll}
            className="fixed inset-0 z-40 bg-black/55 backdrop-blur-[2px]"
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}
