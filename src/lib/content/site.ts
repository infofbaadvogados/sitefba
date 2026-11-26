import ctaJson from "@/content/cta.json";
import navigationJson from "@/content/navigation.json";
import siteJson from "@/content/site.json";
import type {
  CtaContent,
  CtaPreset,
  CtaPresetKey,
  NavigationConfig,
  SiteConfig,
} from "@/types/content";

const siteConfigData = siteJson as SiteConfig;
const navigationConfigData = navigationJson as NavigationConfig;
const ctaContentData = ctaJson as CtaContent;

export function getSiteConfig(): SiteConfig {
  return siteConfigData;
}

export function getNavigationConfig(): NavigationConfig {
  return navigationConfigData;
}

export function getCtaPreset(key: CtaPresetKey = "default"): CtaPreset {
  return ctaContentData[key] ?? ctaContentData.default;
}
