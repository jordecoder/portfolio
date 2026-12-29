import { shareImage, shareSize } from "@/components/seo/share-image";
import type { WorkSlug } from "@/content/claims";
import { work, workBySlug } from "@/content/work";

export const size = shareSize;
export const contentType = "image/png";
/** One wording for every project: Next.js reads a fixed `alt` here, and per-page text would stop the images being built ahead. */
export const alt = "The project's name and what came of it.";

export const dynamicParams = false;
export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = workBySlug[slug as WorkSlug];
  return shareImage({ title: item.title, line: item.result, slug: item.slug });
}
