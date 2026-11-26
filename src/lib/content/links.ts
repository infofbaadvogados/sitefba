import linksJson from "@/content/links.json";
import { getSiteConfig } from "@/lib/content/site";
import type { LinkProfile } from "@/types/content";

type RawLinkProfile = Omit<LinkProfile, "address"> & { address?: string };

const site = getSiteConfig();

const linkProfilesData: LinkProfile[] = (linksJson as RawLinkProfile[]).map(
  (profile) => ({
    ...profile,
    address: profile.address ?? site.address.full,
  }),
);

const profileBySlugMap = new Map(
  linkProfilesData.map((profile) => [profile.slug, profile]),
);

export function getAllLinkProfiles(): LinkProfile[] {
  return linkProfilesData;
}

export function getLinkProfileBySlug(slug: string): LinkProfile | undefined {
  return profileBySlugMap.get(slug);
}
