import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { SectionComment } from "@/components/seo/SectionComment";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { getAllPractices } from "@/lib/content/practices";
import { getNavigationConfig, getSiteConfig } from "@/lib/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  const siteConfig = getSiteConfig();
  const navigation = getNavigationConfig();
  const practiceAreas = getAllPractices();

  return (
    <>
      <SectionComment title="Rodapé Institucional FBA Advogados" />
      <footer
        id="footer-institucional"
        title="Rodapé institucional da FBA Advogados"
        className="scroll-mt-24 bg-fba-bordo-deep text-fba-text-inverse-muted"
      >
        <div
          id="footer-container"
          title="Container do rodapé institucional"
          className="container-fba py-16 lg:py-20"
        >
          <FadeInOnScroll id="footer-animacao" title="Animação do rodapé">
            <div
              id="footer-grid"
              title="Grade de colunas do rodapé"
              className="grid gap-12 lg:grid-cols-12"
            >
              {/* Brand Column */}
              <div
                id="footer-marca-contato"
                title="Coluna institucional da marca e canais de contato"
                className="lg:col-span-4"
              >
                <Link
                  href="/"
                  className="inline-block"
                  title="Voltar para a página inicial da FBA Advogados"
                  aria-label={siteConfig.name}
                >
                  <Image
                    src="/images/fba-logo.png"
                    alt={siteConfig.name}
                    title="Logotipo FBA Advogados"
                    width={176}
                    height={46}
                    className="h-10 w-auto brightness-0 invert"
                  />
                </Link>
                <p
                  title="Descrição institucional do escritório"
                  className="mt-5 max-w-sm text-sm leading-relaxed text-fba-text-inverse-muted"
                >
                  {siteConfig.description}
                </p>
                <div
                  id="footer-contatos-diretos"
                  title="Contatos diretos do escritório"
                  className="mt-6 space-y-3 text-sm"
                >
                  <a
                    href={`mailto:${siteConfig.email}`}
                    title={`Enviar e-mail para ${siteConfig.email}`}
                    className="flex items-center gap-2.5 text-white transition-colors hover:text-fba-gold"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-fba-gold"
                      aria-hidden="true"
                    />
                    <span title="E-mail de contato">{siteConfig.email}</span>
                  </a>
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Conversar pelo WhatsApp: ${siteConfig.phone}`}
                    className="flex items-center gap-2.5 text-white transition-colors hover:text-fba-gold"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-fba-gold"
                      aria-hidden="true"
                    />
                    <span title="Telefone e WhatsApp">{siteConfig.phone}</span>
                  </a>
                  <div
                    id="footer-endereco"
                    title="Endereço da sede na Avenida Paulista"
                    className="flex items-start gap-2.5 text-fba-text-inverse-muted"
                  >
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-fba-gold"
                      aria-hidden="true"
                    />
                    <span title="Endereço completo">{siteConfig.address.full}</span>
                  </div>
                </div>
              </div>

              {/* Practice Areas */}
              <div
                id="footer-areas-atuacao"
                title="Coluna de links das áreas de atuação"
                className="lg:col-span-5"
              >
                <p title="Título da coluna de áreas de atuação" className="eyebrow text-fba-gold">
                  Áreas de Atuação
                </p>
                <ul
                  title="Lista das áreas de atuação"
                  className="mt-5 space-y-3 text-sm"
                >
                  {practiceAreas.map((area) => (
                    <li key={area.slug} title={area.title}>
                      <Link
                        href={`/atuacao/${area.slug}`}
                        title={`Acessar página de ${area.title}`}
                        className="transition-colors hover:text-white"
                      >
                        {area.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Institutional Links */}
              <div
                id="footer-links-institucionais"
                title="Coluna de links institucionais"
                className="lg:col-span-3"
              >
                <p title="Título da coluna institucional" className="eyebrow text-fba-gold">
                  Institucional
                </p>
                <ul
                  title="Lista de links institucionais"
                  className="mt-5 space-y-3 text-sm"
                >
                  {navigation.footerInstitutionalLinks.map((item) => (
                    <li key={item.href} title={item.label}>
                      <Link
                        href={item.href}
                        title={`Acessar ${item.label}`}
                        className="transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Legal Bar */}
            <div
              id="footer-barra-legal"
              title="Barra inferior com aviso legal OAB e direitos autorais"
              className="mt-14 border-t border-white/10 pt-8 text-xs leading-relaxed text-fba-text-inverse-muted/80"
            >
              <p title="Aviso informativo conforme Provimento OAB nº 205/2021">
                {siteConfig.oabNotice}
              </p>
              <div
                id="footer-copyright"
                title="Direitos autorais e localização"
                className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
              >
                <p title="Direitos autorais">
                  © {year} {siteConfig.name}. Todos os direitos reservados.
                </p>
                <p title="Localização da sede" className="text-fba-gold">
                  {siteConfig.locationShort}
                </p>
              </div>
            </div>
          </FadeInOnScroll>
        </div>
      </footer>
    </>
  );
}
