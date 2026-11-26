import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar, type NavbarInsightItem } from "@/components/layout/Navbar";
import { getPublishedInsights } from "@/lib/content/insights";
import { getSiteConfig } from "@/lib/content/site";

const siteConfig = getSiteConfig();

const legalServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  email: siteConfig.email,
  telephone: siteConfig.phoneInternational,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.zip,
    addressCountry: "BR",
  },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(legalServiceJsonLd),
        }}
      />
      <Navbar insights={navbarInsights} />
      <main className="flex-1 pt-[92px]">{children}</main>
      <Footer />
    </>
  );
}
