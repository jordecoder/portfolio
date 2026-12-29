import type { ReactNode } from "react";
import { cx } from "./cx";

/** Sand means evidence. This is the only filled surface on the site, so never nest one in another. */
export function Panel({
  as: Tag = "div",
  className,
  children,
}: {
  as?: "div" | "aside" | "figure" | "section";
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={cx("rounded-[4px] bg-evidence p-5 text-ink md:p-6", className)}>{children}</Tag>;
}
