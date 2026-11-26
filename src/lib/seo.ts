import type { Metadata } from "next";
import { getSiteConfig } from "@/lib/content/site";

interface BuildMetadataInput {
  /** Título da página (o template do layout adiciona " | FBA Advogados"). */
  title: string;
  description: string;
  /** Caminho canônico relativo, ex.: "/atuacao/holding-familiar". */
  path: string;
  /** Usa o título exatamente como informado, sem o sufixo do template. */
  absoluteTitle?: boolean;
  type?: "website" | "article" | "profile";
  keywords?: string[];
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  noindex?: boolean;
}

export function getDefaultOgImage() {
  const site = getSiteConfig();
  return {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${site.name} — Direito Societário, Holding Familiar e Planejamento Sucessório em São Paulo`,
  };
}

/**
 * Gera metadados consistentes (canonical, Open Graph, Twitter/X e diretivas de IA/busca)
 * para todas as páginas públicas do site.
 */
export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  keywords,
  publishedTime,
  modifiedTime,
  authors,
  section,
  noindex = false,
}: BuildMetadataInput): Metadata {
  const site = getSiteConfig();
  const socialTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const ogImage = getDefaultOgImage();

  const openGraph: Metadata["openGraph"] =
    type === "article"
      ? {
          type: "article",
          locale: "pt_BR",
          url: path,
          siteName: site.name,
          title: socialTitle,
          description,
          publishedTime,
          modifiedTime,
          authors,
          section,
          images: [ogImage],
        }
      : {
          type: type === "profile" ? "profile" : "website",
          locale: "pt_BR",
          url: path,
          siteName: site.name,
          title: socialTitle,
          description,
          images: [ogImage],
        };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords ?? site.keywords,
    alternates: {
      canonical: path,
      languages: {
        "pt-BR": path,
      },
    },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage.url],
    },
    ...(noindex
      ? { robots: { index: false, follow: true } }
      : {
          robots: {
            index: true,
            follow: true,
            googleBot: {
              index: true,
              follow: true,
              "max-snippet": -1,
              "max-image-preview": "large",
              "max-video-preview": -1,
            },
          },
        }),
  };
}

/** Identificadores estáveis usados para conectar entidades nos dados estruturados (JSON-LD). */
export function getSchemaIds() {
  const { url } = getSiteConfig();
  return {
    organization: `${url}/#organizacao`,
    website: `${url}/#website`,
    founder: `${url}/equipe#ana-carolina-freitas-barbosa`,
  };
}

export function absoluteUrl(path = "/"): string {
  return new URL(path, getSiteConfig().url).toString();
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
