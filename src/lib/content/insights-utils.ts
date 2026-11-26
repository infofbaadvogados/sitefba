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

export function formatDefaultPublishedAt(date = new Date()): string {
  const formatted = new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  }).format(date);
  return (
    formatted.charAt(0).toUpperCase() + formatted.slice(1).replace(" de ", " ")
  );
}
