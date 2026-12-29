import type { ReactNode } from "react";
import styles from "./data-table.module.css";

/** The same data as the picture above it, as text. Opens without a script and scrolls inside its own box. */
export function DataTable({ summary, children }: { summary: string; children: ReactNode }) {
  return (
    <details className="mt-6">
      <summary className={`type-small ${styles.summary}`}>{summary}</summary>
      <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-label={summary}>
        {children}
      </div>
    </details>
  );
}

/** Goes with every picture made from data. The words come from the claim. */
export function NotShown({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={`type-small max-w-[76ch] text-evidence-ink-2 ${className ?? ""}`}>
      <span className="block font-semibold text-ink">What this does not show</span>
      {children}
    </p>
  );
}
