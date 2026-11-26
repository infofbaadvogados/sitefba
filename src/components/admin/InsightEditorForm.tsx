"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  Eye,
  FileEdit,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import { saveInsightAction } from "@/app/painel-admin/actions";
import {
  estimateReadTime,
  formatDefaultPublishedAt,
  slugifyInsight,
} from "@/lib/content/insights-utils";
import type {
  InsightArticle,
  InsightSection,
  InsightStatus,
  PracticeArea,
} from "@/types/content";

interface InsightEditorFormProps {
  mode: "create" | "edit";
  practices: Pick<PracticeArea, "slug" | "shortTitle" | "title">[];
  authors: string[];
  initialArticle?: InsightArticle;
}

interface EditableSection {
  id: string;
  heading: string;
  body: string; // Parágrafos separados por linha em branco
}

function toEditableSections(sections?: InsightSection[]): EditableSection[] {
  if (!sections || sections.length === 0) {
    return [{ id: "sec-1", heading: "", body: "" }];
  }
  return sections.map((section, idx) => ({
    id: `sec-${idx + 1}`,
    heading: section.heading,
    body: section.paragraphs.join("\n\n"),
  }));
}

function toPayloadSections(editable: EditableSection[]): InsightSection[] {
  return editable
    .map((section) => ({
      heading: section.heading.trim(),
      paragraphs: section.body
        .split(/\n\s*\n/)
        .map((p) => p.replace(/\n+/g, " ").trim())
        .filter(Boolean),
    }))
    .filter((section) => section.heading.length > 0 && section.paragraphs.length > 0);
}

