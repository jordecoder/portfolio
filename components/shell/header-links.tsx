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
    <ul className="flex h-full items-center md:gap-1">
      {links.map(({ href, label, under }) => {
        const current = path === href ? "page" : path.startsWith(`${under}/`) ? "true" : undefined;
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={current}
              className={cx(
                "press type-small flex h-11 min-w-11 items-center justify-center rounded-full px-2 whitespace-nowrap max-sm:font-stretch-80% md:px-4",
                current
                  ? "bg-tint font-medium text-ink"
                  : "text-ink-2 fine-hover:bg-tint fine-hover:text-ink",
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
