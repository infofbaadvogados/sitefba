import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionComment } from "@/components/seo/SectionComment";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { getSiteConfig } from "@/lib/content/site";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Política de Privacidade (LGPD)",
  description:
    "Saiba como a FBA Advogados coleta, protege e trata dados pessoais de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).",
  path: "/privacidade",
});

export default function PrivacidadePage() {
  const siteConfig = getSiteConfig();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Início", path: "/" },
    { name: "Política de Privacidade", path: "/privacidade" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <SectionComment title="Política de Privacidade e Proteção de Dados (LGPD)" />
      <section
        id="privacidade-conteudo"
        title="Política de Privacidade"
        className="scroll-mt-24 bg-white py-20 lg:py-24"
      >
        <div
          id="privacidade-container"
          title="Container da política de privacidade"
          className="container-fba"
        >
          <FadeInOnScroll id="privacidade-animacao" title="Animação da página de privacidade">
            <div
              id="privacidade-miolo"
              title="Conteúdo da política de privacidade"
              className="mx-auto max-w-3xl"
            >
              <p title="Proteção de dados (LGPD)" className="eyebrow text-fba-bronze">
                Proteção de dados (LGPD)
              </p>
              <h1
                title="Política de Privacidade"
                className="font-display mt-3 text-3xl font-bold text-fba-text sm:text-4xl"
              >
                Política de Privacidade
              </h1>

              <div
                id="privacidade-topicos"
                title="Regras de tratamento de dados pessoais"
                className="mt-8 space-y-6 text-sm leading-relaxed text-fba-text-muted sm:text-base"
              >
                <p title="Compromisso com a LGPD e sigilo profissional">
                  A <strong title={siteConfig.name}>{siteConfig.name}</strong> respeita a
                  sua privacidade e trata os dados pessoais informados neste site de
                  acordo com a Lei Geral de Proteção de Dados Pessoais (Lei nº
                  13.709/2018 — LGPD) e com o dever de sigilo profissional da
                  advocacia (Lei nº 8.906/1994).
                </p>

                <div id="privacidade-item-1" title="1. Quais dados coletamos e para que usamos">
                  <h2
                    title="1. Quais dados coletamos e para que usamos"
                    className="font-display text-xl font-bold text-fba-text"
                  >
                    1. Quais dados coletamos e para que usamos
                  </h2>
                  <p title="Finalidade da coleta de dados" className="mt-2">
                    Coletamos apenas os dados que você informa voluntariamente ao
                    entrar em contato conosco: nome, e-mail, telefone e um resumo do
                    assunto. Usamos essas informações somente para responder à sua
                    solicitação e agendar reuniões.
                  </p>
                </div>

                <div id="privacidade-item-2" title="2. Segurança e não compartilhamento">
                  <h2
                    title="2. Segurança e não compartilhamento"
                    className="font-display text-xl font-bold text-fba-text"
                  >
                    2. Segurança e não compartilhamento
                  </h2>
                  <p title="Proteção e sigilo das informações" className="mt-2">
                    Seus dados não são vendidos nem compartilhados com terceiros
                    para fins comerciais ou publicitários. Utilizamos verificações
                    de segurança contra acessos automatizados e medidas técnicas
                    para proteger a confidencialidade das mensagens recebidas.
                  </p>
                </div>

                <div id="privacidade-item-3" title="3. Seus direitos como titular dos dados">
                  <h2
                    title="3. Seus direitos como titular dos dados"
                    className="font-display text-xl font-bold text-fba-text"
                  >
                    3. Seus direitos como titular dos dados
                  </h2>
                  <p title="Canal para exercer direitos da LGPD" className="mt-2">
                    Você pode, a qualquer momento, pedir confirmação sobre o uso dos
                    seus dados, solicitar correção ou pedir a exclusão das suas
                    informações. Para isso, basta escrever para{" "}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      title={`Enviar solicitação para ${siteConfig.email}`}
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
    </>
  );
}
