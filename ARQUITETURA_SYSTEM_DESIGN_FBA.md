# Arquitetura & System Design Adaptado — FBA Advogados (Inspiração Noerr.com)

Estudo técnico aprofundado da dinâmica de interface, navegação, tipografia e hierarquia de informação do portal **noerr.com** (`https://www.noerr.com/en`), traduzido integralmente para a identidade visual, paleta de cores e posicionamento da **FBA Advogados** ([DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)).

---

## 1. Diagnóstico Profundo do `noerr.com`

### 1.1 Header, Mega-Menus e Busca Global
- **Header Sticky Adaptativo:** Começa amplo sobre o Hero (`144px` na Noerr) e retrai suavemente ao rolar (`113px`), mudando o fundo para cor sólida institucional com transição suave.
- **Mega-Menu Full-Width (Drawer Ancorado no Topo):**
  - Acionado por **hover** (e clique navegável no link principal), abre um painel full-width escuro sobre *backdrop* escurecido, mantendo a barra superior visível com **sublinhado branco nítido** sob o item ativo e botão `X` dedicado.
  - **Hierarquia 100% tipográfica (sem poluição visual):** Colunas organizadas por pilares com título em negrito seguido de seta (`→`), acima de listas verticais limpas.
  - **Regra de Simplificação:** Itens sem subárvore complexa (como `Professionals` / `Equipe`) funcionam como **link direto**, evitando *dropdowns* desnecessários.
- **Drawer de Busca Global:** Ícone de lupa dedicado no canto direito abre um painel full-width no topo com campo amplo sem bordas (`"Search here"`), permitindo acesso instantâneo a áreas, temas e publicações.

### 1.2 Ritmo Visual da Home e Alternância de Blocos
- **Alternância Full-Bleed de Alto Contraste:** A página alterna blocos de largura total entre superfície escura, cor primária da marca e cinza/off-white claro, criando capítulos visuais inequívocos sem excesso de caixas empilhadas.
- **Hero Carrossel Editorial:** Slides em largura total com hierarquia limpa à esquerda (`H1` grande, subtítulo objetivo, CTA com entrada suave), setas quadradas `<` `>` e barras retangulares de paginação.
- **Faixa Split Color-Block (50% / 50%):** Assinatura visual onde cards de temas/áreas principais cruzam exatamente a divisa horizontal entre o fundo escuro superior e a faixa inferior — criando profundidade arquitetônica imediata.
- **Split Assimétrico 5/7:** Coluna esquerda dedicada ao título da seção e CTA de alto contraste; coluna direita com lista vertical separada apenas por linhas finas (`1px` hairline).
- **Carrosséis Horizontais Controlados:** Cabeçalho com título à esquerda e controles (`"Ver todos"` + setas `<` `>`) alinhados à direita.

### 1.3 Anatomia da Página de Área de Atuação (Referência *Family-Owned Businesses & Private Clients*)
1. **Hero Split Assimétrico (50/50):** Breadcrumb no topo, `H1` + posicionamento à esquerda e bloco visual/editorial à direita.
2. **Faixa Escura de Prova / Destaques (3 colunas):** Ícones lineares minimalistas + números/conceitos de impacto + texto curto.
3. **Miolo 65/35 (Conteúdo + Sidebar Sticky de Contato):**
   - *Esquerda (~65%):* Contextualização editorial + **Accordions expansíveis** ("Nossos Serviços") com divisores finos `1px` e rotação `180°` do chevron, permitindo profundidade técnica sem gerar "muro de texto".
   - *Direita (~35%, Sticky):* Bloco **"Seu Contato Direto"** com foto da sócia responsável, telefone/WhatsApp clicável, e-mail e link para a equipe — reduzindo o atrito entre leitura técnica e agendamento de reunião.
4. **Faixa Full-Bleed de Citação (Pull Quote):** Respiro editorial com frase de autoridade.
5. **Módulos Dinâmicos Filtrados:** Tabela comparativa, metodologia, insights da área e faixa split com áreas relacionadas.

---

## 2. Tradução para o System Design da FBA Advogados

Mantemos 100% dos tokens oficiais do [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md), substituindo o *preto + roxo elétrico + cinza* da Noerr pela paleta soberana da FBA:

