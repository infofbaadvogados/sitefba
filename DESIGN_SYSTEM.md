# Design System — FBA Advogados & FBA Holding

Guia enxuto de identidade visual e tokens de interface extraído dos materiais oficiais da marca (`Apresentação - FBA Advogados.pdf`, `Modelo - Apresentação FBA - Slides Mestre.pdf`, `FBA Holding — Governança e Quadro Societário.pdf/.pptx`, `Tema1.thmx`, capturas do Guia de Marca e assinaturas HTML).

---

## 1. Direção Estética

- **Posicionamento:** Institucional, jurídico-empresarial, sóbrio, editorial e contemporâneo.
- **Princípio de Contraste:** Base clara e respirada (`#FBF9F8` / `#FFFFFF`) com blocos pontuais de autoridade em **Bordô FBA (`#890D32`)** ou **Bordô Profundo (`#240811`)**, combinados com acentos sutis em **Bronze/Ouro (`#9A5A14` / `#D9A45B`)**.
- **Superfícies:** Estética limpa (*flat* editorial), com bordas finas (`1px solid #E7DDE0`) em vez de sombras pesadas.
- **Motivo Gráfico (Watermark):** O símbolo dos elos entrelaçados da marca aparece em escala ampliada e baixa opacidade (`#F3ECEE` em fundos claros; ~3%–5% branco/vinho em fundos escuros) como textura sutil de fundo.

---

## 2. Paleta de Cores

### Cores da Marca e Acento
| Token | Hex | Regra de Uso (Guia de Marca + Aplicação) |
| :--- | :--- | :--- |
| `--color-brand-primary` | `#890D32` | **Bordô Principal.** Usar em até ~10% da tela: CTAs, cabeçalhos de tabela, KPIs principais, ícones, barra/seção de destaque e logo. |
| `--color-brand-chapter` | `#830E31` | Variação bordô para numerais gigantes de capítulo (`01`, `02`, etc.). |
| `--color-brand-deep` | `#240811` | **Fundo Escuro Institucional.** Capas, *hero sections* escuras e rodapés/encerramentos. |
| `--color-brand-shadow` | `#680015` | Bordô escuro usado em interseções do símbolo e variações sombreadas. |
| `--color-accent-bronze` | `#9A5A14` | **Ouro Escuro / Bronze.** *Eyebrows* (subtítulos uppercase) sobre fundo claro, destaques secundários e séries de gráficos. |
| `--color-accent-gold` | `#D9A45B` | **Ouro Claro.** *Eyebrows*, linhas decorativas e realces sobre fundos escuros (`#240811` / `#890D32`). |

### Fundos, Superfícies e Bordas
| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--color-bg-page` | `#FBF9F8` | Fundo principal das seções claras (off-white quente). |
| `--color-bg-surface` | `#FFFFFF` | Cards padrão, áreas de respiro e contraste neutro. |
| `--color-bg-tint` | `#F4EEF0` | Cards destacados (ex.: coluna recomendada em comparativos) e linhas alternadas. |
| `--color-bg-soft` | `#F3ECEE` | Marca d'água dos elos e superfícies suaves *(não usar para texto em fundo claro)*. |
| `--color-bg-rose` | `#C1819C` | Fundo secundário da paleta oficial *(não usar para texto, salvo em fundo escuro)*. |
| `--color-border-subtle` | `#E7DDE0` | Borda padrão de cards brancos (`1px solid #E7DDE0`) e divisores horizontais. |
| `--color-track` | `#DFD4D7` | Trilho (*track*) de barras de progresso e linhas separadoras discretas. |
| `--color-divider-dark` | `#A3264B` | Divisor interno sobre fundo `#890D32`. |

