import type { ReactNode } from "react";
import { ReorderItem } from "@/components/motion/reorder";
import { cx } from "@/components/ui/cx";
import { Mono } from "@/components/ui/mono";
import { TextLink } from "@/components/ui/text-link";
import type { Bullet, Lens } from "@/content/resume";
import { sourceById, type SourceId } from "@/content/sources";
import { work } from "@/content/work";
import { orderLines } from "./lens";

/** Shared by every row: words in nine columns from the left edge, dates in three on the right. */
export const row = "grid gap-x-6 lg:grid-cols-12 lg:items-baseline";
export const railCell = "lg:col-span-3 lg:col-start-1 lg:row-start-1";
/** Facts are set narrow, so they stay quieter than the words beside them. */
export const fact = "type-small text-ink-2";

/** The title comes first in the HTML, so the page reads and copies in the right order. */
export function Entry({
  title,
  org,
  school,
  dates,
  facts,
  link,
  proof,
  children,
}: {
  title: string;
  org?: string;
  school?: string;
  dates: string;
  facts?: string;
  link?: string;
  proof?: SourceId;
  children?: ReactNode;
}) {
  const source = proof ? sourceById[proof] : undefined;
  const study = work.find(({ slug }) => link === `/work/${slug}`)?.title ?? title;
  return (
    <article data-part="entry" data-hue={link?.replace("/work/", "")} className={cx(row, "lg:grid-rows-[auto_auto_1fr]")}>
      <div data-part="head" className="lg:col-span-9">
        <h3 className="type-subhead">
          {title}
          {org ? (
            <span data-part="org" className="font-normal text-trace max-sm:block">
              <span className="max-sm:hidden">, </span>
              {org}
            </span>
          ) : null}
        </h3>
        {source?.url ? (
          <a data-print="only" data-part="proof" href={source.url}>
            {source.kind === "document" ? source.title : <Mono>{source.ref}</Mono>}
          </a>
        ) : null}
      </div>
      {/* On paper the dates and the words take their own places in the grid, so this box steps aside. */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 lg:col-span-3 lg:col-start-10 lg:row-span-3 lg:row-start-1 lg:block lg:text-right print:contents">
        <p data-part="dates" className={fact}>{dates}</p>
        {link ? (
          <p data-print="hide" className="type-small font-medium">
            <TextLink href={link} tone="project" className="inline-flex min-h-11 items-center lg:pointer-fine:min-h-6">
              Case study<span className="sr-only">: {study}</span>
            </TextLink>
          </p>
        ) : null}
      </div>
      {school ? <p data-part="body" className="lg:col-span-9 lg:col-start-1">{school}</p> : null}
      {facts ? <p data-part="facts" className={cx(fact, "lg:col-span-9 lg:col-start-1")}>{facts}</p> : null}
      {children ? <div data-part="body" className="lg:col-span-9 lg:col-start-1">{children}</div> : null}
    </article>
  );
}

export function Bullets({ owner, bullets, lens }: { owner: string; bullets: readonly Bullet[]; lens: Lens }) {
  return (
    <ul data-part="bullets" className="mt-2 grid list-disc gap-y-1.5 pl-5 marker:text-tone-3">
      {orderLines(owner, bullets, lens).map(({ id, bullet }) => (
        <ReorderItem key={id} id={id} className="max-w-[72ch] pl-1">{bullet.text}</ReorderItem>
      ))}
    </ul>
  );
}
