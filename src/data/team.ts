export interface TeamMember {
  id: string;
  name: string;
  role: string;
  eyebrow: string;
  specialty: string;
  bio: string[];
  focusAreas: string[];
  email: string;
  phone: string;
  whatsappUrl: string;
  image: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "ana-carolina-freitas-barbosa",
    name: "Ana Carolina de Freitas Barbosa",
    role: "Advogada • Sócia-Fundadora",
    eyebrow: "Liderança Técnica • Direito Societário e Empresarial",
    specialty: "Especialista em Direito Societário, Empresarial e Estruturação Patrimonial",
    bio: [
      "Lidera a atuação consultiva e estratégica da FBA Advogados em Direito Societário, Empresarial, Holdings Familiares e Governança Corporativa, assessorando fundadores, sócios e grupos empresariais em decisões patrimoniais e negociais de alta complexidade.",
      "Sua prática combina rigor técnico-jurídico com leitura prática de negócios, conduzindo diretamente o diagnóstico, a modelagem societária e a negociação de instrumentos sensíveis como acordos de sócios, protocolos familiares e reorganizações empresariais.",
    ],
    focusAreas: [
      "Direito Societário e Acordos de Sócios",
      "Estruturação de Holdings Familiares",
      "Governança Corporativa e Familiar",
      "Planejamento Patrimonial e Sucessório",
      "Operações Empresariais e Reorganizações",
    ],
    email: "anacarolina@fbaadvogados.com.br",
    phone: "(11) 96422-3692",
    whatsappUrl: "https://wa.me/5511964223692",
    image: "/images/ana-carolina.webp",
  },
];

export const advisoryPillars = [
  {
    title: "Atuação Direta e Personalizada",
    description:
      "Cada estrutura societária ou sucessória é conduzida com envolvimento direto da liderança técnica, evitando soluções padronizadas.",
  },
  {
    title: "Visão Multidisciplinar Integrada",
    description:
      "Conexão coordenada entre Direito Societário, Tributário, Sucessório e Contabilidade Estratégica para decisões consistentes.",
  },
  {
    title: "Sigilo e Discrição Institucional",
    description:
      "Protocolos rigorosos de confidencialidade para assuntos familiares, quadros societários e operações empresariais reservadas.",
  },
];
