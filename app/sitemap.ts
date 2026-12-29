import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/profile";
import { work } from "@/content/work";

/** No lastModified: nothing in content/ records when a page last changed, and a build date would be a guess. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/resume", "/fit", ...work.map((w) => `/work/${w.slug}`)];
  return paths.map((path) => ({ url: new URL(path, siteUrl).toString() }));
}
