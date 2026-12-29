import { shareImage, shareSize } from "@/components/seo/share-image";
import type { WorkSlug } from "@/content/claims";
import { work, workBySlug } from "@/content/work";

export const size = shareSize;
export const contentType = "image/png";
/** One wording for all six: Next.js reads a fixed `alt` here, and per-page text would stop the images being built ahead. */
export const alt = "The project's name and one claim about it, joined by a line to the source that backs it up.";

export const dynamicParams = false;
export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = workBySlug[slug as WorkSlug];
  return shareImage({ title: item.title, claimId: item.claims[0] });
}
