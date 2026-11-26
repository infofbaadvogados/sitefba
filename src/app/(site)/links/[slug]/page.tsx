import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  Calendar,
  FileText,
  Globe,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { SectionComment } from "@/components/seo/SectionComment";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import {
  getAllLinkProfiles,
  getLinkProfileBySlug,
} from "@/lib/content/links";
import type { ProfileLinkItem } from "@/types/content";

interface LinkProfilePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllLinkProfiles().map((profile) => ({ slug: profile.slug }));
}

export async function generateMetadata({
  params,
}: LinkProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const profile = getLinkProfileBySlug(slug);

  if (!profile) {
    return { title: "Links" };
  }

  return {
    title: `${profile.name} — Links`,
    description: `${profile.role} | ${profile.specialty}`,
    robots: {
      index: false,
      follow: false,
    },
  };
}

function LinkIcon({ icon }: { icon: ProfileLinkItem["icon"] }) {
  switch (icon) {
    case "whatsapp":
      return <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />;
    case "mail":
      return <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />;
    case "globe":
      return <Globe className="h-5 w-5 shrink-0" aria-hidden="true" />;
    case "calendar":
      return <Calendar className="h-5 w-5 shrink-0" aria-hidden="true" />;
    case "landmark":
      return <Landmark className="h-5 w-5 shrink-0" aria-hidden="true" />;
    case "file-text":
      return <FileText className="h-5 w-5 shrink-0" aria-hidden="true" />;
  }
}

