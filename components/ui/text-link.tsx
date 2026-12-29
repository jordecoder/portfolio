import type { ReactNode } from "react";
import Link from "next/link";
import { cx } from "./cx";
import { isPage } from "./href";

/** plain = ink, for navigation, email and the PDF. evidence = the project's colour, for sources and case studies. */
export function TextLink({
  href,
  tone = "plain",
  download,
  className,
  children,
}: {
  href: string;
  tone?: "plain" | "evidence";
  download?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const classes = cx("text-link", tone === "evidence" ? "text-trace" : "text-ink", className);
  return isPage(href) ? (
    <Link href={href} className={classes}>
      {children}
    </Link>
  ) : (
    <a href={href} download={download} className={classes}>
      {children}
    </a>
  );
}
