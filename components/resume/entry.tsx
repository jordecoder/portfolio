import type { ReactNode } from "react";
import { ClaimDisclosure } from "@/components/evidence/claim-disclosure";
import { ReorderItem } from "@/components/motion/reorder";
import { cx } from "@/components/ui/cx";
import { Mono } from "@/components/ui/mono";
import { TextLink } from "@/components/ui/text-link";
import type { Bullet, Lens } from "@/content/resume";
import { sourceById, type SourceId } from "@/content/sources";
import { work } from "@/content/work";
import { orderLines } from "./lens";
import styles from "./entry.module.css";

/**
 * Shared by every row: dates in three columns, what I did in nine.
 * Whatever leads to evidence ends at the right edge, in line with the source counts.
 */
export const row = "grid gap-x-6 lg:grid-cols-12 lg:items-baseline";
export const railCell = "lg:col-span-3 lg:col-start-1 lg:row-start-1";
/** Facts are set narrow, so they stay quieter than the words beside them. */
export const fact = "type-small [font-stretch:88%] text-ink-2";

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
    <article data-part="entry" data-hue={link?.replace("/work/", "")} className={row}>
      <div data-part="head" className="lg:col-span-6 lg:col-start-4 lg:row-start-1">
        <h3 className="leading-snug font-semibold [font-stretch:104%]">
          {title}
          {org ? (
            <span data-part="org" className="font-normal max-sm:block">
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
      {school ? <p data-part="body" className="lg:col-span-9 lg:col-start-4 lg:row-start-2">{school}</p> : null}
      <p data-part="dates" className={cx(railCell, fact)}>{dates}</p>
      {facts ? (
        <p data-part="facts" className={cx(fact, "lg:col-span-9 lg:col-start-4", school ? "lg:row-start-3" : "lg:row-start-2")}>{facts}</p>
      ) : null}
      {link ? (
        <p data-print="hide" className="type-small font-medium lg:col-span-3 lg:col-start-10 lg:row-start-1 lg:text-right">
          <TextLink href={link} tone="evidence" className="inline-flex min-h-11 items-center lg:pointer-fine:min-h-0">
            Open the case study<span className="sr-only">: {study}</span>
          </TextLink>
        </p>
      ) : null}
      {children ? <div data-part="body" className="lg:col-span-9 lg:col-start-4 lg:row-start-3">{children}</div> : null}
    </article>
  );
}

export function Bullets({ owner, bullets, lens }: { owner: string; bullets: readonly Bullet[]; lens: Lens }) {
  return (
    <ul data-part="bullets" className={cx(styles.bullets, "leading-normal")}>
      {orderLines(owner, bullets, lens).map(({ id, bullet, strong }) => (
        <ReorderItem key={id} id={id} className={cx(!strong && "text-ink-2")}>
          {bullet.claim ? (
            <ClaimDisclosure claimId={bullet.claim} label={bullet.text} showWork={false} />
          ) : (
            <div className="@container">
              <p className={styles.plain}>{bullet.text}</p>
            </div>
          )}
        </ReorderItem>
      ))}
    </ul>
  );
}
