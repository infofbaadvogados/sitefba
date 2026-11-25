# Arquitetura do Site — FBA Advogados

Documentação técnica e estrutural do site institucional da **FBA Advogados**, projetado para **alta performance na Vercel**, **SEO jurídico-empresarial**, conformidade ética (**Provimento OAB 205/2021**) e total aderência ao [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md).

---

## 1. Stack Tecnológica e Performance (Vercel-Native)

| Camada | Escolha | Motivo |
| :--- | :--- | :--- |
| **Framework** | **Next.js (App Router)** + TypeScript | Renderização estática (SSG) com carregamento instantâneo na borda (CDN Vercel), `Metadata API` nativa para SEO e rotas otimizadas. |
| **Estilização** | **Tailwind CSS v4** + CSS Variables (`:root`) | Zero runtime CSS-in-JS, bundle mínimo e mapeamento 1:1 dos tokens do `DESIGN_SYSTEM.md`. |
| **Tipografia** | `next/font/google` (`Playfair Display` + `DM Sans`) | Self-hosting automático no build, zero CLS (*Cumulative Layout Shift*) e zero requisições extras bloqueantes. |
| **Ícones** | `lucide-react` (importação direta) | Traço geométrico fino, estética minimalista editorial e tree-shaking eficiente. |
| **Imagens** | `next/image` (WebP/AVIF automático) | Compressão otimizada na Vercel com `priority` apenas no LCP acima da dobra. |
| **SEO & Estrutura** | `sitemap.ts`, `robots.ts`, JSON-LD (`LegalService`) | Indexação limpa por página de área de atuação e dados estruturados do escritório. |
| **Hospedagem** | **Vercel** | Deploy contínuo via Git, preview URLs automáticos, cache imutável de assets e headers de segurança em `next.config.ts`. |

### Práticas de Performance Aplicadas
- **Server Components por padrão:** Páginas e seções estáticas não enviam JavaScript desnecessário ao cliente; apenas interações pontuais (menu mobile, filtro de insights, formulário de contato) usam `'use client'`.
- **Static Generation (`generateStaticParams`):** Todas as páginas individuais de **Áreas de Atuação** e **Insights** são pré-renderizadas no build (`○ Static` / `● SSG`).
- **Zero Waterfalls & Bundle Enxuto:** Conteúdo estruturado em módulos TypeScript locais (`src/data/`), pronto para futura conexão com CMS (Sanity/Contentful/MDX) sem alterar a UI.

---

## 2. Mapa do Site (Rotas App Router)

```text
/                                        → Home institucional completa
/escritorio                              → O Escritório (propósito, método, sede Av. Paulista)
/atuacao                                 → Visão geral das áreas de atuação
/atuacao/[slug]                          → Páginas profundas individuais por área:
  ├── /atuacao/direito-societario        → Direito Societário e Empresarial
  ├── /atuacao/holding-familiar          → Holding Familiar e Arquitetura Patrimonial
  ├── /atuacao/governanca-corporativa    → Governança Corporativa e Familiar
  ├── /atuacao/planejamento-sucessorio   → Planejamento Sucessório e Tributário (ITCMD / Reforma)
  └── /atuacao/contratos-e-operacoes     → Contratos Empresariais, M&A e Reorganizações
/equipe                                  → Sócios e corpo jurídico (liderança técnica)
/insights                                → Artigos, notas técnicas e filtro por tema
/insights/[slug]                         → Leitura editorial aprofundada de cada artigo
/contato                                 → Atendimento consultivo, mapa/endereço e formulário
/privacidade                             → Política de Privacidade (LGPD)
/aviso-legal                             → Aviso Legal e Confidencialidade
```

---

## 3. Anatomia de Cada Página

### Home (`/`)
1. **Header Fixo Inteligente:** Fundo `#240811` no topo (ou `#FFFFFF` translúcido ao rolar), 5 links claros + CTA `#890D32`.
2. **Hero Escuro (`#240811`):** *Eyebrow* dourado (`#D9A45B`), H1 serifado branco (`Playfair Display`), proposta de valor clara, CTA primário (`#890D32`) + CTA secundário, e marca d'água dos elos FBA.
3. **Faixa de Pilares / Indicadores (`#FBF9F8`):** Linhas superiores finas (`#890D32`, `#DFD4D7`, `#9A5A14`) com destaques institucionais.
4. **Posicionamento do Escritório (`#FFFFFF`):** Layout 2 colunas com 3 diferenciais separados por linhas `#E7DDE0` (inspirado no slide *Quem é a FBA*).
5. **Grid de Áreas de Atuação (`#FBF9F8` + Watermark):** Cards `#FFFFFF` com borda `1px solid #E7DDE0`, ícone `#890D32` e link direto para a página aprofundada `/atuacao/[slug]`.
6. **Comparativo de Valor (`#FFFFFF`):** Estrutura Tradicional vs. Modelo FBA em card destacado `#F4EEF0` (`border-radius: 14px`).
7. **Bloco de Citação Editorial (`#FBF9F8`):** Card amplo `#890D32` (`border-radius: 12px`), *eyebrow* `#D9A45B`, citação em `Playfair Display Italic` branco.
8. **Liderança Técnica (`#FFFFFF`):** Apresentação da sócia-fundadora **Ana Carolina de Freitas Barbosa** com foto `border-radius: 12px`, formação/atuação e link para `/equipe`.
9. **Insights Recentes (`#FBF9F8`):** 3 artigos técnicos em cards limpos.
10. **CTA Final + Footer (`#240811`):** Encerramento com logo branco, pílula `#890D32` de contato direto, endereço em `#D9A45B` e aviso de sigilo.

