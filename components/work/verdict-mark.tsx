import type { Verdict } from "./guard-data";
import { cx } from "@/components/ui/cx";
import styles from "./verdict-mark.module.css";

/**
 * One case, one square. Solid: it gets through. Crossed: rejected. A person: escalated.
 * All three layers are always drawn, so a change of verdict is a crossfade in place.
 */
export function VerdictMark({ verdict, className }: { verdict: Verdict; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" data-verdict={verdict} className={cx(styles.mark, className)}>
      <rect className={styles.box} x="1" y="1" width="22" height="22" rx="1.5" />
      <rect className={styles.allow} x="0" y="0" width="24" height="24" rx="2" />
      <path className={styles.reject} d="M7.5 7.5l9 9M16.5 7.5l-9 9" />
      <g className={styles.escalate}>
        <circle cx="12" cy="8.6" r="3.1" />
        <path d="M5.8 18.6c0-3.5 2.7-5.4 6.2-5.4s6.2 1.9 6.2 5.4z" />
      </g>
    </svg>
  );
}

const key: [Verdict, string][] = [
  ["ALLOW", "Allow: it gets through"],
  ["REJECT", "Reject: refused outright"],
  ["ESCALATE", "Escalate: a person decides"],
];

export function VerdictKey({ className }: { className?: string }) {
  return (
    <ul className={cx("type-small flex flex-wrap gap-x-6 gap-y-2", className)}>
      {key.map(([verdict, words]) => (
        <li key={verdict} className="flex items-center gap-2">
          <VerdictMark verdict={verdict} className="size-4 shrink-0" />
          {words}
        </li>
      ))}
    </ul>
  );
}
