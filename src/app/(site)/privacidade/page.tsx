import type { Metadata } from "next";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { getSiteConfig } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Política de Privacidade e tratamento de dados pessoais da FBA Advogados em conformidade com a LGPD (Lei nº 13.709/2018).",
};

export default function PrivacidadePage() {
  const siteConfig = getSiteConfig();
 return (
 <section
 id="privacidade-conteudo"
 className="scroll-mt-24 bg-white py-20 lg:py-24"
 >
 <div className="container-fba">
<FadeInOnScroll>
 <div className="mx-auto max-w-3xl">
 <p className="eyebrow text-fba-bronze">Conformidade LGPD</p>
 <h1 className="font-display mt-3 text-3xl font-bold text-fba-text sm:text-4xl">
 Política de Privacidade
 </h1>

 <div className="mt-8 space-y-6 text-sm leading-relaxed text-fba-text-muted sm:text-base">
 <p>
 A <strong>{siteConfig.name}</strong> trata os dados pessoais fornecidos
 voluntariamente por meio dos canais de contato deste site em estrita
 conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº
 13.709/2018 — LGPD) e com o sigilo profissional previsto no Estatuto da
 Advocacia.
 </p>
 <div>
 <h2 className="font-display text-xl font-bold text-fba-text">
 1. Dados coletados e finalidade
 </h2>
 <p className="mt-2">
 Coletamos apenas os dados fornecidos diretamente por você ao solicitar
 atendimento (nome, e-mail, telefone e contexto resumido da solicitação),
 utilizados exclusivamente para retornar o contato e agendar reuniões
 institucionais.
 </p>
 </div>
 <div>
 <h2 className="font-display text-xl font-bold text-fba-text">
 2. Compartilhamento e segurança
 </h2>
 <p className="mt-2">
 Os dados não são comercializados nem compartilhados com terceiros para
 fins publicitários. Adotamos medidas técnicas e administrativas
 adequadas para resguardar a confidencialidade das comunicações.
 </p>
 </div>
 <div>
 <h2 className="font-display text-xl font-bold text-fba-text">
 3. Direitos do titular
 </h2>
 <p className="mt-2">
 Para solicitar confirmação de tratamento, correção ou exclusão de seus
 dados, entre em contato pelo e-mail{""}
 <a
 href={`mailto:${siteConfig.email}`}
 className="font-bold text-fba-bordo underline"
 >
 {siteConfig.email}
 </a>
 .
 </p>
 </div>
 </div>
 </div>
 </FadeInOnScroll>
</div>
 </section>
 );
}
