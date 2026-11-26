export interface SiteAddress {
  street: string;
  neighborhood: string;
  city: string;
  state: string;
  zip: string;
  full: string;
}

export interface SiteConfig {
  name: string;
  legalName: string;
  url: string;
  tagline: string;
  description: string;
  email: string;
  partnerEmail: string;
  phone: string;
  phoneInternational: string;
  whatsappUrl: string;
  businessHours: string;
  locationShort: string;
  address: SiteAddress;
  oabNotice: string;
  confidentialityNotice: string;
  defaultTitle?: string;
  keywords?: string[];
  areaServed?: string[];
  sameAs?: string[];
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface MegaMenuLink {
  label: string;
  href: string;
  sub?: string;
}

export interface MegaMenuColumn {
  heading: string;
  href: string;
  links: MegaMenuLink[];
}

export interface NavigationConfig {
  navLinks: NavLinkItem[];
  megaMenus: {
    atuacao: {
      colsClass: string;
      columns: MegaMenuColumn[];
    };
    insightsExtraColumn: MegaMenuColumn;
    escritorio: {
      colsClass: string;
      columns: MegaMenuColumn[];
    };
  };
  footerInstitutionalLinks: NavLinkItem[];
}

export interface CtaPreset {
  eyebrow: string;
  accentWord: string;
  title: string;
  description: string;
  primaryButtonLabel?: string;
}

export type CtaPresetKey = "default" | "home" | "practice";

export type CtaContent = Record<CtaPresetKey, CtaPreset>;

export interface HeroSlide {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  chapter: string;
  panelTitle: string;
  panelItems: string[];
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export interface MethodRow {
  tag: string;
  eyebrow: string;
  title: string;
  detail: string;
}

export interface ComparisonBullet {
  label: string;
  text: string;
}

export interface HomeContent {
  heroSlides: HeroSlide[];
  strategicThemes: {
    eyebrow: string;
    title: string;
    viewAllLabel: string;
    viewAllHref: string;
  };
  methodSection: {
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    rows: MethodRow[];
  };
  comparisonSection: {
    eyebrow: string;
    title: string;
    description: string;
    traditional: {
      eyebrow: string;
      title: string;
      items: ComparisonBullet[];
    };
    structured: {
      eyebrow: string;
      title: string;
      items: ComparisonBullet[];
    };
  };
  insightsSection: {
    eyebrow: string;
    title: string;
    viewAllHref: string;
    viewAllLabel: string;
  };
}

export interface AdvisoryPillar {
  title: string;
  description: string;
}

export interface FirmValue {
  number: string;
  title: string;
  description: string;
}

export interface FirmContent {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  editorialImage?: {
    src: string;
    alt: string;
    caption: string;
  };
  purpose: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    headquartersLabel: string;
  };
  advisoryPillars: AdvisoryPillar[];
  values: FirmValue[];
  quote: {
    eyebrow: string;
    text: string;
    attribution: string;
  };
}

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

export type ProfileLinkIcon =
  | "whatsapp"
  | "mail"
  | "globe"
  | "calendar"
  | "landmark"
  | "file-text";

export interface ProfileLinkItem {
  label: string;
  sublabel: string;
  href: string;
  external?: boolean;
  primary?: boolean;
  icon: ProfileLinkIcon;
}

export interface LinkProfile {
  slug: string;
  name: string;
  role: string;
  specialty: string;
  image?: string;
  links: ProfileLinkItem[];
  email: string;
  phone: string;
  address: string;
}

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
  seoTitle?: string;
  seoDescription?: string;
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

export interface InsightSection {
  heading: string;
  paragraphs: string[];
}

export type InsightStatus = "draft" | "published";

export interface InsightArticle {
  id?: number;
  slug: string;
  category: string;
  practiceSlug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  author: string;
  status?: InsightStatus;
  sections: InsightSection[];
  keyTakeaways: string[];
  createdAt?: string;
  updatedAt?: string;
}