| Papel na Dinâmica Noerr | Cor / Token Oficial FBA | Aplicação no Site FBA |
| :--- | :--- | :--- |
| Fundo Preto (`#000000`) | **Bordô Profundo `#240811`** | Hero Carrossel, Mega-Menu Drawer, Busca Global, Faixa de Prova e Footer. |
| Cor Vibrante (`#5642E8` / `#7060EB`) | **Bordô FBA `#890D32`** + **Dourado `#D9A45B`** | Botões CTA, Bloco Split 5/7, Pull Quote, cabeçalhos de tabela e realces ativos. |
| Fundo Cinza Claro (`#E6E6E6`) | **Off-White Quente `#FBF9F8`** & **Tint `#F4EEF0`** | Seções editoriais claras, cards comparativos e áreas de leitura longa. |
| Superfície Branca (`#FFFFFF`) | **Branco `#FFFFFF`** + Borda `#E7DDE0` | Seção de conteúdo 65/35, cards de insights e accordions. |
| Acento Secundário | **Bronze `#9A5A14`** (claro) / **Dourado `#D9A45B`** (escuro) | *Eyebrows* uppercase, barras ativas de slider, marcadores e links de destaque. |
| Tipografia Única (`ES Allianz N`) | **`Playfair Display` (Display) + `DM Sans` (UI/Corpo)** | Mantém a identidade editorial jurídica da FBA com escala hero ampliada (`clamp(2.35rem, 4.6vw, 3.75rem)`). |

---

## 3. Arquitetura de Navegação (Mega-Menus & Busca)

### Estrutura do Header Sticky
- **Altura Dinâmica:** `96px` no topo da página → contrai suavemente para `76px` no scroll com transição de fundo e borda `1px solid #E7DDE0`.
- **Itens Principais (4 links + 2 utilitários + CTA):**
  1. **Atuação** → Abre **Mega-Menu Full-Width (3 colunas)**:
     - *Patrimônio & Sucessão →* Holding Familiar, Planejamento Sucessório e Tributário, Reserva de Usufruto e Cláusulas.
     - *Societário & Governança →* Direito Societário e Empresarial, Governança Corporativa e Familiar, Acordos de Sócios e Conselhos.
     - *Operações & Contratos →* Contratos Empresariais, M&A e Reorganizações, Visão Geral das Práticas.
  2. **Insights** → Abre **Mega-Menu Full-Width (2 colunas)**:
     - *Temas em Foco →* Reforma Tributária e ITCMD, Blindagem e Acordos Societários, Governança Multigeracional, Holding Familiar.
     - *Explorar →* Todas as Publicações, Análises Técnicas, Perguntas Frequentes por Prática.
  3. **O Escritório** → Abre **Mega-Menu Full-Width (2 colunas)**:
     - *Institucional →* Quem Somos & Método, Princípios de Governança, Aviso Legal e Sigilo, Privacidade (LGPD).
     - *Sede & Contato →* Avenida Paulista (São Paulo), Agendar Reunião Estratégica.
  4. **Equipe** → Link direto (`/equipe`), sem *dropdown* intermediário.
  5. **Busca Global (Lupa)** → Abre **Search Drawer Full-Width** em `#240811` com pesquisa instantânea em client-side (zero latência) sobre todas as áreas, entregáveis e insights.
  6. **CTA `Contato`** → Botão `#890D32` sempre acessível.

---

## 4. Componentes Interativos Implementados (Vercel / React 19 Best Practices)

| Componente | Responsabilidade | Otimização Aplicada |
| :--- | :--- | :--- |
| `Navbar.tsx` | Sticky adaptativo + Mega-Menu Full-Width (hover/click/Esc) + Search Drawer instantâneo | Estado derivado para fechar ao trocar de rota (`openState.path === pathname`), listeners passivos de scroll, zero *fetch* bloqueante na busca. |
| `HeroSlider.tsx` | Carrossel editorial de 3 slides no Hero com setas `<` `>`, barras de progresso e pausa no hover | Animações via CSS transform/opacity (GPU-accelerated), acessível com `aria-live` e suporte a teclado. |
| `ServiceAccordion.tsx` | Accordions minimalistas com hairline `1px` e rotação `180°` do chevron para serviços e FAQs | Reduz carga cognitiva nas páginas profundas de prática mantendo SEO 100% indexável no DOM. |
| `HorizontalCarousel.tsx` | Carrossel horizontal com `scroll-snap` nativo e controles `<` `>` (`44×44px`) | Zero bibliotecas pesadas de slider (0 KB de SwiperJS no bundle!), usando `scrollBy` nativo suave. |

---

## 5. Impacto na Experiência e Performance (Vercel)

- **Zero dependências externas de slider/UI pesadas:** Todo o comportamento de Mega-Menu, Search Drawer, Hero Slider, Accordions e Carrossel Horizontal foi construído em React 19 + CSS/Tailwind v4 nativo, preservando bundle mínimo e carregamento instantâneo na CDN da Vercel.
- **Descoberta rápida:** O visitante encontra qualquer subtema jurídico em 1 clique pelo Mega-Menu ou pela Busca Global, e converte diretamente pela sidebar *sticky* de contato presente em todas as 5 páginas de atuação.
