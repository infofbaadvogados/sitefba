import type { Metadata } from"next";
import { DM_Sans, Playfair_Display } from"next/font/google";
import { Footer } from"@/components/layout/Footer";
import { Navbar } from"@/components/layout/Navbar";
import { siteConfig } from"@/data/site";
import"./globals.css";

const playfairDisplay = Playfair_Display({
 subsets: ["latin"],
 weight: ["400","700"],
 style: ["normal","italic"],
 variable:"--font-playfair",
 display:"swap",
});

const dmSans = DM_Sans({
 subsets: ["latin"],
 weight: ["400","500","700"],
 variable:"--font-dm-sans",
 display:"swap",
});

export const metadata: Metadata = {
 metadataBase: new URL(siteConfig.url),
 title: {
 default: `${siteConfig.name} | Direito Societário, Empresarial e Holding Familiar`,
 template: `%s | ${siteConfig.name}`,
 },
 description: siteConfig.description,
 openGraph: {
 type:"website",
 locale:"pt_BR",
 url: siteConfig.url,
 siteName: siteConfig.name,
 title: `${siteConfig.name} | Direito Societário, Empresarial e Holding Familiar`,
 description: siteConfig.description,
 },
 robots: {
 index: true,
 follow: true,
 },
};

const legalServiceJsonLd = {
"@context":"https://schema.org",
"@type":"LegalService",
 name: siteConfig.name,
 url: siteConfig.url,
 description: siteConfig.description,
 email: siteConfig.email,
 telephone: siteConfig.phoneInternational,
 address: {
"@type":"PostalAddress",
 streetAddress: siteConfig.address.street,
 addressLocality: siteConfig.address.city,
 addressRegion: siteConfig.address.state,
 postalCode: siteConfig.address.zip,
 addressCountry:"BR",
 },
};

export default function RootLayout({
 children,
}: Readonly<{
 children: React.ReactNode;
}>) {
 return (
 <html
 lang="pt-BR"
 className={`${playfairDisplay.variable} ${dmSans.variable}`}
 >
 <body className="flex min-h-screen flex-col bg-fba-bg text-fba-text">
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(legalServiceJsonLd) }}
 />
 <Navbar />
 <main className="flex-1 pt-[92px]">{children}</main>
 <Footer />
 </body>
 </html>
 );
}
