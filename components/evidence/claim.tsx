import { claimById } from "@/content/claims";
import { SourceChips } from "./source-link";

/** One result: the short line to scan, the full sentence, and the work itself to open. */
export function ClaimItem({ id, as: Tag = "h3", newTab }: { id: string; as?: "h3" | "h4"; newTab?: boolean }) {
  const claim = claimById[id];
  return (
    <div>
      <Tag className="type-subhead">{claim.short}</Tag>
      <p className="mt-2 max-w-[56ch] text-ink-2">{claim.text}</p>
      <SourceChips ids={claim.sources} about={claim.short} newTab={newTab} className="mt-4" />
    </div>
  );
}
