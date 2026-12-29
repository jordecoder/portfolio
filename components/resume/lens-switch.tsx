import Link from "next/link";
import { cx } from "@/components/ui/cx";
import { lenses, type Lens } from "@/content/resume";
import { lensHref } from "./lens";

/** Plain links, so every lens has its own address and works without JavaScript. */
export function LensSwitch({ lens }: { lens: Lens }) {
  return (
    <nav aria-labelledby="lens-label" className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <p id="lens-label" className="type-small font-medium">Show first</p>
      <ul className="flex max-w-full rounded-full bg-tint p-1">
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
                  "press type-small inline-flex min-h-11 items-center rounded-full px-3 text-center font-medium max-sm:[font-stretch:84%] sm:px-4",
                  current ? "bg-page text-ink" : "text-trace fine-hover:text-ink",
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
