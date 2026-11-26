import type { MetadataRoute } from "next";
import { getPublishedInsights } from "@/lib/content/insights";
import { toIsoDate } from "@/lib/content/insights-utils";
import { getAllPractices } from "@/lib/content/practices";
import { getSiteConfig } from "@/lib/content/site";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteConfig = getSiteConfig();
  const practiceAreas = getAllPractices();
  const insightArticles = await getPublishedInsights();

  const baseUrl = siteConfig.url;
  const siteUpdated = new Date("2026-11-26");

  const staticRoutes: MetadataRoute.Sitemap = [
    { route: "", changeFrequency: "weekly" as const, priority: 1 },
    { route: "/atuacao", changeFrequency: "monthly" as const, priority: 0.9 },
    { route: "/escritorio", changeFrequency: "monthly" as const, priority: 0.8 },
    { route: "/equipe", changeFrequency: "monthly" as const, priority: 0.8 },
    { route: "/insights", changeFrequency: "weekly" as const, priority: 0.85 },
    { route: "/contato", changeFrequency: "monthly" as const, priority: 0.8 },
    { route: "/privacidade", changeFrequency: "yearly" as const, priority: 0.3 },
    { route: "/aviso-legal", changeFrequency: "yearly" as const, priority: 0.3 },
  ].map(({ route, changeFrequency, priority }) => ({
    url: `${baseUrl}${route}`,
    lastModified: siteUpdated,
    changeFrequency,
    priority,
  }));

  const practiceRoutes: MetadataRoute.Sitemap = practiceAreas.map((area) => ({
    url: `${baseUrl}/atuacao/${area.slug}`,
    lastModified: siteUpdated,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const insightRoutes: MetadataRoute.Sitemap = insightArticles.map(
    (article) => {
      const parsedDate =
        toIsoDate(article.updatedAt) ?? toIsoDate(article.publishedAt);
      return {
        url: `${baseUrl}/insights/${article.slug}`,
        lastModified: parsedDate ? new Date(parsedDate) : siteUpdated,
        changeFrequency: "monthly",
        priority: 0.8,
      };
    },
  );

  return [...staticRoutes, ...practiceRoutes, ...insightRoutes];
}
