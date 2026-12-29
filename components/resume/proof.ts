import { claimById } from "@/content/claims";
import { projects, roles, type Bullet } from "@/content/resume";
import { sourceById, type SourceId } from "@/content/sources";

/** The one public address that stands for a role or project on paper, where links within this site can't work. */
export const proofFor: Readonly<Record<string, SourceId>> = {
  nvidia: "rag-case",
  azendian: "azendian-case",
  sentinel: "sentinel-repo",
  internsearch: "intern-repo",
  openquake: "oq-pr",
  robot: "robot-repo",
};

const isPublic = (id: SourceId) => Boolean(sourceById[id].url);

/** The case study behind a role or project, read from its first claim that can be checked. */
export function caseStudyFor(bullets: readonly Bullet[]): string | undefined {
  for (const bullet of bullets) {
    const claim = bullet.claim ? claimById[bullet.claim] : undefined;
    if (claim?.work && claim.sources.some(isPublic)) return `/work/${claim.work}`;
  }
  return undefined;
}

/** Every claim the résumé makes, once each, in the order it is written. */
export function resumeClaims() {
  const ids = [...roles, ...projects].flatMap((entry) => entry.bullets.flatMap((b) => (b.claim ? [b.claim] : [])));
  const all = [...new Set(ids)].map((id) => claimById[id]).filter((claim) => claim !== undefined);
  return {
    open: all.filter((claim) => claim.sources.some(isPublic)),
    unlinked: all.filter((claim) => !claim.sources.some(isPublic)),
  };
}
