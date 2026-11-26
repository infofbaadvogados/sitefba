import { NextResponse } from "next/server";
import { getFirmContent } from "@/lib/content/firm";
import { getHomeContent } from "@/lib/content/home";
import { getPublishedInsights } from "@/lib/content/insights";
import { getAllPractices } from "@/lib/content/practices";
import { getSiteConfig } from "@/lib/content/site";
import { getTeamMembers } from "@/lib/content/team";

export const revalidate = 3600;

export async function GET() {
  const site = getSiteConfig();
  const firm = getFirmContent();
  const home = getHomeContent();
  const team = getTeamMembers();
  const practices = getAllPractices();
  const articles = await getPublishedInsights();

  const sections: string[] = [
    `# ${site.legalName}`,
    "",
    `> ${site.description}`,
    "",
    `- **Site oficial:** ${site.url}`,
    `- **Sede:** ${site.address.full}`,
    `- **Horário de atendimento:** ${site.businessHours}`,
    `- **E-mail:** ${site.email}`,
    `- **Telefone / WhatsApp:** ${site.phoneInternational}`,
    "",
    "---",
    "",
    "## 1. Sobre o Escritório",
    "",
    firm.hero.description,
    "",
    ...firm.purpose.paragraphs.flatMap((p) => [p, ""]),
    "### Como Trabalhamos",
    ...home.methodSection.rows.map(
      (row) => `- **${row.tag} — ${row.eyebrow}:** ${row.title}. ${row.detail}`,
    ),
    "",
    "### Valores e Compromissos",
    ...firm.values.map(
      (val) => `- **${val.number}. ${val.title}:** ${val.description}`,
    ),
    "",
    "---",
    "",
    "## 2. Liderança",
    "",
    ...team.flatMap((member) => [
      `### ${member.name} (${member.role})`,
      `**Especialidade:** ${member.specialty}`,
      "",
      ...member.bio.flatMap((p) => [p, ""]),
      "**Áreas de atuação:** " + member.focusAreas.join("; ") + ".",
      `- **Contato direto:** ${member.email} | ${member.phone}`,
      `- **URL:** ${site.url}/equipe`,
      "",
    ]),
    "---",
    "",
    "## 3. Áreas de Atuação em Detalhe",
    "",
    ...practices.flatMap((area) => [
      `### ${area.chapter}. ${area.title}`,
      `**URL:** ${site.url}/atuacao/${area.slug}`,
      "",
      area.heroDescription,
      "",
      `#### ${area.contextTitle}`,
      ...area.contextParagraphs.flatMap((p) => [p, ""]),
      "#### O que fazemos nesta área",
      ...area.deliverables.map((d) => `- **${d.title}:** ${d.description}`),
      "",
      `#### Comparativo: ${area.comparison.title}`,
      `| Ponto analisado | ${area.comparison.leftHeader} | ${area.comparison.rightHeader} |`,
      "| :--- | :--- | :--- |",
      ...area.comparison.rows.map(
        (r) => `| ${r.criterion} | ${r.traditional} | ${r.structured} |`,
      ),
      "",
      "#### Etapas do trabalho",
      ...area.methodology.map(
        (step) => `${step.number}. **${step.title}:** ${step.description}`,
      ),
      "",
      `#### Perguntas Frequentes sobre ${area.shortTitle}`,
      ...area.faqs.flatMap((faq) => [
        `**P: ${faq.question}**`,
        `R: ${faq.answer}`,
        "",
      ]),
      "---",
      "",
    ]),
    "## 4. Artigos e Análises Jurídicas",
    "",
    ...articles.flatMap((article) => [
      `### ${article.title}`,
      `- **URL:** ${site.url}/insights/${article.slug}`,
      `- **Categoria:** ${article.category}`,
      `- **Autora:** ${article.author}`,
      `- **Publicação:** ${article.publishedAt} (${article.readTime})`,
      "",
      `**Resumo:** ${article.excerpt}`,
      "",
      ...(article.keyTakeaways.length > 0
        ? [
            "**Pontos principais:**",
            ...article.keyTakeaways.map((point) => `- ${point}`),
            "",
          ]
        : []),
      ...article.sections.flatMap((sec) => [
        `#### ${sec.heading}`,
        ...sec.paragraphs.flatMap((p) => [p, ""]),
      ]),
      "---",
      "",
    ]),
    "## Aviso Ético (OAB)",
    site.oabNotice,
    "",
  ];

  return new NextResponse(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
