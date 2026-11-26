"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import {
  Database,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FilePlus2,
  Search,
  Trash2,
} from "lucide-react";
import {
  deleteInsightAction,
  importSeedInsightsAction,
  toggleInsightStatusAction,
} from "@/app/painel-admin/actions";
import type { InsightArticle } from "@/types/content";

interface AdminInsightsListProps {
  articles: InsightArticle[];
  dbConfigured: boolean;
}

type StatusFilter = "all" | "published" | "draft";

export function AdminInsightsList({
  articles,
  dbConfigured,
}: AdminInsightsListProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return articles.filter((article) => {
      if (statusFilter !== "all" && article.status !== statusFilter) {
        return false;
      }
      if (!normalized) return true;
      return (
        article.title.toLowerCase().includes(normalized) ||
        article.category.toLowerCase().includes(normalized) ||
        article.slug.toLowerCase().includes(normalized) ||
        article.author.toLowerCase().includes(normalized)
      );
    });
  }, [articles, query, statusFilter]);

  function handleImportSeed() {
    setFeedback(null);
    startTransition(async () => {
      const result = await importSeedInsightsAction();
      if (result.ok) {
        setFeedback({
          type: "success",
          text: result.message ?? "Artigos importados.",
        });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: result.error ?? "Erro ao importar artigos.",
        });
      }
    });
  }

  function handleToggleStatus(article: InsightArticle) {
    if (!article.id) return;
    setFeedback(null);
    setBusyId(article.id);
    startTransition(async () => {
      const result = await toggleInsightStatusAction(article.id!);
      setBusyId(null);
      if (result.ok) {
        setFeedback({
          type: "success",
          text: result.message ?? "Status atualizado.",
        });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: result.error ?? "Erro ao alterar status.",
        });
      }
    });
  }

  function handleDelete(article: InsightArticle) {
    if (!article.id) return;
    const confirmed = window.confirm(
      `Tem certeza que deseja excluir permanentemente o artigo "${article.title}"?`,
    );
    if (!confirmed) return;

    setFeedback(null);
    setBusyId(article.id);
    startTransition(async () => {
      const result = await deleteInsightAction(article.id!);
      setBusyId(null);
      if (result.ok) {
        setFeedback({
          type: "success",
          text: result.message ?? "Artigo excluído.",
        });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: result.error ?? "Erro ao excluir artigo.",
        });
      }
    });
  }

  return (
    <div className="space-y-6">
      {!dbConfigured ? (
        <div className="border border-amber-300 bg-amber-50 p-5 text-sm text-amber-950">
          <p className="font-bold">Banco de dados indisponível neste ambiente</p>
          <p className="mt-1 text-xs leading-relaxed">
            A conexão com o banco de dados não está ativa. Enquanto isso, o site
            público exibe os artigos padrão em modo somente leitura.
          </p>
        </div>
      ) : null}

      {feedback ? (
        <div
          role="status"
          className={`border px-4 py-3 text-sm ${
            feedback.type === "success"
              ? "border-emerald-300 bg-emerald-50 text-emerald-900"
              : "border-red-300 bg-red-50 text-red-900"
          }`}
        >
          {feedback.text}
        </div>
      ) : null}

      {/* Banco vazio: botão de importação em 1 clique */}
      {dbConfigured && articles.length === 0 ? (
        <div className="border border-fba-border bg-white p-8 text-center">
          <Database
            className="mx-auto h-9 w-9 text-fba-bordo"
            aria-hidden="true"
          />
          <h2 className="font-display mt-4 text-2xl font-bold text-fba-text">
            Seu banco Turso está pronto para começar
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-fba-text-muted">
            Ainda não há artigos salvos no banco de dados. Você pode importar os
            4 artigos iniciais do site com um clique ou já criar seu primeiro
            Insight do zero.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              disabled={isPending}
              onClick={handleImportSeed}
              className="inline-flex cursor-pointer items-center gap-2 bg-fba-bordo px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-fba-bordo-hover disabled:opacity-60"
            >
              <Database className="h-4 w-4" aria-hidden="true" />
              <span>
                {isPending
                  ? "Importando artigos..."
                  : "Importar os 4 artigos iniciais"}
              </span>
            </button>
            <Link
              href="/painel-admin/insights/novo"
              className="inline-flex items-center gap-2 border border-fba-border bg-fba-bg px-6 py-3 text-sm font-bold text-fba-text transition-colors hover:border-fba-bordo hover:text-fba-bordo"
            >
              <FilePlus2 className="h-4 w-4" aria-hidden="true" />
              <span>Criar novo artigo</span>
            </Link>
          </div>
        </div>
      ) : null}

      {/* Filtros + Busca */}
      {articles.length > 0 ? (
        <>
          <div className="flex flex-col gap-4 border border-fba-border bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { key: "all", label: `Todos (${articles.length})` },
                  {
                    key: "published",
                    label: `Publicados (${articles.filter((a) => a.status === "published").length})`,
                  },
                  {
                    key: "draft",
                    label: `Rascunhos (${articles.filter((a) => a.status === "draft").length})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setStatusFilter(tab.key)}
                  className={`cursor-pointer border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                    statusFilter === tab.key
                      ? "border-fba-bordo bg-fba-bordo text-white"
                      : "border-fba-border bg-white text-fba-text-muted hover:border-fba-bordo/40 hover:text-fba-text"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fba-text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar título, categoria ou slug..."
                className="w-full border border-fba-border bg-fba-bg/50 py-2 pl-9 pr-3 text-sm text-fba-text outline-none focus:border-fba-bordo focus:bg-white"
              />
            </div>
          </div>

          {/* Lista de Artigos */}
          <div className="divide-y divide-fba-border border border-fba-border bg-white">
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-sm text-fba-text-muted">
                Nenhum artigo encontrado com os filtros selecionados.
              </div>
            ) : (
              filtered.map((article) => {
                const isPublished = article.status !== "draft";
                const isRowBusy = isPending && busyId === article.id;

                return (
                  <div
                    key={article.id ?? article.slug}
                    className="flex flex-col justify-between gap-4 p-5 sm:p-6 lg:flex-row lg:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`inline-block px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                            isPublished
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {isPublished ? "Publicado" : "Rascunho"}
                        </span>
                        <span className="eyebrow text-fba-bronze">
                          {article.category}
                        </span>
                        <span className="text-xs text-fba-text-muted">
                          • {article.publishedAt} • {article.readTime}
                        </span>
                      </div>

                      <h3 className="font-display mt-2 text-lg font-bold text-fba-text">
                        {article.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-sm text-fba-text-muted">
                        {article.excerpt}
                      </p>
                      <p className="mt-2 font-mono text-xs text-fba-text-muted/80">
                        /insights/{article.slug} • Por {article.author}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      {isPublished ? (
                        <Link
                          href={`/insights/${article.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-fba-border px-3 py-2 text-xs font-medium text-fba-text transition-colors hover:border-fba-bordo hover:text-fba-bordo"
                        >
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Abrir</span>
                        </Link>
                      ) : null}

                      <button
                        type="button"
                        disabled={isRowBusy}
                        onClick={() => handleToggleStatus(article)}
                        className="inline-flex cursor-pointer items-center gap-1.5 border border-fba-border px-3 py-2 text-xs font-medium text-fba-text transition-colors hover:border-fba-bordo hover:text-fba-bordo disabled:opacity-50"
                      >
                        {isPublished ? (
                          <>
                            <EyeOff
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>Ocultar</span>
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Publicar</span>
                          </>
                        )}
                      </button>

                      {article.id ? (
                        <Link
                          href={`/painel-admin/insights/${article.id}`}
                          className="inline-flex items-center gap-1.5 bg-fba-bordo px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-fba-bordo-hover"
                        >
                          <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Editar</span>
                        </Link>
                      ) : null}

                      <button
                        type="button"
                        disabled={isRowBusy}
                        onClick={() => handleDelete(article)}
                        aria-label={`Excluir ${article.title}`}
                        className="inline-flex cursor-pointer items-center gap-1.5 border border-red-200 px-3 py-2 text-xs font-medium text-red-700 transition-colors hover:border-red-400 hover:bg-red-50 disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Excluir</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </>
      ) : null}
    </div>
  );
}
