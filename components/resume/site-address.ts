import { siteUrl } from "@/content/profile";

/** The public address, or undefined while the site only runs on a developer's machine. */
export const publicSite: string | undefined = siteUrl.startsWith("https://") ? siteUrl.replace(/\/$/, "") : undefined;

/** A path on this site as a full address, for files that are read away from it. */
export function absolute(path: string): string | undefined {
  return publicSite ? `${publicSite}${path}` : undefined;
}
