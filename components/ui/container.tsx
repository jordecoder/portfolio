import type { ReactNode } from "react";
import { cx } from "./cx";

/** The site's one measure: 1200px of content once the screen allows it. Never nest it. */
export function Container({
  as: Tag = "div",
  className,
  children,
}: {
  as?: "div" | "header" | "footer";
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={cx("mx-auto w-full max-w-[79rem] px-5 md:px-8", className)}>{children}</Tag>;
}
