import { claimById } from "@/content/claims";
import { SourceChips } from "./source-link";

/** One result: the short line to scan, the full sentence, and the work itself to open. */
export function ClaimItem({ id }: { id: string }) {
  const claim = claimById[id];
  return (
    <div>
      <h3 className="type-subhead">{claim.short}</h3>
      <p className="mt-2 max-w-[56ch] text-ink-2">{claim.text}</p>
      <SourceChips ids={claim.sources} about={claim.short} className="mt-4" />
    </div>
  );
}
