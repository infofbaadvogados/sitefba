import type { InsightSection } from "@/types/content";

export function slugifyInsight(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}

export function estimateReadTime(
  sections: InsightSection[],
  excerpt = "",
): string {
  const words = [
    excerpt,
    ...sections.flatMap((section) => [section.heading, ...section.paragraphs]),
  ]
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min de leitura`;
}

const PT_BR_MONTHS: Record<string, number> = {
  janeiro: 1,
  fevereiro: 2,
  marco: 3,
  abril: 4,
  maio: 5,
  junho: 6,
  julho: 7,
  agosto: 8,
  setembro: 9,
  outubro: 10,
  novembro: 11,
  dezembro: 12,
};

/**
 * Converte datas editoriais como "Novembro 2026" (ou "novembro de 2026")
 * para ISO 8601 (YYYY-MM-DD), usado em <time dateTime> e no JSON-LD.
 * Aceita também strings ISO já válidas. Retorna undefined se não reconhecer.
 */
export function toIsoDate(value?: string | null): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();

  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    return trimmed.slice(0, 10);
  }

  const normalized = trimmed
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  const match = normalized.match(/([a-z]+)\s+(?:de\s+)?(\d{4})/);
  if (!match) return undefined;

  const month = PT_BR_MONTHS[match[1]];
  if (!month) return undefined;
  return `${match[2]}-${String(month).padStart(2, "0")}-01`;
}

export function formatDefaultPublishedAt(date = new Date()): string {
  const formatted = new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  }).format(date);
  return (
    formatted.charAt(0).toUpperCase() + formatted.slice(1).replace(" de ", " ")
  );
}
