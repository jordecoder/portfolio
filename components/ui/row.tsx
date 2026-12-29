import type { ReactNode } from "react";
import Link from "next/link";
import { cx } from "./cx";
import { isPage } from "./href";

const look = "press-soft -mx-4 block rounded-[14px] px-4 py-4 md:-mx-5 md:px-5 md:py-5";

/** One entry in a list. Where there is something to open, the whole row opens it and tints when pointed at. */
export function Row({ href, className, children }: { href?: string; className?: string; children: ReactNode }) {
  const classes = cx(look, href ? "fine-hover:bg-tint" : "active:scale-100", className);
  if (!href) return <div className={classes}>{children}</div>;
  return isPage(href) ? <Link href={href} className={classes}>{children}</Link> : <a href={href} className={classes}>{children}</a>;
}
