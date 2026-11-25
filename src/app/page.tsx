import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FbaWatermark } from "@/components/brand/FbaWatermark";
import { CtaSection } from "@/components/sections/CtaSection";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";
import { HeroSlider } from "@/components/ui/HeroSlider";
import { HorizontalCarousel } from "@/components/ui/HorizontalCarousel";
import { PracticeCarousel } from "@/components/ui/PracticeCarousel";
import { insightArticles } from "@/data/insights";
import { practiceAreas } from "@/data/practices";
import { teamMembers } from "@/data/team";

const methodRows = [
  {
    tag: "Etapa 01",
    eyebrow: "Diagnóstico & Inventário",
    title: "Mapeamento patrimonial, societário e familiar em profundidade",
    detail:
      "Levantamento de imóveis, empresas, contratos vigentes e regimes de bens.",
  },
  {
    tag: "Etapa 02",
    eyebrow: "Modelagem Jurídica",
    title: "Arquitetura societária e simulações tributárias comparativas",
    detail:
      "Definição de holding, classes de cotas, quóruns e cenários de ITCMD.",
  },
  {
    tag: "Etapa 03",
    eyebrow: "Instrumentos & Registro",
    title: "Contratos sociais, Acordo de Sócios, doações e Protocolo Familiar",
    detail:
      "Redação integrada sem lacunas entre o registro público e o acordo privado.",
  },
  {
    tag: "Etapa 04",
    eyebrow: "Governança Contínua",
    title:
      "Implantação de conselhos, calendário de assembleias e acompanhamento",
    detail:
      "Atualização periódica diante de reformas legislativas e novos ciclos da família.",
  },
];

