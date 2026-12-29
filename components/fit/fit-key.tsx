import { cx } from "@/components/ui/cx";
import type { FitStatus } from "@/lib/search";

export const fitStatuses: readonly { id: FitStatus; label: string; meaning: string }[] = [
  { id: "evidence", label: "Evidence", meaning: "A claim covers it, and you can open the commit, pull request or document behind that claim." },
  { id: "unlinked", label: "No public link", meaning: "It is on my résumé or in a case study, but there is nothing public to open that shows it." },
  { id: "none", label: "No match found", meaning: "The search found nothing for it, or for most of it. Either I haven't done it or I haven't shown it." },
];

/**
 * The line from a requirement to its evidence. It arrives, it stops short, or it
 * never leaves. The shape says it, so the colour doesn't have to.
 */
export function FitMark({ status, className }: { status: FitStatus; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 56 12" className={cx("h-3 w-14 shrink-0", { evidence: "text-trace", unlinked: "text-absent", none: "text-ink-2" }[status], className)} fill="none" stroke="currentColor" strokeWidth="1.5">
      {status === "evidence" ? (
        <>
          <path d="M6 6h44" />
          <circle cx="5" cy="6" r="3.5" fill="currentColor" />
          <circle cx="51" cy="6" r="3.5" fill="currentColor" />
        </>
      ) : status === "unlinked" ? (
        <>
          <path d="M6 6h24" strokeDasharray="4 3" />
          <circle cx="5" cy="6" r="3.5" fill="currentColor" />
          <circle cx="51" cy="6" r="3.5" />
        </>
      ) : (
        <circle cx="5" cy="6" r="3.5" />
      )}
    </svg>
  );
}

/** Explains the three results. Once a job description has been read, it carries the counts and leads to each group. */
export function FitKey({ counts, inPart = 0 }: { counts?: Record<FitStatus, number>; inPart?: number }) {
  return (
    <ul className="grid gap-y-6 md:grid-cols-3 md:gap-x-6">
      {fitStatuses.map(({ id, label, meaning }) => (
        <li key={id} className="border-t border-rule pt-4">
          <FitMark status={id} />
          <p className="type-subhead mt-3">
            {counts && counts[id] > 0 ? (
              <a href={`#fit-${id}`} className="text-link">
                {label}: {counts[id]}
              </a>
            ) : counts ? (
              `${label}: 0`
            ) : (
              label
            )}
          </p>
          {id === "evidence" && inPart > 0 ? (
            <p className="type-small mt-1.5 font-medium">{inPart === counts?.evidence ? "All of them in part only" : `${inPart} of them in part only`}</p>
          ) : null}
          <p className="type-small mt-1.5 max-w-[44ch] text-ink-2">{meaning}</p>
        </li>
      ))}
    </ul>
  );
}
