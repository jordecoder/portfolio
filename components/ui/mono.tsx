import type { ReactNode } from "react";
import { cx } from "./cx";

/** Only for text a machine wrote: hashes, pull request numbers, file paths, reason codes. */
export function Mono({ className, children }: { className?: string; children: ReactNode }) {
  return <code className={cx("font-mono text-[0.9em] [overflow-wrap:anywhere]", className)}>{children}</code>;
}
