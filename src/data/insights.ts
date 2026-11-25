export interface InsightSection {
  heading: string;
  paragraphs: string[];
}

export interface InsightArticle {
  slug: string;
  category: string;
  practiceSlug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  author: string;
  sections: InsightSection[];
  keyTakeaways: string[];
}

export const insightArticles: InsightArticle[] = [
  {
    slug: "reforma-tributaria-itcmd-progressivo-planejamento-sucessorio",
    category: "Planejamento Sucessório",
    practiceSlug: "planejamento-sucessorio",
    title: "ITCMD progressivo e Reforma Tributária: o que muda no planejamento sucessório",
    excerpt:
      "Entenda como a obrigatoriedade da progressividade do imposto sobre heranças e doações impacta famílias empresárias e por que o diagnóstico antecipado ganhou urgência.",
    publishedAt: "Novembro 2026",
    readTime: "6 min de leitura",
    author: "Ana Carolina de Freitas Barbosa",
    sections: [
      {
        heading: "A obrigatoriedade da progressividade estadual",
        paragraphs: [
          "Com a Emenda Constitucional nº 132/2023, todos os estados brasileiros passaram a adotar alíquotas progressivas para o ITCMD (Imposto sobre Transmissão Causa Mortis e Doação) em função do valor do quinhão ou da doação, aproximando transmissões relevantes do teto constitucional de 8%.",
          "Para famílias com patrimônios imobiliários e participações empresariais concentrados em estados que historicamente operavam com alíquota fixa mais baixa, o impacto financeiro sobre inventários futuros tornou-se significativamente mais sensível.",
        ],
      },
      {
        heading: "Avaliação de cotas e a importância da liquidez",
        paragraphs: [
          "Além da elevação potencial de alíquotas, a discussão legislativa sobre a base de cálculo de participações societárias reforça a necessidade de laudos consistentes, contabilidade segregada e planejamento cuidadoso da liquidez sucessória.",
          "Sem um plano de sucessão estruturado, herdeiros frequentemente se veem obrigados a vender imóveis estratégicos ou participações operacionais com deságio para quitar tributos e despesas do inventário.",
        ],
      },
      {
        heading: "Caminhos jurídicos para agir com segurança",
        paragraphs: [
          "O planejamento em vida não busca soluções artificiais, mas sim a organização lícita do patrimônio por meio de holdings, doações graduais com reserva de usufruto vitalício e governança familiar clara.",
          "Cada cenário deve ser simulado individualmente, avaliando custos de transição, regime de bens dos herdeiros e a necessidade de preservação integral do comando pelos fundadores.",
        ],
      },
    ],
    keyTakeaways: [
      "A progressividade do ITCMD eleva o custo de inventários não planejados para patrimônios relevantes.",
      "A doação gradual de cotas com reserva de usufruto preserva controle político e econômico em vida.",
      "Contabilidade segregada e diagnóstico prévio evitam surpresas tributárias e falta de liquidez.",
    ],
  },
  {
    slug: "contrato-social-vs-acordo-de-socios-blindagem-empresarial",
    category: "Direito Societário",
    practiceSlug: "direito-societario",
    title: "Contrato Social vs. Acordo de Sócios: como blindar empresas contra impasses decisórios",
    excerpt:
      "Por que depender apenas do contrato social registrado na Junta Comercial deixa lacunas críticas e como o acordo confidencial protege a continuidade da empresa.",
    publishedAt: "Outubro 2026",
    readTime: "5 min de leitura",
    author: "Ana Carolina de Freitas Barbosa",
    sections: [
      {
        heading: "Os limites do Contrato Social tradicional",
        paragraphs: [
          "O contrato social é um documento público arquivado na Junta Comercial. Por essa razão, ele deve cumprir sua função estrutural — capital, objeto, administração e quóruns essenciais — sem expor estratégias sensíveis da empresa ou detalhes internos da relação entre sócios.",
          "Na prática, muitas empresas utilizam minutas padronizadas que nada dispõem sobre critérios de valuation em caso de saída, ingresso de herdeiros, bloqueio de votos ou política de reinvestimento.",
        ],
      },
      {
        heading: "O papel estratégico do Acordo de Sócios",
        paragraphs: [
          "Arquivado de forma privada na sede da companhia, o Acordo de Sócios disciplina cenários sensíveis com discrição e força vinculante: direito de preferência, regras de venda conjunta (tag along e drag along), quóruns qualificados e prazos de pagamento na retirada de sócio.",
          "Quando bem alinhado ao contrato social, o acordo evita que uma divergência pessoal ou sucessória paralise a operação ou descapitalize o caixa do negócio.",
        ],
      },
    ],
    keyTakeaways: [
      "O Contrato Social é público; o Acordo de Sócios é privado e confidencial.",
      "Definir critérios de valuation e pagamento parcelado na saída evita descapitalização da empresa.",
      "Cláusulas de mediação e arbitragem preservam a reputação do negócio em eventuais disputas.",
    ],
  },
  {
    slug: "modelo-tres-circulos-governanca-empresas-familiares",
    category: "Governança",
    practiceSlug: "governanca-corporativa",
    title: "O Modelo dos Três Círculos na prática: separando Família, Propriedade e Gestão",
    excerpt:
      "Como grupos familiares consolidados estruturam conselhos e protocolos para preservar o relacionamento afetivo sem comprometer a meritocracia nos negócios.",
    publishedAt: "Setembro 2026",
    readTime: "5 min de leitura",
    author: "Ana Carolina de Freitas Barbosa",
    sections: [
      {
        heading: "Onde nascem os conflitos geracionais",
        paragraphs: [
          "Em empresas familiares de primeira geração, o fundador frequentemente acumula os papéis de patriarca, controlador e diretor executivo. Na transição para a segunda geração, esses papéis se multiplicam entre herdeiros com perfis, formações e expectativas diferentes.",
          "Sem fronteiras claras, questões afetivas invadem decisões operacionais e divergências empresariais deterioram a harmonia familiar.",
        ],
      },
      {
        heading: "Estruturando fóruns adequados para cada esfera",
        paragraphs: [
          "O Modelo dos Três Círculos propõe canais distintos: o Conselho de Família cuida de valores, história e coesão; a Assembleia de Sócios e a Holding definem capital, dividendos e proteção patrimonial; e a Diretoria Executiva foca em metas e eficiência operacional.",
          "A formalização dessas regras no Protocolo Familiar, combinada a critérios objetivos para o ingresso de herdeiros na gestão, fortalece a perenidade do grupo.",
        ],
      },
    ],
    keyTakeaways: [
      "Ser herdeiro e sócio não obriga nem garante automaticamente um cargo na diretoria executiva.",
      "Fóruns separados evitam que conflitos operacionais contaminem a convivência familiar.",
      "Políticas claras de dividendos e transparência financeira reduzem tensões entre núcleos familiares.",
    ],
  },
  {
    slug: "doacao-cotas-reserva-usufruto-clausulas-restritivas",
    category: "Holding Familiar",
    practiceSlug: "holding-familiar",
    title: "Doação de cotas com reserva de usufruto e cláusulas restritivas na Holding Familiar",
    excerpt:
      "Entenda os mecanismos jurídicos que permitem antecipar a sucessão patrimonial mantendo o comando vitalício dos fundadores e protegendo as cotas contra riscos externos.",
    publishedAt: "Agosto 2026",
    readTime: "6 min de leitura",
    author: "Ana Carolina de Freitas Barbosa",
    sections: [
      {
        heading: "Antecipar a sucessão sem perder autonomia",
        paragraphs: [
          "Uma das principais dúvidas de fundadores ao avaliar uma holding familiar é o receio de perder autonomia sobre o patrimônio construído ao longo da vida. O instituto da doação da nua-propriedade de cotas com reserva de usufruto vitalício resolve exatamente esse dilema.",
          "Por meio de redação societária precisa, os fundadores preservam os direitos políticos (voto e administração) e econômicos (recebimento de lucros), enquanto a transferência definitiva da propriedade plena ocorre automaticamente no futuro, fora de inventário.",
        ],
      },
      {
        heading: "Cláusulas restritivas que protegem o núcleo familiar",
        paragraphs: [
          "A doação pode ser acompanhada de cláusulas de incomunicabilidade (protegendo as cotas em caso de divórcio de herdeiros), impenhorabilidade (resguardando o patrimônio frente a dívidas pessoais futuras), inalienabilidade e reversão.",
          "A combinação correta desses instrumentos deve ser sempre fundamentada e coordenada com o acordo de sócios para garantir plena eficácia jurídica.",
        ],
      },
    ],
    keyTakeaways: [
      "Usufruto vitalício mantém voto, administração e dividendos com os fundadores.",
      "Incomunicabilidade e impenhorabilidade reforçam a proteção do patrimônio familiar.",
      "A cláusula de reversão garante o retorno das cotas ao doador em cenário de premoriência.",
    ],
  },
];

const insightBySlugMap = new Map(insightArticles.map((article) => [article.slug, article]));

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insightBySlugMap.get(slug);
}

export function getInsightsByPractice(practiceSlug: string): InsightArticle[] {
  return insightArticles.filter((article) => article.practiceSlug === practiceSlug);
}
