import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { cx } from "@/components/ui/cx";
import { Section } from "@/components/ui/section";
import { Tags } from "@/components/ui/tags";
import { Tile } from "@/components/work/tile";
import { sourceById, type Source } from "@/content/sources";
import { work, type Work } from "@/content/work";
import styles from "./selected-work.module.css";

/** Name, result, picture. The names share one left edge, so running an eye down it reads the whole list. */
export function SelectedWork() {
  return (
    <Section id="work" title="Selected work">
      <div className="grid gap-y-14 md:gap-y-20 lg:grid-cols-2 lg:gap-x-8">
        {work.map((w) => <Project key={w.slug} work={w} />)}
      </div>
    </Section>
  );
}

function Project({ work: w }: { work: Work }) {
  const wide = w.featured;
  const open: Source | undefined = w.open && sourceById[w.open.id];
  return (
    <article data-hue={w.slug} data-row className={cx(styles.project, "group press-soft grid gap-y-6", wide && "lg:col-span-2 lg:grid-cols-12 lg:items-center lg:gap-x-12")}>
      <div data-reveal="words" className={cx("max-lg:order-2", wide ? "lg:col-span-5" : "lg:order-2")}>
        <h3 className="type-heading">
          <Link href={`/work/${w.slug}`} className={styles.cover}>{w.title}</Link>
        </h3>
        <p className="type-subhead mt-2 max-w-[28ch] text-trace">{w.result}</p>
        <p className="mt-3 max-w-[52ch] text-ink-2">{w.summary}</p>
        <Tags of={w.stack.slice(0, 4)} className="mt-4" />
        <div className="mt-5 flex flex-wrap gap-3">
          {/* The name above is the link. This shows it as a button, which fills when any part of the row is pointed at. */}
          <span aria-hidden="true" className={cx(buttonClass("line"), styles.button)}>Case study</span>
          {open?.url ? (
            <a href={open.url} className={cx(buttonClass("quiet"), styles.above)}>
              {w.open?.label}<span className="sr-only">: {w.title}</span>
            </a>
          ) : null}
        </div>
      </div>
      <div data-reveal className={cx(wide && "lg:col-span-7")}>
        <Tile slug={w.slug} />
      </div>
    </article>
  );
}
