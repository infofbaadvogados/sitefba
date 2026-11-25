import { siteConfig } from "@/data/site";

export interface ProfileLinkItem {
  label: string;
  sublabel: string;
  href: string;
  external?: boolean;
  primary?: boolean;
  icon: "whatsapp" | "mail" | "globe" | "calendar" | "landmark" | "file-text";
}

export interface LinkProfile {
  slug: string;
  name: string;
  role: string;
  specialty: string;
  image?: string;
  links: [ProfileLinkItem, ProfileLinkItem, ProfileLinkItem];
  email: string;
  phone: string;
  address: string;
}

export const linkProfiles: LinkProfile[] = [
  {
    slug: "ana",
    name: "Ana Carolina de Freitas Barbosa",
    role: "Advogada • Sócia-Fundadora",
    specialty: "Especialista em Direito Societário, Empresarial e Holdings Familiares",
    image: "/images/ana-carolina.webp",
    email: "anacarolina@fbaadvogados.com.br",
    phone: "(11) 96422-3692",
    address: siteConfig.address.full,
    links: [
      {
        label: "Falar pelo WhatsApp",
        sublabel: "(11) 96422-3692 • Atendimento direto",
        href: siteConfig.whatsappUrl,
        external: true,
        primary: true,
        icon: "whatsapp",
      },
      {
        label: "Enviar E-mail Corporativo",
        sublabel: "anacarolina@fbaadvogados.com.br",
        href: "mailto:anacarolina@fbaadvogados.com.br",
        external: true,
        icon: "mail",
      },
      {
        label: "Conhecer a FBA Advogados",
        sublabel: "Direito Societário, Holding Familiar e Governança",
        href: "/",
        icon: "globe",
      },
    ],
  },
  {
    slug: "escritorio",
    name: "FBA Advogados",
    role: "Atendimento Institucional",
    specialty: "Direito Societário, Empresarial e Planejamento Patrimonial",
    email: siteConfig.email,
    phone: siteConfig.phone,
    address: siteConfig.address.full,
    links: [
      {
        label: "Agendar Reunião Estratégica",
        sublabel: "Presencial na Av. Paulista ou videoconferência",
        href: "/contato",
        primary: true,
        icon: "calendar",
      },
      {
        label: "WhatsApp Corporativo",
        sublabel: "(11) 96422-3692 • Canal reservado",
        href: siteConfig.whatsappUrl,
        external: true,
        icon: "whatsapp",
      },
      {
        label: "Explorar Áreas de Atuação",
        sublabel: "Holdings, Societário, Governança, Sucessório e M&A",
        href: "/atuacao",
        icon: "landmark",
      },
    ],
  },
  {
    slug: "governanca",
    name: "FBA Holding & Governança",
    role: "Núcleo Patrimonial e Sucessório",
    specialty: "Holdings Familiares, Protocolo Familiar e Eficiência Tributária",
    email: siteConfig.email,
    phone: siteConfig.phone,
    address: siteConfig.address.full,
    links: [
      {
        label: "Holding Familiar e Proteção Patrimonial",
        sublabel: "Entenda como estruturar o patrimônio em vida",
        href: "/atuacao/holding-familiar",
        primary: true,
        icon: "landmark",
      },
      {
        label: "Insights sobre Reforma Tributária e ITCMD",
        sublabel: "Artigos e análises técnicas da equipe",
        href: "/insights",
        icon: "file-text",
      },
      {
        label: "Solicitar Diagnóstico Reservado",
        sublabel: "Fale diretamente com a liderança",
        href: "/contato",
        icon: "calendar",
      },
    ],
  },
];

const profileBySlugMap = new Map(linkProfiles.map((p) => [p.slug, p]));

export function getLinkProfileBySlug(slug: string): LinkProfile | undefined {
  return profileBySlugMap.get(slug);
}