### Página Específica de Área de Atuação (`/atuacao/[slug]`)
Cada prática possui conteúdo denso e estruturado para decisores:
1. **Hero da Prática (`#240811`):** Breadcrumb (`Início / Atuação / [Área]`), *eyebrow* `#D9A45B`, título H1, resumo executivo e botão de contato consultivo.
2. **Contexto e Desafios Atuais (`#FBF9F8`):** Quando contratar e quais riscos o trabalho mitiga.
3. **Escopo de Atuação Detalhado (`#FFFFFF`):** Grid de entregáveis jurídicos específicos da área (cards com borda `#E7DDE0`).
4. **Comparativo ou Tabela Técnica (`#FBF9F8`):** Quadro comparativo (ex.: *Pessoa Física vs. Holding Familiar* ou *Contrato Social vs. Acordo de Sócios*) com cabeçalho `#890D32`.
5. **Metodologia em Etapas (`#FFFFFF`):** Passo a passo numerado (`01` a `04`) com badges `44×44px` (`border-radius: 10px`) alternando `#890D32` e `#9A5A14`.
6. **Perguntas Frequentes (FAQ técnico) + Insights Relacionados (`#FBF9F8`):** Aprofundamento jurídico + links internos para artigos da mesma área.
7. **CTA Consultivo (`#240811`):** Convite sóbrio para reunião com os sócios.

---

## 4. Estrutura de Pastas do Repositório

```text
/
├── DESIGN_SYSTEM.md              # Tokens e diretrizes oficiais da marca
├── ARQUITETURA_SITE.md           # Esta documentação de arquitetura
├── next.config.ts                # Otimização de imagens e headers de segurança
├── public/
│   └── images/                   # Logotipos oficiais FBA e fotos institucionais
└── src/
    ├── app/
    │   ├── layout.tsx            # Fontes (Playfair Display + DM Sans), Metadata, Navbar & Footer
    │   ├── globals.css           # Tokens CSS (:root) + Tailwind v4 @theme
    │   ├── page.tsx              # Home
    │   ├── escritorio/page.tsx   # O Escritório
    │   ├── atuacao/
    │   │   ├── page.tsx          # Índice de Áreas de Atuação
    │   │   └── [slug]/page.tsx   # Página aprofundada por área (SSG)
    │   ├── equipe/page.tsx       # Sócios e Equipe
    │   ├── insights/
    │   │   ├── page.tsx          # Listagem com filtro por categoria
    │   │   └── [slug]/page.tsx   # Página individual do artigo (SSG)
    │   ├── contato/page.tsx      # Página de contato + formulário
    │   ├── privacidade/page.tsx  # Política de Privacidade (LGPD)
    │   ├── aviso-legal/page.tsx  # Aviso Legal / OAB
    │   ├── sitemap.ts            # Sitemap XML automático
    │   └── robots.ts             # Diretivas de indexação
    ├── components/
    │   ├── layout/               # Navbar, Footer, BrandWatermark
    │   ├── sections/             # SectionHeader, CtaSection, QuoteBlock
    │   ├── ui/                   # PracticeCard, InsightCard, ContactForm, InsightsFilter
    │   └── brand/                # FbaMarkSvg (marca d'água vetorial leve dos elos)
    └── data/
        ├── site.ts               # Dados institucionais (endereço, contatos, links, OAB)
        ├── practices.ts          # Conteúdo aprofundado das 5 áreas de atuação
        ├── team.ts               # Perfis de liderança e estrutura consultiva
        └── insights.ts           # Artigos técnicos sobre Holding, Societário e Governança
```

---

## 5. Conformidade e Boas Práticas Jurídicas (OAB)

- **Provimento OAB 205/2021:** Comunicação estritamente informativa e sóbria, sem promessas de resultado, sem preços/descontos e sem gatilhos promocionais agressivos.
- **LGPD:** Aviso claro de privacidade no formulário de contato e página dedicada (`/privacidade`).
- **Acessibilidade e Contraste:** Textos claros sobre `#240811`/`#890D32` e `#221F20`/`#554F51` sobre `#FBF9F8`/`#FFFFFF` mantendo razão de contraste AA/AAA.
