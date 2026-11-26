import type { Metadata } from"next";
import { Clock, Mail, MapPin, Phone } from"lucide-react";
import { FbaWatermark } from"@/components/brand/FbaWatermark";
import { ContactForm } from "@/components/ui/ContactForm";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { getSiteConfig } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com a FBA Advogados em São Paulo (Av. Paulista, 1765) para agendar atendimento consultivo em Direito Societário e Holding Familiar.",
};

export default function ContatoPage() {
  const siteConfig = getSiteConfig();
 return (
 <>
 <section
 id="contato-hero"
 className="relative scroll-mt-24 overflow-hidden bg-fba-bordo-deep py-20 lg:py-24"
 >
 <FbaWatermark
 variant="dark"
 className="absolute -right-28 top-1/2 w-[560px] -translate-y-1/2"
 />
 <div className="container-fba relative z-10">
<FadeInOnScroll>
 <p className="eyebrow text-fba-gold">Contato Institucional</p>
 <h1 className="font-display mt-3 max-w-3xl text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.15] text-white">
 Agende uma conversa reservada
 </h1>
 <p className="mt-5 max-w-2xl text-base leading-relaxed text-fba-text-inverse-muted">
 Atendemos presencialmente em nossa sede na Avenida Paulista ou por
 videoconferência para grupos empresariais e famílias em todo o país.
 </p>
 </FadeInOnScroll>
</div>
 </section>

 <section
 id="contato-atendimento"
 className="scroll-mt-24 bg-fba-bg py-20 lg:py-24"
 >
 <div className="container-fba">
<FadeInOnScroll>
 <div className="grid items-start gap-10 lg:grid-cols-12">
 {/* Cartão Bordô (#890D32, inspirado na assinatura1.html) */}
 <div className="-[12px] bg-fba-bordo p-8 text-white sm:p-10 lg:col-span-5">
 <p className="eyebrow text-fba-gold">Canais Diretos</p>
 <h2 className="font-display mt-2 text-2xl font-bold text-white">
 {siteConfig.name}
 </h2>
 <p className="mt-2 text-sm text-fba-text-inverse-muted">
 Direito Societário, Empresarial e Holdings Familiares
 </p>

 <div className="mt-8 space-y-5 text-sm">
 <a
 href={`mailto:${siteConfig.email}`}
 className="flex items-center gap-3 text-white transition-colors hover:text-fba-gold"
 >
 <Mail className="h-4 w-4 shrink-0 text-fba-gold"aria-hidden="true"/>
 <span>{siteConfig.email}</span>
 </a>
 <a
 href={`mailto:${siteConfig.partnerEmail}`}
 className="flex items-center gap-3 text-fba-text-inverse-muted transition-colors hover:text-white"
 >
 <Mail className="h-4 w-4 shrink-0 text-fba-gold"aria-hidden="true"/>
 <span>{siteConfig.partnerEmail}</span>
 </a>
 <a
 href={siteConfig.whatsappUrl}
 target="_blank"
 rel="noopener noreferrer"
 className="flex items-center gap-3 text-white transition-colors hover:text-fba-gold"
 >
 <Phone className="h-4 w-4 shrink-0 text-fba-gold"aria-hidden="true"/>
 <span>{siteConfig.phone} (WhatsApp Corporativo)</span>
 </a>
 </div>

 <div className="my-7 border-t border-fba-divider-dark"/>

 <div className="space-y-4 text-sm text-fba-text-inverse-muted">
 <div className="flex items-start gap-3">
 <MapPin
 className="mt-0.5 h-4 w-4 shrink-0 text-fba-gold"
 aria-hidden="true"
 />
 <span>{siteConfig.address.full}</span>
 </div>
 <div className="flex items-start gap-3">
 <Clock
 className="mt-0.5 h-4 w-4 shrink-0 text-fba-gold"
 aria-hidden="true"
 />
 <span>{siteConfig.businessHours}</span>
 </div>
 </div>
 </div>

 {/* Formulário Consultivo */}
 <div className="lg:col-span-7">
 <ContactForm />
 </div>
 </div>
 </FadeInOnScroll>
</div>
 </section>
 </>
 );
}
