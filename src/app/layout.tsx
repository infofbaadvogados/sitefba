import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { getSiteConfig } from "@/lib/content/site";
import "./globals.css";

const siteConfig = getSiteConfig();

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Direito Societário, Empresarial e Holding Familiar`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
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
        {children}
      </body>
    </html>
  );
}
