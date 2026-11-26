import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar, type NavbarInsightItem } from "@/components/layout/Navbar";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionComment } from "@/components/seo/SectionComment";
import { getPublishedInsights } from "@/lib/content/insights";
import { getAllPractices } from "@/lib/content/practices";
import { getSiteConfig } from "@/lib/content/site";
import { getLeadPartner } from "@/lib/content/team";
import { absoluteUrl, getSchemaIds } from "@/lib/seo";

const siteConfig = getSiteConfig();
const practiceAreas = getAllPractices();
const leadPartner = getLeadPartner();
const schemaIds = getSchemaIds();

const siteGraphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LegalService", "Attorney"],
      "@id": schemaIds.organization,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      url: siteConfig.url,
      logo: absoluteUrl("/images/fba-logo.png"),
      image: absoluteUrl("/opengraph-image"),
      description: siteConfig.description,
      slogan: siteConfig.tagline,
      email: siteConfig.email,
      telephone: siteConfig.phoneInternational,
      availableLanguage: ["Portuguese"],
      areaServed: [
        {
          "@type": "City",
          name: "São Paulo",
          containedInPlace: {
            "@type": "State",
            name: "São Paulo",
          },
        },
        {
          "@type": "Country",
          name: "Brasil",
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.street,
        addressLocality: siteConfig.address.city,
        addressRegion: siteConfig.address.state,
        postalCode: siteConfig.address.zip,
        addressCountry: "BR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -23.5615,
        longitude: -46.6564,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
      ],
      ...(leadPartner
        ? {
            founder: {
              "@id": schemaIds.founder,
            },
          }
        : {}),
      knowsAbout: [
        "Holding Familiar",
        "Direito Societário",
        "Acordo de Sócios",
        "Planejamento Sucessório",
        "Governança Corporativa Familiar",
        "Protocolo Familiar",
        "ITCMD e Reforma Tributária",
        "Fusões e Aquisições (M&A)",
        "Contratos Empresariais",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Áreas de Atuação — FBA Advogados",
        itemListElement: practiceAreas.map((area) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: area.title,
            description: area.summary,
            url: absoluteUrl(`/atuacao/${area.slug}`),
          },
        })),
      },
      ...(siteConfig.sameAs && siteConfig.sameAs.length > 0
        ? { sameAs: siteConfig.sameAs }
        : {}),
    },
    ...(leadPartner
      ? [
          {
            "@type": "Person",
            "@id": schemaIds.founder,
            name: leadPartner.name,
            jobTitle: "Advogada e Sócia-Fundadora",
            description: leadPartner.bio[0],
            email: leadPartner.email,
            telephone: siteConfig.phoneInternational,
            image: absoluteUrl(leadPartner.image),
            url: absoluteUrl("/equipe"),
            worksFor: {
              "@id": schemaIds.organization,
            },
            knowsAbout: leadPartner.focusAreas,
          },
        ]
      : []),
    {
      "@type": "WebSite",
      "@id": schemaIds.website,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: "pt-BR",
      publisher: {
        "@id": schemaIds.organization,
      },
    },
  ],
};

export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const publishedInsights = await getPublishedInsights();
  const navbarInsights: NavbarInsightItem[] = publishedInsights.map(
    (article) => ({
      slug: article.slug,
      title: article.title,
      category: article.category,
      excerpt: article.excerpt,
      readTime: article.readTime,
    }),
  );

  return (
    <>
      <JsonLd data={siteGraphJsonLd} />
      <SectionComment title="Barra de Navegação Principal" />
      <Navbar insights={navbarInsights} />
      <SectionComment title="Conteúdo Principal da Página" />
      <main
        id="conteudo-principal"
        title="Conteúdo principal da página"
        className="flex-1 pt-[92px]"
      >
        {children}
      </main>
      <SectionComment title="Rodapé Institucional" />
      <Footer />
    </>
  );
}