export default function HomePage() {
  const leadPartner = teamMembers[0];

  return (
    <>
      {/* 1. Hero Editorial Interativo (Slider estilo Noerr em #240811 + #890D32 + #D9A45B) */}
      <HeroSlider />

      {/* 2. Signature 50/50 Color-Block Split Band (5 Temas Estratégicos em Carrossel cruzando #240811 -> #FBF9F8) */}
      <section
        id="home-temas-estrategicos"
        className="split-band-dark-light scroll-mt-24 pb-20 pt-8 lg:pb-24 lg:pt-12"
      >
        <div className="container-fba">
          <FadeInOnScroll>
            <PracticeCarousel areas={practiceAreas} />
          </FadeInOnScroll>
        </div>
      </section>

      {/* 3. Asymmetric 5/7 Split Band em Bordô FBA (#890D32) — inspirado no módulo Events da Noerr */}
      <section
        id="home-metodo-consultivo"
        className="relative scroll-mt-24 overflow-hidden bg-fba-bordo py-20 text-white lg:py-28"
      >
        <FbaWatermark
          variant="dark"
          className="absolute -left-24 bottom-0 w-[520px]"
        />
        <div className="container-fba relative z-10">
          <FadeInOnScroll>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow text-fba-gold">Método Consultivo FBA</p>
              <h2 className="font-display mt-3 text-[clamp(2rem,3.5vw,2.75rem)] font-bold leading-[1.12] text-white">
                Do diagnóstico à governança contínua
              </h2>
              <p className="mt-5 text-base leading-relaxed text-fba-text-inverse-muted">
                Estruturamos cada projeto com etapas previsíveis, transparência
                técnica e condução direta dos sócios — evitando soluções
                genéricas.
              </p>
              <div className="mt-8">
                <Link
                  href="/escritorio"
                  className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-sm font-bold text-fba-bordo-deep transition-colors hover:bg-fba-surface-tint"
                >
                  Conhecer o Escritório
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="divide-y divide-white/20 border-y border-white/20 lg:col-span-7">
              {methodRows.map((row) => (
                <div
                  key={row.tag}
                  className="grid gap-4 py-6 sm:grid-cols-12 sm:items-start"
                >
                  <div className="sm:col-span-3">
                    <span className="inline-block bg-fba-bordo-deep px-3 py-1 text-xs font-bold uppercase tracking-wider text-fba-gold">
                      {row.tag}
                    </span>
                  </div>
                  <div className="sm:col-span-9">
                    <p className="text-xs font-bold uppercase tracking-wider text-fba-gold">
                      {row.eyebrow}
                    </p>
                    <h3 className="font-display mt-1 text-xl font-bold text-white">
                      {row.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-fba-text-inverse-muted">
                      {row.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          </FadeInOnScroll>
        </div>
      </section>

      {/* 4. Comparativo Editorial (Estrutura Tradicional vs. Modelo FBA) */}
      <section
        id="home-comparativo"
        className="scroll-mt-24 bg-white py-20 lg:py-28"
      >
        <div className="container-fba">
          <FadeInOnScroll>
          <SectionHeader
            eyebrow="Análise Comparativa"
            title="Estrutura Tradicional vs. Patrimônio e Empresas Estruturados"
            description="A diferença prática entre reagir a eventos jurídicos críticos e estruturar o patrimônio e o quadro societário preventivamente."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="-[14px] bg-white p-8 sm:p-10">
              <p className="eyebrow text-fba-text-muted">
                Estrutura Tradicional
              </p>
              <h3 className="font-display mt-2 text-2xl font-bold text-fba-text">
                Bens na Pessoa Física e Contratos Genéricos
              </h3>
              <ul className="mt-7 space-y-5 text-sm leading-relaxed text-fba-text-muted">
                <li>
                  <strong className="text-fba-text">Sucessão:</strong>{" "}
                  Inventário judicial moroso, oneroso e sujeito a bloqueios de
                  bens e liquidez.
                </li>
                <li>
                  <strong className="text-fba-text">Gestão:</strong> Condomínio
                  indiviso entre herdeiros e contratos sociais sem critérios
                  claros de voto ou saída.
                </li>
                <li>
                  <strong className="text-fba-text">Risco:</strong> Patrimônio
                  familiar exposto diretamente às contingências das operações
                  empresariais.
                </li>
                <li>
                  <strong className="text-fba-text">Tributação:</strong>{" "}
                  Exposição plena à tabela progressiva de aluguéis e ao ITCMD
                  sem planejamento.
                </li>
              </ul>
            </div>

            <div className="flex flex-col justify-between bg-fba-surface-tint p-8 sm:p-10">
              <div>
                <p className="eyebrow text-fba-bordo">Modelo Estruturado FBA</p>
                <h3 className="font-display mt-2 text-2xl font-bold text-fba-bordo">
                  Holding Familiar e Governança Societária
                </h3>
                <ul className="mt-7 space-y-5 text-sm leading-relaxed text-fba-text">
                  <li className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-fba-bordo"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Sucessão em vida:</strong> Doação de cotas com
                      reserva de usufruto vitalício preservando o comando
                      integral dos fundadores.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-fba-bordo"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Governança clara:</strong> Acordo de Sócios
                      confidencial, quóruns qualificados e protocolo familiar
                      para decisões seguras.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-fba-bordo"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Segregação de riscos:</strong> Isolamento
                      societário e contábil entre patrimônio estratégico e
                      empresas operacionais.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-fba-bordo"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Eficiência fiscal lícita:</strong> Modelagem
                      atualizada frente à EC 132/2023 e à LC 214/2025.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          </FadeInOnScroll>
        </div>
      </section>

      {/* 5. Carrossel Horizontal de Insights (estilo Noerr com < > e Ver todos) */}
      <section
        id="home-insights"
        className="scroll-mt-24 bg-fba-bg py-20 lg:py-28"
      >
        <div className="container-fba">
          <FadeInOnScroll>
          <HorizontalCarousel
            eyebrow="Publicações Técnicas"
            title="Insights & Análises Jurídicas"
            viewAllHref="/insights"
            viewAllLabel="Ver todas as publicações"
            articles={insightArticles}
            variant="light"
          />
          </FadeInOnScroll>
        </div>
      </section>

      {/* 6. Liderança Técnica */}
      {leadPartner ? (
        <section
          id="home-lideranca"
          className="scroll-mt-24 bg-white py-20 lg:py-28"
        >
          <div className="container-fba">
            <FadeInOnScroll>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <div className="overflow-hidden bg-fba-bg">
                  <Image
                    src={leadPartner.image}
                    alt={leadPartner.name}
                    width={480}
                    height={560}
                    className="aspect-[4/4.6] w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="eyebrow text-fba-bronze">{leadPartner.eyebrow}</p>
                <h2 className="font-display mt-3 text-[clamp(1.75rem,3vw,2.4rem)] font-bold text-fba-text">
                  {leadPartner.name}
                </h2>
                <p className="mt-1.5 text-sm font-bold uppercase tracking-wider text-fba-bordo">
                  {leadPartner.role}
                </p>
                <p className="mt-5 text-base leading-relaxed text-fba-text-muted">
                  {leadPartner.bio[0]}
                </p>
                <p className="mt-4 text-base leading-relaxed text-fba-text-muted">
                  {leadPartner.bio[1]}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/equipe"
                    className="inline-flex items-center gap-2 bg-fba-bordo px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-fba-bordo-hover"
                  >
                    Ver perfil completo e estrutura
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={`mailto:${leadPartner.email}`}
                    className="inline-flex items-center gap-2 bg-fba-bg px-6 py-3.5 text-sm font-medium text-fba-text transition-colors hover:border-fba-bordo/40 hover:text-fba-bordo"
                  >
                    {leadPartner.email}
                  </a>
                </div>
              </div>
            </div>
            </FadeInOnScroll>
          </div>
        </section>
      ) : null}

      {/* 7. Fechamento Editorial Bicolor (inspirado em"Well informed"da Noerr) */}
      <CtaSection
        sectionId="home-cta"
        sectionTitle="CTA Final — Home"
        eyebrow="Atendimento Reservado"
        accentWord="Protegendo hoje"
        title="o legado das próximas gerações."
        description="Converse diretamente com a nossa liderança em São Paulo ou por videoconferência para diagnosticar a melhor arquitetura jurídica para sua empresa e família."
      />
    </>
  );
}
