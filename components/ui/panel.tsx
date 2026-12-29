import type { ReactNode } from "react";
import { cx } from "./cx";

/** A tinted panel holds something to look at or use. It takes the colour of the project around it. Never nest one in another. */
export function Panel({
  as: Tag = "div",
  className,
  children,
}: {
  as?: "div" | "aside" | "figure" | "section";
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={cx("rounded-[18px] bg-tint p-5 [--chip:var(--tint-2)] text-ink md:p-8", className)}>{children}</Tag>;
}
