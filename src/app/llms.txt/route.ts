import { NextResponse } from "next/server";
import { getPublishedInsights } from "@/lib/content/insights";
import { getAllPractices } from "@/lib/content/practices";
import { getSiteConfig } from "@/lib/content/site";
import { getLeadPartner } from "@/lib/content/team";

export const revalidate = 3600;

export async function GET() {
  const site = getSiteConfig();
  const practices = getAllPractices();
  const articles = await getPublishedInsights();
  const founder = getLeadPartner();

  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `A ${site.name} é um escritório de advocacia sediado na ${site.address.full}. Atende empresários, sócios e famílias empresárias presencialmente em São Paulo e por videoconferência em todo o Brasil.`,
    "",
    "## Dados Institucionais",
    `- **Nome:** ${site.legalName}`,
    ...(founder
      ? [`- **Sócia-fundadora:** ${founder.name} (${founder.specialty})`]
      : []),
    `- **Endereço:** ${site.address.full}`,
    `- **Atendimento:** ${site.businessHours}`,
    `- **E-mail:** ${site.email}`,
    `- **Telefone / WhatsApp:** ${site.phoneInternational}`,
    `- **Conformidade ética:** ${site.oabNotice}`,
    "",
    "## Áreas de Atuação",
    ...practices.map(
      (area) =>
        `- [${area.title}](${site.url}/atuacao/${area.slug}): ${area.summary}`,
    ),
    "",
    "## Artigos e Análises Jurídicas",
    ...articles.map(
      (article) =>
        `- [${article.title}](${site.url}/insights/${article.slug}): ${article.excerpt}`,
    ),
    "",
    "## Páginas Institucionais",
    `- [Página Inicial](${site.url}/): Visão geral do escritório, áreas de atuação, método de trabalho e comparativo patrimonial.`,
    `- [O Escritório](${site.url}/escritorio): Propósito, valores, sede na Avenida Paulista e compromissos de atendimento.`,
    `- [Sócios e Equipe](${site.url}/equipe): Perfil profissional da liderança e atuação multidisciplinar.`,
    `- [Áreas de Atuação](${site.url}/atuacao): Panorama integrado das 5 especialidades jurídicas.`,
    `- [Contato](${site.url}/contato): Canais diretos e agendamento de conversa reservada.`,
    `- [Conteúdo Completo para Modelos de Linguagem](${site.url}/llms-full.txt): Versão integral com perguntas frequentes, comparativos e artigos completos.`,
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
