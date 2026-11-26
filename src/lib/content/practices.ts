import contratosEOperacoesJson from "@/content/practices/contratos-e-operacoes.json";
import direitoSocietarioJson from "@/content/practices/direito-societario.json";
import governancaCorporativaJson from "@/content/practices/governanca-corporativa.json";
import holdingFamiliarJson from "@/content/practices/holding-familiar.json";
import planejamentoSucessorioJson from "@/content/practices/planejamento-sucessorio.json";
import type { PracticeArea } from "@/types/content";

const practiceAreasData: PracticeArea[] = [
  holdingFamiliarJson as PracticeArea,
  direitoSocietarioJson as PracticeArea,
  governancaCorporativaJson as PracticeArea,
  planejamentoSucessorioJson as PracticeArea,
  contratosEOperacoesJson as PracticeArea,
];

const practiceBySlugMap = new Map(
  practiceAreasData.map((area) => [area.slug, area]),
);

export function getAllPractices(): PracticeArea[] {
  return practiceAreasData;
}

export function getPracticeBySlug(slug: string): PracticeArea | undefined {
  return practiceBySlugMap.get(slug);
}

export function getRelatedPractices(excludeSlug: string): PracticeArea[] {
  return practiceAreasData.filter((area) => area.slug !== excludeSlug);
}

export function searchPractices(query: string): PracticeArea[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return practiceAreasData.slice(0, 3);
  }

  return practiceAreasData.filter(
    (area) =>
      area.title.toLowerCase().includes(normalized) ||
      area.summary.toLowerCase().includes(normalized) ||
      area.eyebrow.toLowerCase().includes(normalized) ||
      area.deliverables.some(
        (deliverable) =>
          deliverable.title.toLowerCase().includes(normalized) ||
          deliverable.description.toLowerCase().includes(normalized),
      ),
  );
}
