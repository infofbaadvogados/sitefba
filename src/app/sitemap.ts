import type { MetadataRoute } from "next";
import { insightArticles } from "@/data/insights";
import { practiceAreas } from "@/data/practices";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/escritorio",
    "/atuacao",
    "/equipe",
    "/insights",
    "/contato",
    "/privacidade",
    "/aviso-legal",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/atuacao" ? 0.9 : 0.7,
  }));

  const practiceRoutes: MetadataRoute.Sitemap = practiceAreas.map((area) => ({
    url: `${baseUrl}/atuacao/${area.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const insightRoutes: MetadataRoute.Sitemap = insightArticles.map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...practiceRoutes, ...insightRoutes];
}