export function InsightEditorForm({
  mode,
  practices,
  authors,
  initialArticle,
}: InsightEditorFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [activeTab, setActiveTab] = useState<"editor" | "preview">("editor");

  const defaultPractice = practices[0];
  const defaultAuthor = authors[0] ?? "Ana Carolina de Freitas Barbosa";

  const [title, setTitle] = useState(initialArticle?.title ?? "");
  const [slug, setSlug] = useState(initialArticle?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [practiceSlug, setPracticeSlug] = useState(
    initialArticle?.practiceSlug ?? defaultPractice?.slug ?? "holding-familiar",
  );
  const [category, setCategory] = useState(
    initialArticle?.category ?? defaultPractice?.shortTitle ?? "Holding Familiar",
  );
  const [author, setAuthor] = useState(initialArticle?.author ?? defaultAuthor);
  const [publishedAt, setPublishedAt] = useState(
    initialArticle?.publishedAt ?? formatDefaultPublishedAt(),
  );
  const [readTimeOverride, setReadTimeOverride] = useState(
    initialArticle?.readTime ?? "",
  );
  const [excerpt, setExcerpt] = useState(initialArticle?.excerpt ?? "");
  const [keyTakeaways, setKeyTakeaways] = useState<string[]>(
    initialArticle?.keyTakeaways && initialArticle.keyTakeaways.length > 0
      ? initialArticle.keyTakeaways
      : [""],
  );
  const [sections, setSections] = useState<EditableSection[]>(
    toEditableSections(initialArticle?.sections),
  );
  const [status, setStatus] = useState<InsightStatus>(
    initialArticle?.status ?? "published",
  );

  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const parsedSections = useMemo(() => toPayloadSections(sections), [sections]);
  const computedReadTime = useMemo(
    () => estimateReadTime(parsedSections, excerpt),
    [parsedSections, excerpt],
  );
  const effectiveReadTime = readTimeOverride.trim() || computedReadTime;

  function handleTitleChange(value: string) {
    setTitle(value);
    if (!slugTouched) {
      setSlug(slugifyInsight(value));
    }
  }

  function handlePracticeChange(nextSlug: string) {
    setPracticeSlug(nextSlug);
    const matched = practices.find((p) => p.slug === nextSlug);
    if (matched) {
      setCategory(matched.shortTitle);
    }
  }

  function addTakeaway() {
    setKeyTakeaways((prev) => [...prev, ""]);
  }

  function updateTakeaway(index: number, value: string) {
    setKeyTakeaways((prev) => prev.map((item, i) => (i === index ? value : item)));
  }

  function removeTakeaway(index: number) {
    setKeyTakeaways((prev) =>
      prev.length <= 1 ? [""] : prev.filter((_, i) => i !== index),
    );
  }

  function addSection() {
    setSections((prev) => [
      ...prev,
      { id: `sec-${Date.now()}`, heading: "", body: "" },
    ]);
  }

  function updateSection(
    index: number,
    field: "heading" | "body",
    value: string,
  ) {
    setSections((prev) =>
      prev.map((sec, i) => (i === index ? { ...sec, [field]: value } : sec)),
    );
  }

  function moveSection(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= sections.length) return;
    setSections((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  }

  function removeSection(index: number) {
    setSections((prev) =>
      prev.length <= 1
        ? [{ id: "sec-1", heading: "", body: "" }]
        : prev.filter((_, i) => i !== index),
    );
  }

  function submitWithStatus(targetStatus: InsightStatus) {
    setFeedback(null);
    setStatus(targetStatus);

    startTransition(async () => {
      const result = await saveInsightAction({
        id: initialArticle?.id,
        previousSlug: initialArticle?.slug,
        title,
        slug: slug || slugifyInsight(title),
        category,
        practiceSlug,
        excerpt,
        publishedAt,
        readTime: effectiveReadTime,
        author,
        status: targetStatus,
        sections: parsedSections,
        keyTakeaways: keyTakeaways.map((k) => k.trim()).filter(Boolean),
      });

      if (!result.ok) {
        setFeedback({
          type: "error",
          text: result.error ?? "Erro ao salvar artigo.",
        });
        return;
      }

      setFeedback({
        type: "success",
        text:
          targetStatus === "published"
            ? "Artigo publicado! O site já foi atualizado."
            : "Rascunho salvo com sucesso.",
      });

      if (mode === "create" && result.id) {
        router.push(`/painel-admin/insights/${result.id}`);
      } else {
        router.refresh();
      }
    });
  }

  return (
    <div className="space-y-6">
      {/* Barra superior de ações */}
      <div className="flex flex-wrap items-center justify-between gap-4 border border-fba-border bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/painel-admin/insights"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-fba-bordo hover:text-fba-bordo-hover"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Todos os Insights</span>
          </Link>

          <span className="h-4 w-px bg-fba-border" />

          <div className="inline-flex border border-fba-border">
            <button
              type="button"
              onClick={() => setActiveTab("editor")}
              className={`inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider ${
                activeTab === "editor"
                  ? "bg-fba-bordo text-white"
                  : "bg-white text-fba-text-muted hover:text-fba-text"
              }`}
            >
              <FileEdit className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Editor</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("preview")}
              className={`inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider ${
                activeTab === "preview"
                  ? "bg-fba-bordo text-white"
                  : "bg-white text-fba-text-muted hover:text-fba-text"
              }`}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pré-visualização</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={isPending}
            onClick={() => submitWithStatus("draft")}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-fba-border bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-fba-text transition-colors hover:border-fba-bordo hover:text-fba-bordo disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Salvar Rascunho</span>
          </button>

          <button
            type="button"
            disabled={isPending}
            onClick={() => submitWithStatus("published")}
            className="inline-flex cursor-pointer items-center gap-1.5 bg-fba-bordo px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-fba-bordo-hover disabled:opacity-50"
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {isPending
                ? "Salvando..."
                : mode === "edit" && status === "published"
                  ? "Atualizar Publicação"
                  : "Publicar no Site"}
            </span>
          </button>
        </div>
      </div>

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

      {activeTab === "preview" ? (
        <div className="overflow-hidden border border-fba-border bg-white">
          <div className="bg-fba-bordo-deep px-6 py-12 text-white sm:px-10">
            <p className="eyebrow text-fba-gold">{category || "Categoria"}</p>
            <h2 className="font-display mt-3 max-w-3xl text-3xl font-bold leading-tight">
              {title || "Título do artigo"}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-fba-text-inverse-muted">
              {excerpt || "Resumo executivo do artigo aparecerá aqui."}
            </p>
            <div className="mt-5 flex flex-wrap gap-3 border-t border-white/15 pt-4 text-xs text-fba-text-inverse-muted">
              <span>Por {author || defaultAuthor}</span>
              <span>•</span>
              <span>{publishedAt}</span>
              <span>•</span>
              <span>{effectiveReadTime}</span>
            </div>
          </div>

          <div className="mx-auto max-w-3xl px-6 py-10 sm:px-10">
            {keyTakeaways.filter((k) => k.trim()).length > 0 ? (
              <div className="bg-fba-surface-tint p-6">
                <p className="eyebrow text-fba-bordo">
                  Pontos-Chave desta Análise
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-fba-text">
                  {keyTakeaways
                    .map((k) => k.trim())
                    .filter(Boolean)
                    .map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-fba-bordo"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-10 space-y-8">
              {parsedSections.length === 0 ? (
                <p className="text-sm italic text-fba-text-muted">
                  Adicione ao menos uma seção com título e parágrafo na aba
                  Editor para visualizar o corpo do artigo.
                </p>
              ) : (
                parsedSections.map((section, idx) => (
                  <section key={`${section.heading}-${idx}`}>
                    <h3 className="font-display text-2xl font-bold text-fba-text">
                      {section.heading}
                    </h3>
                    <div className="mt-3 space-y-4 text-base leading-[1.75] text-fba-text-muted">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>
                  </section>
                ))
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Coluna Principal */}
          <div className="space-y-6 lg:col-span-8">
            {/* Identificação do Artigo */}
            <section className="space-y-5 border border-fba-border bg-white p-6">
              <div>
                <label
                  htmlFor="insight-title"
                  className="block text-xs font-bold uppercase tracking-wider text-fba-text"
                >
                  Título do Artigo *
                </label>
                <input
                  id="insight-title"
                  type="text"
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Ex.: Reforma Tributária e o impacto no planejamento sucessório"
                  className="mt-2 w-full border border-fba-border bg-fba-bg/40 px-4 py-3 text-base font-medium text-fba-text outline-none focus:border-fba-bordo focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="insight-slug"
                  className="block text-xs font-bold uppercase tracking-wider text-fba-text"
                >
                  Endereço da Página (Slug) *
                </label>
                <div className="mt-2 flex items-center border border-fba-border bg-fba-bg/40 focus-within:border-fba-bordo focus-within:bg-white">
                  <span className="border-r border-fba-border px-3 py-3 font-mono text-xs text-fba-text-muted">
                    /insights/
                  </span>
                  <input
                    id="insight-slug"
                    type="text"
                    value={slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setSlug(slugifyInsight(e.target.value));
                    }}
                    placeholder="reforma-tributaria-planejamento-sucessorio"
                    className="w-full bg-transparent px-3 py-3 font-mono text-xs text-fba-text outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="insight-excerpt"
                    className="block text-xs font-bold uppercase tracking-wider text-fba-text"
                  >
                    Resumo Executivo (Excerpt) *
                  </label>
                  <span className="text-xs text-fba-text-muted">
                    {excerpt.length} caracteres
                  </span>
                </div>
                <textarea
                  id="insight-excerpt"
                  rows={3}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Breve síntese exibida nos cartões do site e nos resultados do Google..."
                  className="mt-2 w-full border border-fba-border bg-fba-bg/40 px-4 py-3 text-sm leading-relaxed text-fba-text outline-none focus:border-fba-bordo focus:bg-white"
                />
              </div>
            </section>

            {/* Pontos-Chave */}
            <section className="border border-fba-border bg-white p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="eyebrow text-fba-bronze">Quadro de Destaque</p>
                  <h2 className="font-display mt-1 text-xl font-bold text-fba-text">
                    Pontos-Chave desta Análise
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={addTakeaway}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-fba-border px-3 py-2 text-xs font-bold text-fba-bordo hover:border-fba-bordo"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Adicionar ponto</span>
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {keyTakeaways.map((point, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={point}
                      onChange={(e) => updateTakeaway(index, e.target.value)}
                      placeholder={`Ponto-chave ${index + 1}...`}
                      className="w-full border border-fba-border bg-fba-bg/40 px-3.5 py-2.5 text-sm text-fba-text outline-none focus:border-fba-bordo focus:bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => removeTakeaway(index)}
                      aria-label="Remover ponto-chave"
                      className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-fba-border text-fba-text-muted hover:border-red-300 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Seções do Corpo Editorial */}
            <section className="space-y-5 border border-fba-border bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="eyebrow text-fba-bronze">Corpo Editorial</p>
                  <h2 className="font-display mt-1 text-xl font-bold text-fba-text">
                    Seções do Artigo
                  </h2>
                  <p className="mt-1 text-xs text-fba-text-muted">
                    Deixe uma linha em branco (Enter duas vezes) entre
                    parágrafos dentro de cada seção.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addSection}
                  className="inline-flex cursor-pointer items-center gap-1.5 bg-fba-bordo px-3.5 py-2 text-xs font-bold text-white hover:bg-fba-bordo-hover"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Nova seção</span>
                </button>
              </div>

              <div className="space-y-5">
                {sections.map((section, index) => (
                  <div
                    key={section.id}
                    className="border border-fba-border bg-fba-bg/35 p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-fba-bordo">
                        Seção {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={index === 0}
                          onClick={() => moveSection(index, -1)}
                          aria-label="Mover seção para cima"
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-fba-border bg-white text-fba-text-muted hover:border-fba-bordo hover:text-fba-bordo disabled:opacity-30"
                        >
                          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={index === sections.length - 1}
                          onClick={() => moveSection(index, 1)}
                          aria-label="Mover seção para baixo"
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-fba-border bg-white text-fba-text-muted hover:border-fba-bordo hover:text-fba-bordo disabled:opacity-30"
                        >
                          <ArrowDown
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeSection(index)}
                          aria-label="Remover seção"
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-fba-border bg-white text-fba-text-muted hover:border-red-300 hover:text-red-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 space-y-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-fba-text">
                          Subtítulo da Seção *
                        </label>
                        <input
                          type="text"
                          value={section.heading}
                          onChange={(e) =>
                            updateSection(index, "heading", e.target.value)
                          }
                          placeholder="Ex.: A obrigatoriedade da progressividade estadual"
                          className="mt-1.5 w-full border border-fba-border bg-white px-3.5 py-2.5 text-sm font-medium text-fba-text outline-none focus:border-fba-bordo"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-fba-text">
                          Parágrafos *
                        </label>
                        <textarea
                          rows={6}
                          value={section.body}
                          onChange={(e) =>
                            updateSection(index, "body", e.target.value)
                          }
                          placeholder={"Primeiro parágrafo da seção...\n\nSegundo parágrafo da seção..."}
                          className="mt-1.5 w-full border border-fba-border bg-white px-3.5 py-2.5 text-sm leading-relaxed text-fba-text outline-none focus:border-fba-bordo"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Coluna Lateral — Metadados */}
          <aside className="space-y-5 lg:col-span-4">
            <section className="space-y-4 border border-fba-border bg-white p-6">
              <p className="eyebrow text-fba-bronze">Classificação & SEO</p>

              <div>
                <label
                  htmlFor="insight-practice"
                  className="block text-xs font-bold uppercase tracking-wider text-fba-text"
                >
                  Área de Atuação Relacionada *
                </label>
                <select
                  id="insight-practice"
                  value={practiceSlug}
                  onChange={(e) => handlePracticeChange(e.target.value)}
                  className="mt-2 w-full border border-fba-border bg-fba-bg/40 px-3.5 py-2.5 text-sm text-fba-text outline-none focus:border-fba-bordo focus:bg-white"
                >
                  {practices.map((practice) => (
                    <option key={practice.slug} value={practice.slug}>
                      {practice.title}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-fba-text-muted">
                  Vincula automaticamente o artigo à página da área de atuação.
                </p>
              </div>

              <div>
                <label
                  htmlFor="insight-category"
                  className="block text-xs font-bold uppercase tracking-wider text-fba-text"
                >
                  Rótulo da Categoria *
                </label>
                <input
                  id="insight-category"
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Ex.: Planejamento Sucessório"
                  className="mt-2 w-full border border-fba-border bg-fba-bg/40 px-3.5 py-2.5 text-sm text-fba-text outline-none focus:border-fba-bordo focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="insight-author"
                  className="block text-xs font-bold uppercase tracking-wider text-fba-text"
                >
                  Autoria *
                </label>
                <input
                  id="insight-author"
                  list="fba-authors-list"
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="mt-2 w-full border border-fba-border bg-fba-bg/40 px-3.5 py-2.5 text-sm text-fba-text outline-none focus:border-fba-bordo focus:bg-white"
                />
                <datalist id="fba-authors-list">
                  {authors.map((name) => (
                    <option key={name} value={name} />
                  ))}
                </datalist>
              </div>

              <div>
                <label
                  htmlFor="insight-publishedAt"
                  className="block text-xs font-bold uppercase tracking-wider text-fba-text"
                >
                  Data Exibida
                </label>
                <input
                  id="insight-publishedAt"
                  type="text"
                  value={publishedAt}
                  onChange={(e) => setPublishedAt(e.target.value)}
                  placeholder="Novembro 2026"
                  className="mt-2 w-full border border-fba-border bg-fba-bg/40 px-3.5 py-2.5 text-sm text-fba-text outline-none focus:border-fba-bordo focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="insight-readTime"
                  className="block text-xs font-bold uppercase tracking-wider text-fba-text"
                >
                  Tempo de Leitura
                </label>
                <input
                  id="insight-readTime"
                  type="text"
                  value={readTimeOverride}
                  onChange={(e) => setReadTimeOverride(e.target.value)}
                  placeholder={`Automático (${computedReadTime})`}
                  className="mt-2 w-full border border-fba-border bg-fba-bg/40 px-3.5 py-2.5 text-sm text-fba-text outline-none focus:border-fba-bordo focus:bg-white"
                />
                <p className="mt-1 text-xs text-fba-text-muted">
                  Em branco usa o cálculo automático:{" "}
                  <strong>{computedReadTime}</strong>.
                </p>
              </div>
            </section>
          </aside>
        </div>
      )}
    </div>
  );
}
