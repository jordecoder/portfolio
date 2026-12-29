import Link from "next/link";
import { cx } from "@/components/ui/cx";
import { lenses, type Lens } from "@/content/resume";
import { lensHref } from "./lens";

/** Plain links, so every lens has its own address and works without JavaScript. */
export function LensSwitch({ lens }: { lens: Lens }) {
  return (
    <nav aria-labelledby="lens-label" className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <p id="lens-label" className="type-small font-medium">Reader lens</p>
      <ul className="flex max-w-full rounded-[6px] border border-control">
        {lenses.map((entry) => {
          const current = entry.id === lens;
          return (
            <li key={entry.id} className="flex">
              <Link
                href={lensHref(entry.id)}
                scroll={false}
                replace
                prefetch
                aria-current={current ? "true" : undefined}
                className={cx(
                  "press type-small inline-flex min-h-11 items-center rounded-[5px] px-2 text-center font-medium max-sm:[font-stretch:84%] sm:px-4",
                  current ? "bg-ink text-page" : "text-ink underline-offset-4 hover:underline",
                )}
              >
                {entry.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