### Textos e Neutros
| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--color-text-primary` | `#221F20` | Títulos (`H1`–`H5`), termos em negrito e texto de alta ênfase em fundo claro. |
| `--color-text-secondary` | `#554F51` | Corpo de texto padrão em fundo claro (alinhado ao `#595959` do Guia de Marca). |
| `--color-text-guide` | `#595959` | Referência oficial do Guia de Marca para texto em fundo claro. |
| `--color-text-on-dark` | `#FFFFFF` | Títulos, CTAs e textos principais sobre `#890D32` ou `#240811`. |
| `--color-text-on-dark-muted` | `#E8CED6` / `#F3E4E9` | Subtítulos, metadados e legendas sobre fundos escuros. |
| `--color-neutral-black` | `#000000` | Contraste neutro máximo (usar com moderação segundo o Guia de Marca). |

---

## 3. Tipografia

### Famílias
- **Display / Títulos:** `'Playfair Display', Georgia, serif`
  - Pesos usados: `400` (Regular), `700` (Bold), `400 Italic` (citações), `700 Italic` (numerais de capítulo).
  - *Alternativa oficial prevista no Guia de Marca / Tema:* `'Lora', Georgia, serif`.
- **UI / Corpo / Metadados:** `'DM Sans', system-ui, -apple-system, sans-serif`
  - Pesos usados: `400` (Regular), `500` (Medium), `700` (Bold).
  - *Fallback para e-mail marketing:* `Arial, Helvetica, sans-serif`.

### Escala Tipográfica (Guia de Marca + Adaptação Web)

| Papel | Fonte & Peso | Guia de Marca | Uso Web Sugerido (`clamp`/rem) | Cor Padrão |
| :--- | :--- | :--- | :--- | :--- |
| **Números KPI / Destaque** | Playfair Display Bold | `96px` *(54–78pt nos slides)* | `clamp(3rem, 5vw, 6rem)` (`48–96px`), `line-height: 1.0` | `#890D32` / `#221F20` / `#9A5A14` |
| **H1 (Título Principal)** | Playfair Display Bold | `45px` | `clamp(2.25rem, 3.5vw, 2.8125rem)` (`36–45px`), `lh: 1.15` | `#221F20` / `#FFFFFF` |
| **H2 (Título de Seção)** | Playfair Display Bold | `36px` | `clamp(1.75rem, 2.5vw, 2.25rem)` (`28–36px`), `lh: 1.2` | `#221F20` |
| **H3 (Título Adicional)** | Playfair Display Bold | `32px` | `1.75rem–2rem` (`28–32px`), `lh: 1.25` | `#221F20` |
| **H4 (Título de Bloco)** | Playfair Display Bold | `27px` | `1.5rem–1.6875rem` (`24–27px`), `lh: 1.25` | `#221F20` |
| **Citação / Destaque** | Playfair Display Italic | `21px` | `1.25rem–1.5rem` (`20–24px`), `lh: 1.4` | `#890D32` / `#FFFFFF` |
| **H5 (Título de Card)** | Playfair Display Bold ou DM Sans Bold | `16px` *(16–18pt)* | `1rem–1.125rem` (`16–18px`), `lh: 1.35` | `#890D32` / `#221F20` |
| **Corpo Principal** | DM Sans Regular | `14px` *(13.6pt nos slides)* | `0.9375rem–1rem` (`15–16px`), `lh: 1.6` | `#554F51` |
| **Eyebrow / Kicker** | DM Sans Bold `UPPERCASE` | `12px` (grande) / `10px` (destaque) | `0.75rem` (`12px`), `letter-spacing: 0.08em` | `#9A5A14` (claro) / `#D9A45B` (escuro) |
| **Legenda / Nota** | DM Sans Regular | `11px` | `0.75rem–0.8125rem` (`12–13px`), `lh: 1.45` | `#554F51` / `#E8CED6` |

---

## 4. Espaçamento, Raios e Layout

- **Grid Web Recomendado:** Container máximo `1200px` (`max-w-6xl`), padding lateral `24px` (mobile) a `48px` (desktop), espaçamento entre seções `80px–112px`, `gap` padrão entre cards `24px–32px`.
- **Border Radius:**
  - `10px` — Badges numéricos (`44×44px`) e blocos compactos.
  - `12px` — Cards padrão, botões CTA, fotos de perfil e cartões institucionais.
  - `14px` — Cards amplos de destaque/comparação.
  - `9999px` — Barras de progresso em formato pílula.
