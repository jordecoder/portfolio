import { shareImage, shareSize } from "@/components/seo/share-image";
import { profile } from "@/content/profile";

export const size = shareSize;
export const contentType = "image/png";
export const alt = `${profile.name}. ${profile.headline}`;

export default function Image() {
  return shareImage({ title: profile.headline, line: profile.tagline });
}
