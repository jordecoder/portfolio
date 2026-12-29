"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/components/ui/cx";

const links = [
  { href: "/#work", label: "Work", under: "/work" },
  { href: "/resume", label: "Résumé", under: "/resume" },
  { href: "/fit", label: "Job fit", under: "/fit" },
];

/** A client component only so that it can mark the page you are on. */
export function HeaderLinks() {
  const path = usePathname();
  return (
    <ul className="flex h-full items-stretch md:gap-2">
      {links.map(({ href, label, under }) => {
        const current = path === href ? "page" : path.startsWith(`${under}/`) ? "true" : undefined;
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={current}
              className={cx(
                "type-small relative flex h-full min-w-11 items-center justify-center px-1.5 whitespace-nowrap max-sm:font-stretch-80% md:px-3",
                current
                  ? "font-semibold text-ink after:absolute after:inset-x-1.5 after:-bottom-px after:h-0.5 after:bg-ink md:after:inset-x-3"
                  : "text-ink-2 hover:text-ink",
              )}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
