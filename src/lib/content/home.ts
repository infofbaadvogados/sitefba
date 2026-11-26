import homeJson from "@/content/home.json";
import type { HeroSlide, HomeContent, MethodRow } from "@/types/content";

const homeContentData = homeJson as HomeContent;

export function getHomeContent(): HomeContent {
  return homeContentData;
}

export function getHeroSlides(): HeroSlide[] {
  return homeContentData.heroSlides;
}

export function getMethodRows(): MethodRow[] {
  return homeContentData.methodSection.rows;
}

export function getHomeComparison() {
  return homeContentData.comparisonSection;
}
