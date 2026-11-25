export type PracticeIconName =
  | "landmark"
  | "building"
  | "shield"
  | "scale"
  | "file-text";

export interface PracticeDeliverable {
  title: string;
  description: string;
}

export interface PracticeStep {
  number: string;
  title: string;
  description: string;
}

export interface PracticeComparisonRow {
  criterion: string;
  traditional: string;
  structured: string;
}

export interface PracticeFaq {
  question: string;
  answer: string;
}

export interface PracticeArea {
  slug: string;
  chapter: string;
  icon: PracticeIconName;
  eyebrow: string;
  title: string;
  shortTitle: string;
  summary: string;
  heroDescription: string;
  contextTitle: string;
  contextParagraphs: string[];
  highlights: {
    label: string;
    value: string;
    caption: string;
    accent: "bordo" | "bronze" | "neutral";
  }[];
  deliverables: PracticeDeliverable[];
  comparison: {
    eyebrow: string;
    title: string;
    leftHeader: string;
    rightHeader: string;
    rows: PracticeComparisonRow[];
  };
  methodology: PracticeStep[];
  quote: {
    eyebrow: string;
    text: string;
    attribution: string;
  };
  faqs: PracticeFaq[];
}

export const practiceAreas: PracticeArea[] = [
  {
    slug: "holding-familiar",
    chapter: "01",
    icon: "landmark",
    eyebrow: "Arquitetura Patrimonial",
    title: "Holding Familiar e Proteção Patrimonial",
    shortTitle: "Holding Familiar",
    summary:
      "Estruturação jurídica sob medida para concentrar participações societárias e ativos imobiliários, preservando o comando dos fundadores e a continuidade entre gerações.",
    heroDescription:
      "Desenhamos sociedades controladoras e patrimoniais sob medida para organizar imóveis, empresas operacionais e reservas financeiras com segurança jurídica, segregação de riscos e governança clara.",
    contextTitle: "Por que estruturar o patrimônio em vida",
    contextParagraphs: [
      "Manter bens relevantes e participações empresariais diretamente na pessoa física expõe o patrimônio familiar à morosidade de inventários judiciais, condomínios indivisos entre herdeiros e riscos operacionais das atividades empresariais.",
      "A holding familiar atua como um eixo jurídico-societário que segrega o patrimônio estratégico da operação cotidiana, disciplina a sucessão por meio de doação de cotas com reserva de usufruto vitalício e estabelece regras objetivas de administração e liquidez.",
    ],
    highlights: [
      {
        label: "Controle Vitalício",
        value: "Usufruto",
        caption: "Fundadores preservam comando político e frutos econômicos em vida.",
        accent: "bordo",
      },
      {
        label: "Proteção Jurídica",
        value: "Cláusulas",
        caption: "Incomunicabilidade, impenhorabilidade e reversão na doação de cotas.",
        accent: "neutral",
      },
      {
        label: "Segregação",
        value: "Patrimônio",
        caption: "Isolamento entre ativos imobiliários estratégicos e riscos operacionais.",
        accent: "bronze",
      },
    ],
    deliverables: [
      {
        title: "Holding Pura, Mista ou Patrimonial",
        description:
          "Definição da tipologia societária mais aderente ao perfil dos ativos: participações em empresas operacionais, imóveis locados ou carteira financeira.",
      },
      {
        title: "Integralização de Bens e Participações",
        description:
          "Condução societária, registral e tributária da transferência de imóveis e cotas operacionais com análise prévia de ITBI e ganho de capital.",
      },
      {
        title: "Doação com Reserva de Usufruto",
        description:
          "Transferência planejada da nua-propriedade aos herdeiros preservando direito de voto, gestão e percepção de resultados aos fundadores.",
      },
      {
        title: "Cláusulas Restritivas de Blindagem",
        description:
          "Redação técnica de incomunicabilidade, impenhorabilidade, inalienabilidade e cláusula de reversão para proteção contra eventos familiares adversos.",
      },
      {
        title: "Engenharia de Classes de Cotas",
        description:
          "Diferenciação entre cotas ordinárias, preferenciais e poderes de veto estratégico para equilibrar direitos econômicos e políticos.",
      },
      {
        title: "Manutenção e Conformidade Societária",
        description:
          "Acompanhamento contínuo de atas, contabilidade segregada e revisões periódicas frente a alterações legislativas e ciclos familiares.",
      },
    ],
    comparison: {
      eyebrow: "Análise Comparativa",
      title: "Bens na Pessoa Física vs. Modelo de Holding Familiar",
      leftHeader: "Estrutura Tradicional (PF)",
      rightHeader: "Modelo Estruturado (Holding)",
      rows: [
        {
          criterion: "Sucessão",
          traditional: "Inventário judicial ou extrajudicial sujeito a bloqueios, custas elevadas e demora na partilha.",
          structured: "Transmissão planejada de cotas em vida com continuidade imediata da administração.",
        },
        {
          criterion: "Gestão de Ativos",
          traditional: "Condomínio indiviso entre herdeiros, gerando impasses sobre venda, locação ou reforma.",
          structured: "Regras objetivas de administração, quóruns qualificados e mandatos definidos.",
        },
        {
          criterion: "Exposição a Riscos",
          traditional: "Patrimônio familiar misturado aos riscos trabalhistas, cíveis e fiscais da operação.",
          structured: "Segregação societária e contábil entre bens estratégicos e empresas operacionais.",
        },
        {
          criterion: "Eficiência Tributária",
          traditional: "Rendas de aluguel sujeitas à tabela progressiva de até 27,5% no carnê-leão.",
          structured: "Análise de regime corporativo e planejamento legal frente à reforma tributária (LC 214/2025).",
        },
      ],
    },
    methodology: [
      {
        number: "01",
        title: "Diagnóstico Patrimonial e Familiar",
        description:
          "Levantamento completo de imóveis, empresas, passivos, regimes de casamento e objetivos sucessórios da família.",
      },
      {
        number: "02",
        title: "Modelagem Jurídica e Tributária",
        description:
          "Desenho do organograma societário, simulação de impactos fiscais (ITBI, ITCMD, IR) e definição de governança.",
      },
      {
        number: "03",
        title: "Constituição e Integralização",
        description:
          "Elaboração do contrato social, registro na Junta Comercial, integralização de ativos e averbações cartorárias.",
      },
      {
        number: "04",
        title: "Acordo de Sócios e Sucessão",
        description:
          "Formalização do acordo confidencial, doação de cotas com usufruto e implantação dos rituais de governança.",
      },
    ],
    quote: {
      eyebrow: "Princípio Patrimonial",
      text: "A sucessão não deve ser encarada como um evento isolado, mas como um processo contínuo sustentado por governança e segurança jurídica.",
      attribution: "Diretriz de Estruturação Patrimonial — FBA Advogados",
    },
    faqs: [
      {
        question: "Os fundadores perdem o controle dos bens ao constituir uma holding familiar?",
        answer:
          "Não. Por meio da reserva de usufruto vitalício sobre as cotas doadas e de cláusulas específicas de administração e voto, os fundadores mantêm o comando integral das decisões e dos rendimentos enquanto desejarem.",
      },
      {
        question: "Toda família com imóveis precisa abrir uma holding?",
        answer:
          "Não existe solução padronizada. Realizamos sempre um diagnóstico prévio para comparar o custo de constituição e manutenção frente aos benefícios sucessórios, protetivos e tributários no caso concreto.",
      },
      {
        question: "A reforma tributária inviabilizou a holding familiar?",
        answer:
          "Não inviabilizou, mas tornou o desenho técnico indispensável. Com a progressividade obrigatória do ITCMD (EC 132/2023) e a transição sobre locação imobiliária (LC 214/2025), a modelagem personalizada é ainda mais relevante.",
      },
    ],
  },
  {
    slug: "direito-societario",
    chapter: "02",
    icon: "building",
    eyebrow: "Estrutura Empresarial",
    title: "Direito Societário e Empresarial",
    shortTitle: "Direito Societário",
    summary:
      "Assessoria consultiva estratégica para empresas fechadas e grupos familiares em constituição societária, acordos de sócios, entrada de investidores e prevenção de litígios.",
    heroDescription:
      "Construímos bases societárias sólidas para negócios em crescimento ou consolidação, alinhando interesses entre sócios fundadores, executivos e investidores com precisão contratual.",
    contextTitle: "Segurança jurídica para crescer sem ruídos societários",
    contextParagraphs: [
      "Grande parte dos conflitos que paralisam empresas saudáveis nasce de contratos sociais genéricos, ausência de regras de saída (valuation e forma de pagamento) ou indefinição sobre limites de alçada dos administradores.",
      "Nossa atuação societária vai além da rotina registral: desenhamos arquiteturas contratuais que antecipam cenários de sucessão, ingresso de terceiros, distribuição desproporcional de lucros e resolução sigilosa de divergências.",
    ],
    highlights: [
      {
        label: "Alinhamento",
        value: "Acordos",
        caption: "Regras privadas de voto, preferência, tag/drag along e saída programada.",
        accent: "bordo",
      },
      {
        label: "Decisão",
        value: "Quóruns",
        caption: "Deliberações ordinárias e matérias estratégicas protegidas por quórum qualificado.",
        accent: "neutral",
      },
      {
        label: "Sigilo",
        value: "Arbitragem",
        caption: "Mediação prévia e cláusula compromissória para evitar exposição judicial.",
        accent: "bronze",
      },
    ],
    deliverables: [
      {
        title: "Contratos Sociais e Estatutos sob Medida",
        description:
          "Estruturação de sociedades limitadas e sociedades anônimas de capital fechado com cláusulas adaptadas à realidade operacional.",
      },
      {
        title: "Acordos de Sócios e Acionistas",
        description:
          "Instrumento confidencial para regular bloco de voto, direito de preferência, não concorrência, política de dividendos e apuração de haveres.",
      },
      {
        title: "Entrada e Saída Programada de Sócios",
        description:
          "Fluxos claros de notificação prévia, critérios de avaliação patrimonial (valuation) e parcelamento que preservam o caixa da empresa.",
      },
      {
        title: "Prevenção e Resolução de Conflitos Societários",
        description:
          "Mediação estratégica, renegociação de participações e condução de arbitragens ou litígios societários sensíveis.",
      },
      {
        title: "Assessoria Contínua de Secretariado Societário",
        description:
          "Elaboração de atas de assembleias e reuniões de sócios, livros societários, alterações contratuais e regularização cadastral.",
      },
      {
        title: "Planos de Incentivo e Retenção (Partnership)",
        description:
          "Modelagem de ingresso de executivos-chave por meio de vesting, opções ou cotas sem diluição descontrolada dos fundadores.",
      },
    ],
    comparison: {
      eyebrow: "Instrumentos Complementares",
      title: "Contrato Social vs. Acordo de Sócios",
      leftHeader: "Contrato Social",
      rightHeader: "Acordo de Sócios",
      rows: [
        {
          criterion: "Publicidade",
          traditional: "Registro obrigatório na Junta Comercial, com acesso público a terceiros.",
          structured: "Instrumento privado e confidencial, arquivado na sede da sociedade.",
        },
        {
          criterion: "Conteúdo",
          traditional: "Capital social, sede, objeto, quotas e regras básicas de administração.",
          structured: "Bloco de voto, critérios de valuation, lock-up, saída programada e governança.",
        },
        {
          criterion: "Flexibilidade",
          traditional: "Alterações exigem arquivamento formal e atualização cadastral.",
          structured: "Atualização ágil conforme os ciclos de maturidade da empresa e dos sócios.",
        },
        {
          criterion: "Força Vinculante",
          traditional: "Rege a relação perante terceiros e órgãos públicos.",
          structured: "Vincula a sociedade, administradores e herdeiros signatários com execução específica.",
        },
      ],
    },
    methodology: [
      {
        number: "01",
        title: "Auditoria Societária",
        description:
          "Revisão de contratos vigentes, atas, quadro societário atual e mapeamento de vulnerabilidades decisórias.",
      },
      {
        number: "02",
        title: "Alinhamento com os Sócios",
        description:
          "Reuniões estruturadas para definir expectativas de crescimento, dividendos, papéis executivos e cenários de saída.",
      },
      {
        number: "03",
        title: "Redação Técnica dos Instrumentos",
        description:
          "Elaboração integrada de contrato/estatuto social e acordo de sócios sem contradições interpretativas.",
      },
      {
        number: "04",
        title: "Implantação e Registro",
        description:
          "Formalização de assinaturas, arquivamento na Junta Comercial e orientação prática para a diretoria.",
      },
    ],
    quote: {
      eyebrow: "Estabilidade Empresarial",
      text: "Contratos societários bem estruturados não são feitos para tempos de crise — são desenhados para garantir que a crise nunca paralise a empresa.",
      attribution: "Prática Societária — FBA Advogados",
    },
    faqs: [
      {
        question: "Empresas limitadas (Ltda.) podem ter Acordo de Sócios?",
        answer:
          "Sim. Com a aplicação supletiva da Lei das S.A. prevista no contrato social, o Acordo de Sócios em sociedades limitadas possui plena validade jurídica e força vinculante entre sócios e administradores.",
      },
      {
        question: "Qual é o melhor momento para revisar o contrato social?",
        answer:
          "Sempre antes de momentos críticos: crescimento acelerado, entrada de novos sócios ou investidores, ingresso de familiares na operação ou aquisição de ativos relevantes.",
      },
    ],
  },
  {
    slug: "governanca-corporativa",
    chapter: "03",
    icon: "shield",
    eyebrow: "Coesão Multigeracional",
    title: "Governança Corporativa e Familiar",
    shortTitle: "Governança Corporativa",
    summary:
      "Implantação de protocolos familiares, conselhos consultivos e regras de profissionalização que harmonizam relações afetivas e performance empresarial.",
    heroDescription:
      "Estruturamos o equilíbrio entre Família, Propriedade e Empresa para transformar empresas familiares em grupos perenes, transparentes e preparados para a transição geracional.",
    contextTitle: "Separar propriedade de gestão preserva a família e o negócio",
    contextParagraphs: [
      "A maior causa de perda de valor em empresas familiares na passagem da primeira para a segunda e terceira gerações não é apenas tributária, mas de governança: confusão entre caixa pessoal e empresarial, critérios subjetivos para cargos executivos e falta de fóruns claros de decisão.",
      "Baseados nas melhores práticas do IBGC e da experiência com grupos familiares consolidados, estruturamos protocolos familiares, conselhos e rituais anuais que garantem transparência, equidade e prestação de contas.",
    ],
    highlights: [
      {
        label: "Três Círculos",
        value: "Separação",
        caption: "Limites claros entre Esfera da Família, Propriedade e Gestão Executiva.",
        accent: "bordo",
      },
      {
        label: "Mérito",
        value: "Protocolo",
        caption: "Critérios objetivos de formação e experiência para herdeiros na gestão.",
        accent: "neutral",
      },
      {
        label: "Rituais",
        value: "Conselhos",
        caption: "Assembleias, Conselho de Administração e Conselho de Família estruturados.",
        accent: "bronze",
      },
    ],
    deliverables: [
      {
        title: "Protocolo Familiar (Constituição Familiar)",
        description:
          "Carta de valores, regras de ingresso de familiares nas empresas, uso de bens comuns, política de comunicação e preservação do legado.",
      },
      {
        title: "Estruturação de Conselhos",
        description:
          "Regimentos internos para Assembleia de Sócios, Conselho de Administração, Conselho Consultivo e Conselho de Família.",
      },
      {
        title: "Política de Destinação de Lucros e Reservas",
        description:
          "Regras equilibradas entre distribuição previsível de dividendos aos núcleos familiares, reinvestimento operacional e fundo de reserva.",
      },
      {
        title: "Critérios de Profissionalização",
        description:
          "Definição de requisitos acadêmicos, experiência externa prévia e avaliação de desempenho para sucessores e executivos.",
      },
      {
        title: "Calendário Anual de Governança",
        description:
          "Cronograma de rituais: prestação de contas auditadas, revisão orçamentária, fórum familiar e planejamento estratégico.",
      },
      {
        title: "Cláusula Compromissória e Mediação",
        description:
          "Mecanismos confidenciais de resolução de divergências para proteger a reputação do grupo e evitar bloqueios judiciais.",
      },
    ],
    comparison: {
      eyebrow: "Órgãos de Decisão",
      title: "Arquitetura de Governança: Gestão Informal vs. Governança Estruturada",
      leftHeader: "Gestão Informal",
      rightHeader: "Governança Estruturada FBA",
      rows: [
        {
          criterion: "Decisões Estratégicas",
          traditional: "Concentradas em reuniões informais sem registro ou critérios de aprovação.",
          structured: "Deliberadas em Conselho e Assembleia com pautas, atas e quóruns claros.",
        },
        {
          criterion: "Ingresso de Herdeiros",
          traditional: "Definido por vínculo afetivo, gerando tensões com executivos de mercado.",
          structured: "Guiado por Protocolo Familiar com critérios de formação, mérito e avaliação.",
        },
        {
          criterion: "Dividendos e Caixa",
          traditional: "Retiradas esporádicas que comprometem o capital de giro ou geram percepção de injustiça.",
          structured: "Política formal de dividendos, reservas de liquidez e demonstrações trimestrais.",
        },
        {
          criterion: "Conflitos",
          traditional: "Escalam para disputas pessoais e ações judiciais públicas.",
          structured: "Tratados em Fórum Familiar, mediação prévia e arbitragem sigilosa.",
        },
      ],
    },
    methodology: [
      {
        number: "01",
        title: "Escuta dos Núcleos Familiares",
        description:
          "Entrevistas individuais e confidenciais com fundadores e sucessores para mapear expectativas e pontos sensíveis.",
      },
      {
        number: "02",
        title: "Desenho da Matriz de Órgãos",
        description:
          "Definição de papéis, mandatos, periodicidade e limites de alçada entre sócios, conselho e diretoria.",
      },
      {
        number: "03",
        title: "Construção do Protocolo Familiar",
        description:
          "Redação colaborativa e validação jurídica em harmonia com o Contrato Social e o Acordo de Sócios.",
      },
      {
        number: "04",
        title: "Implantação dos Rituais",
        description:
          "Acompanhamento das primeiras reuniões de conselho e assembleia para consolidar a cultura de governança.",
      },
    ],
    quote: {
      eyebrow: "Fundamento IBGC",
      text: "Transparência, equidade, prestação de contas e responsabilidade corporativa são os pilares que mantêm famílias unidas e negócios prósperos.",
      attribution: "Governança Corporativa e Familiar — FBA Advogados",
    },
    faqs: [
      {
        question: "O Protocolo Familiar tem validade jurídica?",
        answer:
          "O Protocolo Familiar estabelece diretrizes éticas, culturais e organizacionais. Para garantir plena exigibilidade jurídica, refletimos suas cláusulas patrimoniais e políticas no Contrato Social e no Acordo de Sócios.",
      },
      {
        question: "Empresas de médio porte também se beneficiam de governança?",
        answer:
          "Sim. A governança é proporcional ao porte do grupo: pode começar com um conselho consultivo enxuto, regras claras de dividendos e um protocolo objetivo, evoluindo conforme o crescimento.",
      },
    ],
  },
  {
    slug: "planejamento-sucessorio",
    chapter: "04",
    icon: "scale",
    eyebrow: "Sucessão & Eficiência Fiscal",
    title: "Planejamento Sucessório e Tributário",
    shortTitle: "Planejamento Sucessório",
    summary:
      "Estratégias lícitas de transmissão patrimonial em vida, mitigação do impacto do ITCMD progressivo e adequação à reforma tributária para preservar a liquidez da família.",
    heroDescription:
      "Unimos Direito de Sucessões, Societário e Tributário para evitar a dilapidação patrimonial em inventários, estruturar liquidez sucessória e adequar a família às novas regras fiscais.",
    contextTitle: "Antecipar decisões reduz custos, conflitos e perda de liquidez",
    contextParagraphs: [
      "Em inventários não planejados, a combinação de ITCMD, despesas cartorárias, honorários e eventual venda apressada de imóveis para pagamento de tributos pode consumir parcela expressiva do patrimônio construído ao longo de décadas.",
      "Com a obrigatoriedade da progressividade do ITCMD introduzida pela Reforma Tributária (EC 132/2023) e novas regras sobre tributação imobiliária e distribuição de lucros, o planejamento sucessório técnico deixou de ser opcional para famílias empresárias.",
    ],
    highlights: [
      {
        label: "Reforma Tributária",
        value: "ITCMD",
        caption: "Análise estadual das alíquotas progressivas e planejamento gradual de doações.",
        accent: "bordo",
      },
      {
        label: "Liquidez",
        value: "Proteção",
        caption: "Evita venda forçada de ativos imobilizados para quitar custos sucessórios.",
        accent: "neutral",
      },
      {
        label: "Segurança",
        value: "Legalidade",
        caption: "Elisão fiscal estritamente fundamentada na legislação e jurisprudência atual.",
        accent: "bronze",
      },
    ],
    deliverables: [
      {
        title: "Estudo Comparativo de Cenários Sucessórios",
        description:
          "Simulação técnica entre inventário judicial, testamento, doação direta e transmissão estruturada via holding familiar.",
      },
      {
        title: "Planejamento de Doações e Usufruto",
        description:
          "Organização escalonada de transmissões em vida respeitando a legítima, a parte disponível e as faixas estaduais de ITCMD.",
      },
      {
        title: "Testamentos e Diretivas Patrimoniais",
        description:
          "Redação de testamentos públicos ou cerrados alinhados aos instrumentos societários e pactos antenupciais dos herdeiros.",
      },
      {
        title: "Adequação Tributária da Carteira Imobiliária",
        description:
          "Revisão da tributação sobre aluguéis, ganho de capital e impactos da LC 214/2025 sobre estruturas patrimoniais.",
      },
      {
        title: "Planejamento de Distribuição de Lucros",
        description:
          "Adequação societária e financeira da retirada de dividendos conforme as atualizações legislativas federais vigentes.",
      },
      {
        title: "Coordenação com Estruturas Internacionais",
        description:
          "Integração jurídica de bens no Brasil com ativos no exterior em conjunto com assessores financeiros e tributários.",
      },
    ],
    comparison: {
      eyebrow: "Impacto Patrimonial",
      title: "Inventário Não Planejado vs. Sucessão Planejada",
      leftHeader: "Inventário Sem Planejamento",
      rightHeader: "Sucessão Planejada FBA",
      rows: [
        {
          criterion: "Tempo de Resolução",
          traditional: "Processos judiciais podem se estender por anos, travando vendas e decisões empresariais.",
          structured: "Transição organizada em vida, com sucessão administrativa imediata.",
        },
        {
          criterion: "Custo e Liquidez",
          traditional: "Concentração súbita de tributos e custas, frequentemente exigindo deságio na venda de bens.",
          structured: "Previsibilidade tributária, aproveitamento lícito de faixas e reserva de liquidez.",
        },
        {
          criterion: "Vontade dos Fundadores",
          traditional: "Partilha rígida e sujeita a disputas sobre avaliação e destinação de cada bem.",
          structured: "Destinação equilibrada respeitando a legítima e os interesses de cada herdeiro.",
        },
        {
          criterion: "Privacidade",
          traditional: "Inventários judiciais expõem o patrimônio familiar a autos frequentemente acessíveis.",
          structured: "Maior discrição por meio de instrumentos societários e acordos privados.",
        },
      ],
    },
    methodology: [
      {
        number: "01",
        title: "Inventário Patrimonial em Vida",
        description:
          "Mapeamento de ativos, titularidades, valores históricos e de mercado, além da árvore sucessória completa.",
      },
      {
        number: "02",
        title: "Simulação Tributária e Jurídica",
        description:
          "Cálculo comparativo de cenários considerando legislação estadual do ITCMD e normas federais aplicáveis.",
      },
      {
        number: "03",
        title: "Estruturação dos Instrumentos",
        description:
          "Elaboração articulada de escrituras, alterações societárias, cláusulas restritivas e testamentos.",
      },
      {
        number: "04",
        title: "Revisão Periódica",
        description:
          "Atualização do planejamento diante de novos investimentos, nascimentos, casamentos ou reformas fiscais.",
      },
    ],
    quote: {
      eyebrow: "Visão de Legado",
      text: "Planejar a sucessão é um ato de cuidado e responsabilidade com o patrimônio construído e com a harmonia das próximas gerações.",
      attribution: "Planejamento Sucessório — FBA Advogados",
    },
    faqs: [
      {
        question: "É possível planejar a sucessão respeitando todos os herdeiros necessários?",
        answer:
          "Sim. Todo planejamento sucessório conduzido pelo escritório observa rigorosamente a legítima (50% destinada aos herdeiros necessários) e utiliza a parte disponível e a organização de ativos de forma plenamente legal.",
      },
      {
        question: "O planejamento sucessório serve apenas para grandes fortunas?",
        answer:
          "Não. Famílias com imóveis, empresas operacionais ou participações relevantes já sofrem forte impacto de custos e conflitos em inventários, beneficiando-se de uma arquitetura proporcional ao seu patrimônio.",
      },
    ],
  },
  {
    slug: "contratos-e-operacoes",
    chapter: "05",
    icon: "file-text",
    eyebrow: "Operações Estratégicas",
    title: "Contratos Empresariais, M&A e Reorganizações",
    shortTitle: "Contratos & M&A",
    summary:
      "Condução técnica de fusões, aquisições, cisões, incorporações e contratos empresariais complexos com foco em alocação precisa de riscos e agilidade negocial.",
    heroDescription:
      "Apoiamos empresários, holdings e grupos familiares em operações estratégicas de compra e venda de empresas, reorganizações societárias e negociação de contratos de alto valor.",
    contextTitle: "Precisão contratual nas decisões que transformam o negócio",
    contextParagraphs: [
      "Operações de aquisição, venda parcial de participação, cisão de unidades de negócio ou celebração de parcerias comerciais estratégicas exigem uma leitura jurídica que compreenda profundamente o modelo econômico da empresa.",
      "Nossa equipe conduz cada etapa — da carta de intenções e due diligence ao fechamento (closing) e integração pós-operação — protegendo o patrimônio dos sócios contra contingências ocultas e ambiguidades contratuais.",
    ],
    highlights: [
      {
        label: "Transações",
        value: "M&A",
        caption: "Assessoria completa para vendedores e compradores em operações societárias.",
        accent: "bordo",
      },
      {
        label: "Reorganização",
        value: "Grupos",
        caption: "Cisões, incorporações e transformações para ganho de eficiência operacional.",
        accent: "neutral",
      },
      {
        label: "Contratos",
        value: "Segurança",
        caption: "Redação e revisão estratégica com matriz clara de responsabilidades e garantias.",
        accent: "bronze",
      },
    ],
    deliverables: [
      {
        title: "Compra e Venda de Participações (M&A)",
        description:
          "Elaboração e negociação de NDA, Memorando de Entendimentos (MoU), Contrato de Compra e Venda de Quotas/Ações (SPA) e garantias.",
      },
      {
        title: "Due Diligence Jurídica",
        description:
          "Auditoria societária, contratual e de contingências para embasar precificação, ajustes de preço e cláusulas de indenização.",
      },
      {
        title: "Reorganizações Societárias",
        description:
          "Condução jurídica de cisões, fusões, incorporações e transformações de tipo societário entre empresas do mesmo grupo.",
      },
      {
        title: "Contratos Comerciais e Imobiliários Corporativos",
        description:
          "Contratos de distribuição, fornecimento estratégico, prestação de serviços complexos, locações built-to-suit e parcerias.",
      },
      {
        title: "Joint Ventures e Parcerias Estratégicas",
        description:
          "Estruturação de veículos societários ou contratuais para novos negócios com governança compartilhada e regras de saída.",
      },
      {
        title: "Gestão Preventiva de Riscos Contratuais",
        description:
          "Revisão de carteira de contratos críticos com foco em garantias, penalidades equilibradas, LGPD e resolução arbitral.",
      },
    ],
    comparison: {
      eyebrow: "Gestão de Risco",
      title: "Negociação Sem Assessoria Dedicada vs. Condução Técnica FBA",
      leftHeader: "Contratos Padronizados",
      rightHeader: "Arquitetura Contratual FBA",
      rows: [
        {
          criterion: "Contingências Passadas",
          traditional: "Passivos ocultos descobertos apenas após o fechamento da operação.",
          structured: "Mapeamento prévio via due diligence com mecanismos de retenção e indenização.",
        },
        {
          criterion: "Clareza Negocial",
          traditional: "Cláusulas genéricas que geram interpretações divergentes na execução.",
          structured: "Obrigações, metas (earn-out) e condições precedentes descritas com rigor técnico.",
        },
        {
          criterion: "Saída e Rescisão",
          traditional: "Multas desproporcionais ou lacunas sobre propriedade intelectual e clientes.",
          structured: "Regras equilibradas de transição, confidencialidade e não concorrência.",
        },
        {
          criterion: "Resolução de Disputas",
          traditional: "Judicialização lenta e pública em caso de inadimplemento.",
          structured: "Escalonamento com negociação direta, mediação e arbitragem especializada.",
        },
      ],
    },
    methodology: [
      {
        number: "01",
        title: "Entendimento do Negócio e Estratégia",
        description:
          "Imersão nos objetivos comerciais da operação e definição dos pontos inegociáveis para os sócios.",
      },
      {
        number: "02",
        title: "Auditoria e Mapeamento de Riscos",
        description:
          "Levantamento documental e jurídico para quantificar riscos e estruturar proteções contratuais.",
      },
      {
        number: "03",
        title: "Negociação e Redação",
        description:
          "Condução objetiva das rodadas de negociação preservando o relacionamento comercial entre as partes.",
      },
      {
        number: "04",
        title: "Fechamento e Pós-Operação",
        description:
          "Verificação das condições precedentes, assinatura, registros societários e acompanhamento da transição.",
      },
    ],
    quote: {
      eyebrow: "Rigor Operacional",
      text: "Em operações societárias, a qualidade da arquitetura jurídica define não apenas o fechamento do negócio, mas a tranquilidade dos anos seguintes.",
      attribution: "Contratos e Operações — FBA Advogados",
    },
    faqs: [
      {
        question: "Quando envolver o escritório em uma venda ou aquisição de empresa?",
        answer:
          "O momento ideal é antes da assinatura de qualquer proposta vinculante ou Memorando de Entendimentos (MoU), quando ainda há ampla margem para estruturar preço, garantias e estrutura tributária.",
      },
      {
        question: "O escritório atua em reorganizações internas de grupos familiares?",
        answer:
          "Sim. Cisões e incorporações internas são ferramentas frequentes para separar ramos de atividade, preparar uma unidade para venda ou organizar ativos sob uma holding controladora.",
      },
    ],
  },
];

const practiceBySlugMap = new Map(practiceAreas.map((area) => [area.slug, area]));

export function getPracticeBySlug(slug: string): PracticeArea | undefined {
  return practiceBySlugMap.get(slug);
}
