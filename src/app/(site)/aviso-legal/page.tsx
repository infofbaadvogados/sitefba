import type { Metadata } from "next";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { getSiteConfig } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Aviso Legal e Confidencialidade",
  description:
    "Aviso legal, natureza informativa das publicações e diretrizes éticas da FBA Advogados.",
};

export default function AvisoLegalPage() {
  const siteConfig = getSiteConfig();
 return (
 <section
 id="aviso-legal-conteudo"
 className="scroll-mt-24 bg-white py-20 lg:py-24"
 >
 <div className="container-fba">
<FadeInOnScroll>
 <div className="mx-auto max-w-3xl">
 <p className="eyebrow text-fba-bronze">Informações Institucionais</p>
 <h1 className="font-display mt-3 text-3xl font-bold text-fba-text sm:text-4xl">
 Aviso Legal e Confidencialidade
 </h1>

 <div className="mt-8 space-y-6 text-sm leading-relaxed text-fba-text-muted sm:text-base">
 <p>{siteConfig.oabNotice}</p>
 <p>
 As informações, artigos e comparativos apresentados neste portal têm
 finalidade exclusivamente educativa e institucional. Nenhuma decisão
 societária, patrimonial ou tributária deve ser tomada sem análise
 jurídica específica do caso concreto.
 </p>
 <div className="-[12px] bg-fba-bordo p-6 text-sm text-white">
 <p className="font-bold">ALERTA DE CONFIDENCIALIDADE</p>
 <p className="mt-2 leading-relaxed text-fba-text-inverse-muted">
 As mensagens e anexos trocados com a {siteConfig.name} são
 confidenciais e legalmente protegidos pelo sigilo profissional da
 advocacia, não podendo ser usados ou divulgados por terceiros sem
 autorização expressa.
 </p>
 </div>
 </div>
 </div>
 </FadeInOnScroll>
</div>
 </section>
 );
}