export default async function LinkProfilePage({
  params,
}: LinkProfilePageProps) {
  const { slug } = await params;
  const profile = getLinkProfileBySlug(slug);

  if (!profile) {
    notFound();
  }

  return (
    <>
      <SectionComment title={`Cartão de Links — ${profile.name}`} />
      <section
        id={`links-${profile.slug}`}
        title={`Links rápidos de ${profile.name}`}
        className="relative min-h-[calc(100vh-92px)] scroll-mt-24 overflow-hidden bg-fba-bordo-deep px-4 py-14 text-white sm:py-20"
      >
        <div
          id={`links-container-${profile.slug}`}
          title={`Cartão de contatos de ${profile.name}`}
          className="relative z-10 mx-auto w-full max-w-md"
        >
          {/* Topo: Logo Oficial */}
          <FadeInOnScroll id={`links-topo-animacao-${profile.slug}`} title="Cabeçalho do cartão de links" y={28}>
            <div
              id={`links-logo-${profile.slug}`}
              title="Logotipo FBA Advogados"
              className="flex justify-center"
            >
              <Link
                href="/"
                title="Ir para o site da FBA Advogados"
                aria-label="FBA Advogados"
              >
                <Image
                  src="/images/fba-logo.png"
                  alt="FBA Advogados"
                  title="FBA Advogados"
                  width={160}
                  height={42}
                  priority
                  className="h-9 w-auto brightness-0 invert"
                />
              </Link>
            </div>

            {/* Cartão de Identidade */}
            <div
              id={`links-identidade-${profile.slug}`}
              title={`Identificação de ${profile.name}`}
              className="mt-8 p-7 text-center backdrop-blur-sm"
            >
              {profile.image ? (
                <div
                  id={`links-foto-${profile.slug}`}
                  title={profile.name}
                  className="mx-auto h-36 w-36 overflow-hidden rounded-full border border-fba-gold/50 bg-fba-bordo-deep"
                >
                  <Image
                    src={profile.image}
                    alt={profile.name}
                    title={profile.name}
                    width={240}
                    height={240}
                    priority
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : (
                <div
                  id={`links-simbolo-${profile.slug}`}
                  title="FBA Advogados"
                  className="mx-auto flex h-24 w-24 items-center justify-center border border-fba-gold/50 bg-fba-bordo"
                >
                  <Image
                    src="/images/fba-symbol.png"
                    alt="FBA Advogados"
                    title="Símbolo FBA Advogados"
                    width={54}
                    height={40}
                    className="h-9 w-auto brightness-0 invert"
                  />
                </div>
              )}

              <p title={profile.role} className="eyebrow mt-5 text-fba-gold">
                {profile.role}
              </p>
              <h1
                title={profile.name}
                className="font-display mt-2 text-2xl font-bold leading-snug text-white"
              >
                {profile.name}
              </h1>
              <p
                title={profile.specialty}
                className="mt-2 text-sm leading-relaxed text-fba-text-inverse-muted"
              >
                {profile.specialty}
              </p>
            </div>
          </FadeInOnScroll>

          {/* 3 Links Principais */}
          <div
            id={`links-lista-${profile.slug}`}
            title={`Links principais de ${profile.name}`}
            className="mt-5 space-y-3.5"
          >
            {profile.links.map((item, idx) => {
              const cardClasses = item.primary
                ? "group flex w-full items-center justify-between gap-4 border border-fba-bordo bg-fba-bordo px-5 py-4 text-left text-white transition-colors hover:bg-fba-bordo-hover"
                : "group flex w-full items-center justify-between gap-4 border border-white/20 bg-white px-5 py-4 text-left text-fba-text transition-colors hover:bg-fba-surface-tint";

              const inner = (
                <>
                  <div
                    id={`link-item-conteudo-${profile.slug}-${idx + 1}`}
                    title={item.label}
                    className="flex items-center gap-4"
                  >
                    <span
                      title={item.label}
                      className={
                        item.primary ? "text-fba-gold" : "text-fba-bordo"
                      }
                    >
                      <LinkIcon icon={item.icon} />
                    </span>
                    <div id={`link-item-textos-${profile.slug}-${idx + 1}`} title={item.label}>
                      <span title={item.label} className="block text-sm font-bold leading-snug">
                        {item.label}
                      </span>
                      <span
                        title={item.sublabel}
                        className={`mt-0.5 block text-xs ${
                          item.primary
                            ? "text-fba-text-inverse-muted"
                            : "text-fba-text-muted"
                        }`}
                      >
                        {item.sublabel}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                      item.primary ? "text-fba-gold" : "text-fba-bordo"
                    }`}
                    aria-hidden="true"
                  />
                </>
              );

              return (
                <FadeInOnScroll
                  key={item.label}
                  id={`link-item-animacao-${profile.slug}-${idx + 1}`}
                  title={item.label}
                  delay={0.1 * (idx + 1)}
                  y={32}
                >
                  {item.external ? (
                    <a
                      href={item.href}
                      title={`${item.label} — ${item.sublabel}`}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className={cardClasses}
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      title={`${item.label} — ${item.sublabel}`}
                      className={cardClasses}
                    >
                      {inner}
                    </Link>
                  )}
                </FadeInOnScroll>
              );
            })}
          </div>

          {/* Endereço e Voltar */}
          <FadeInOnScroll id={`links-rodape-animacao-${profile.slug}`} title="Endereço e link para o site completo" delay={0.35} y={24}>
            <div
              id={`links-rodape-${profile.slug}`}
              title="Endereço da sede e acesso ao site completo"
              className="mt-7 border-t border-white/15 pt-5 text-center text-xs text-fba-text-inverse-muted"
            >
              <p
                title={profile.address}
                className="inline-flex items-start justify-center gap-1.5 leading-relaxed"
              >
                <MapPin
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fba-gold"
                  aria-hidden="true"
                />
                <span title={profile.address}>{profile.address}</span>
              </p>
              <div
                id={`links-voltar-${profile.slug}`}
                title="Acessar site completo"
                className="mt-4 flex items-center justify-center"
              >
                <Link
                  href="/"
                  title="Acessar site completo da FBA Advogados"
                  className="text-fba-gold underline-offset-4 hover:text-white hover:underline"
                >
                  Acessar site completo
                </Link>
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </section>
    </>
  );
}
