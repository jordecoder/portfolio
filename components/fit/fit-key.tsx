import { Check, FileText, Minus, type LucideIcon } from "lucide-react";
import { cx } from "@/components/ui/cx";
import type { FitStatus } from "@/lib/search";

export const fitStatuses: readonly { id: FitStatus; label: string; meaning: string; icon: LucideIcon }[] = [
  { id: "evidence", label: "Covered", meaning: "With public work you can open", icon: Check },
  { id: "unlinked", label: "On my résumé", meaning: "Without a public link", icon: FileText },
  { id: "none", label: "Not found", meaning: "Nothing here matches it", icon: Minus },
];

/** The shape says the result, so the colour doesn't have to. */
export function FitMark({ status, partly = false, className }: { status: FitStatus; partly?: boolean; className?: string }) {
  const Icon = fitStatuses.find((s) => s.id === status)!.icon;
  return (
    <span aria-hidden="true" className={cx("inline-grid size-7 shrink-0 place-items-center rounded-full", { evidence: partly ? "bg-tone-1 text-trace" : "bg-trace text-on-trace", unlinked: "bg-tone-1 text-trace", none: "bg-rule text-ink-2" }[status], className)}>
      <Icon size={15} strokeWidth={2.25} />
    </span>
  );
}

/** The three results at a glance. Each count leads to its list. */
export function FitSummary({ counts, partly }: { counts: Record<FitStatus, number>; partly: number }) {
  return (
    <ul className="grid gap-3 md:grid-cols-3">
      {fitStatuses.map(({ id, label, meaning }) => {
        const body = (
          <>
            <span className="flex items-center gap-3">
              <FitMark status={id} />
              <span className="type-heading">{counts[id]}</span>
              <span className="type-subhead">{label}</span>
            </span>
            <span className="type-small mt-2 block text-ink-2">{id === "evidence" && partly > 0 ? `${partly} of them only partly` : meaning}</span>
          </>
        );
        return (
          <li key={id}>
            {counts[id] > 0 ? (
              <a href={`#fit-${id}`} className="press-soft block h-full rounded-[14px] bg-tint p-5 fine-hover:bg-tint-2">{body}</a>
            ) : (
              <div className="h-full rounded-[14px] bg-tint p-5">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
