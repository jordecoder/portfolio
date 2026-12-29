import { shareAlt, shareImage, shareSize } from "@/components/seo/share-image";
import { heroClaimIds } from "@/content/claims";
import { profile } from "@/content/profile";

export const size = shareSize;
export const contentType = "image/png";
export const alt = shareAlt(`${profile.name}. ${profile.headline}`, heroClaimIds[0]);

export default function Image() {
  return shareImage({ title: profile.headline, claimId: heroClaimIds[0] });
}
