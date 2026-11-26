import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { getAllPractices } from "@/lib/content/practices";
import { getNavigationConfig, getSiteConfig } from "@/lib/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  const siteConfig = getSiteConfig();
  const navigation = getNavigationConfig();
  const practiceAreas = getAllPractices();

  return (
    <footer
      id="footer-institucional"
      className="scroll-mt-24 bg-fba-bordo-deep text-fba-text-inverse-muted"
    >
      <div className="container-fba py-16 lg:py-20">
        <FadeInOnScroll>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <Link
                href="/"
                className="inline-block"
                aria-label={siteConfig.name}
              >
                <Image
                  src="/images/fba-logo.png"
                  alt={siteConfig.name}
                  width={176}
                  height={46}
                  className="h-10 w-auto brightness-0 invert"
                />
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-fba-text-inverse-muted">
                {siteConfig.description}
              </p>
              <div className="mt-6 space-y-3 text-sm">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2.5 text-white transition-colors hover:text-fba-gold"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-fba-gold"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.email}</span>
                </a>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-white transition-colors hover:text-fba-gold"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-fba-gold"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.phone}</span>
                </a>
                <div className="flex items-start gap-2.5 text-fba-text-inverse-muted">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-fba-gold"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.address.full}</span>
                </div>
              </div>
            </div>

            {/* Practice Areas */}
            <div className="lg:col-span-5">
              <p className="eyebrow text-fba-gold">Áreas de Atuação</p>
              <ul className="mt-5 space-y-3 text-sm">
                {practiceAreas.map((area) => (
                  <li key={area.slug}>
                    <Link
                      href={`/atuacao/${area.slug}`}
                      className="transition-colors hover:text-white"
                    >
                      {area.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Institutional Links */}
            <div className="lg:col-span-3">
              <p className="eyebrow text-fba-gold">Institucional</p>
              <ul className="mt-5 space-y-3 text-sm">
                {navigation.footerInstitutionalLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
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
          <div className="mt-14 border-t border-white/10 pt-8 text-xs leading-relaxed text-fba-text-inverse-muted/80">
            <p>{siteConfig.oabNotice}</p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p>
                © {year} {siteConfig.name}. Todos os direitos reservados.
              </p>
              <p className="text-fba-gold">{siteConfig.locationShort}</p>
            </div>
          </div>
        </FadeInOnScroll>
      </div>
    </footer>
  );
}