- **Bordas & Sombras:** Preferir `border: 1px solid #E7DDE0` e alternância de fundo (`#FBF9F8` vs `#FFFFFF` vs `#F4EEF0`). Evitar *drop shadows* pesados.

---

## 5. Padrões de Componentes Observados

1. **Cabeçalho de Seção (*Eyebrow + Título*):** Kicker pequeno em `DM Sans Bold`, caixa alta, cor `#9A5A14` (ou `#D9A45B` no escuro), seguido imediatamente pelo título em `Playfair Display Bold`.
2. **Card Padrão:** Fundo `#FFFFFF`, borda `1px solid #E7DDE0`, `border-radius: 12px`, `padding: 28px–32px`, ícone em `#890D32` no topo, título curto e parágrafo em `#554F51`.
3. **Bloco de Métrica / KPI:** Linha superior fina (`2px`) em `#890D32`, `#9A5A14` ou `#DFD4D7`, número grande em `Playfair Display Bold` e legenda curta abaixo.
4. **Card Comparativo (Tradicional vs. FBA):** Coluna neutra sem fundo vs. coluna recomendada em card `#F4EEF0` (`border-radius: 14px`) com título em `#890D32`.
5. **Bloco de Citação:** Container `#890D32`, `border-radius: 12px`, kicker em `#D9A45B`, texto em `Playfair Display Italic` branco (`#FFFFFF`) e linha divisória curta dourada (`#D9A45B`).
6. **Badge de Passo Numerado (`01`, `02`, `03`):** Quadrado `44×44px`, `border-radius: 10px`, alternando `#890D32` e `#9A5A14` com número branco centralizado.
7. **Botão / Pílula CTA:** Fundo `#890D32`, texto `#FFFFFF` em `DM Sans Bold`, `border-radius: 12px`, padding confortável (`14px 28px`).
8. **Tabelas Institucionais:** Cabeçalho sólido em `#890D32` com texto branco (`DM Sans Bold`); linhas alternadas `#FFFFFF` e `#FBF9F8`/`#F4EEF0`; valores-chave destacados em `#890D32`.
9. **Variações do Logotipo:**
   - **Principal:** Símbolo (elos bordô `#890D32` + detalhe prata `#C3C0C1`) + barra vertical + `FBA ADVOGADOS` (`#890D32`).
   - **Negativo:** Versão 100% branca (`#FFFFFF`) sobre `#890D32` ou `#240811`.
   - **Reduzido / Favicon:** Apenas os elos entrelaçados.

---

## 6. Tokens Prontos (CSS Variables)

```css
:root {
  /* Brand */
  --fba-bordo: #890D32;
  --fba-bordo-chapter: #830E31;
  --fba-bordo-deep: #240811;
  --fba-bordo-dark: #680015;
  --fba-bronze: #9A5A14;
  --fba-gold: #D9A45B;

  /* Surfaces */
  --fba-bg: #FBF9F8;
  --fba-surface: #FFFFFF;
  --fba-surface-tint: #F4EEF0;
  --fba-surface-soft: #F3ECEE;
  --fba-rose: #C1819C;
  --fba-border: #E7DDE0;
  --fba-track: #DFD4D7;

  /* Text */
  --fba-text: #221F20;
  --fba-text-muted: #554F51;
  --fba-text-inverse: #FFFFFF;
  --fba-text-inverse-muted: #E8CED6;

  /* Typography */
  --font-display: 'Playfair Display', Georgia, serif;
  --font-serif-alt: 'Lora', Georgia, serif;
  --font-sans: 'DM Sans', system-ui, -apple-system, sans-serif;

  /* Radii */
  --radius-sm: 10px;
  --radius-md: 12px;
  --radius-lg: 14px;
  --radius-pill: 9999px;
}
```
