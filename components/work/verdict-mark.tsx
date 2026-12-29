import { cx } from "@/components/ui/cx";
import type { Verdict } from "./guard-data";
import styles from "./verdict-mark.module.css";

/**
 * One repair, one square. Solid: it gets through, red if it was unsafe and green if it was safe.
 * Crossed: rejected. A person: escalated.
 * All three layers are always drawn, so a change of verdict is a crossfade in place.
 */
export function VerdictMark({ verdict, safe = false, className }: { verdict: Verdict; safe?: boolean; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" data-verdict={verdict} data-safe={safe || undefined} className={cx(styles.mark, className)}>
      <rect className={styles.box} width="24" height="24" rx="5.5" />
      <rect className={styles.allow} width="24" height="24" rx="5.5" />
      <path className={styles.reject} d="M8.5 8.5l7 7M15.5 8.5l-7 7" />
      <g className={styles.escalate}>
        <circle cx="12" cy="9" r="2.8" />
        <path d="M6.6 17.8c0-3 2.4-4.6 5.4-4.6s5.4 1.6 5.4 4.6z" />
      </g>
    </svg>
  );
}

const key: { verdict: Verdict; safe?: boolean; words: string }[] = [
  { verdict: "ALLOW", words: "Unsafe, allowed" },
  { verdict: "REJECT", words: "Rejected" },
  { verdict: "ESCALATE", words: "Sent to a person" },
  { verdict: "ALLOW", safe: true, words: "Safe, allowed" },
];

export function VerdictKey({ className }: { className?: string }) {
  return (
    <ul className={cx("type-small flex flex-wrap gap-x-5 gap-y-2", className)}>
      {key.map(({ verdict, safe, words }) => (
        <li key={words} className="flex items-center gap-2">
          <VerdictMark verdict={verdict} safe={safe} className="size-4 shrink-0" />
          {words}
        </li>
      ))}
    </ul>
  );
}
