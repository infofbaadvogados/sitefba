import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { getSiteConfig } from "@/lib/content/site";
import { getDefaultOgImage } from "@/lib/seo";
import "./globals.css";

const siteConfig = getSiteConfig();
const defaultTitle =
  siteConfig.defaultTitle ??
  `${siteConfig.name} | Direito Societário e Holding Familiar em São Paulo`;
const defaultOgImage = getDefaultOgImage();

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
  applicationName: siteConfig.name,
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: "Ana Carolina de Freitas Barbosa", url: `${siteConfig.url}/equipe` }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Direito Empresarial e Patrimonial",
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  alternates: {
    canonical: "/",
    languages: {
      "pt-BR": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: defaultTitle,
    description: siteConfig.description,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
    images: [defaultOgImage.url],
  },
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
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
