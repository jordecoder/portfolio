import type { CSSProperties } from "react";
import { claimById } from "@/content/claims";
import { SourceLink } from "@/components/evidence/source-link";
import { cx } from "@/components/ui/cx";
import { Panel } from "@/components/ui/panel";
import { formatDate } from "@/lib/format";
import { allWeeks, bySource, companies, firstDay, firstWeek, lastDay, laterWeeks, peakIndex, thousands, total } from "./weekly-data";
import { DataTable, NotShown } from "./data-table";
import { WeeklyPlot } from "./weekly-plot";
import styles from "./weekly-listings.module.css";

const limit = claimById["internsearch-volume"].limit;

export function WeeklyListings({ size = "full" }: { size?: "compact" | "full" }) {
  return (
    <Panel as="figure">
      <p className="type-subhead">
        {thousands(total)} different listings from {companies} companies
      </p>
      <p className="type-small mt-1 text-evidence-ink-2">
        Each square is one listing, placed in the week it first appeared.{" "}
        <span data-needs-js>Point at a week, or tap it, to read it.</span>
      </p>
      <div className={cx(styles.chart, "mt-8")} style={{ "--max": laterWeeks[peakIndex].count } as CSSProperties}>
        <div className={styles.firstWeek}>
          <p className={styles.reading}>
            <span className="type-title block">{thousands(firstWeek.count)}</span>
            <span className="type-small block text-evidence-ink-2">
              on the first day, {formatDate(firstDay)}, when the pipeline loaded what was already open
            </span>
          </p>
          <span className={styles.stack} style={{ "--n": firstWeek.count } as CSSProperties} />
          <p aria-hidden="true" className={cx("type-fine", styles.firstLabel)}>{formatDate(firstDay, "short").slice(0, -5)}</p>
        </div>
        <WeeklyPlot weeks={laterWeeks} />
      </div>
      {size === "full" && <Sources />}
      {size === "full" && <WeekTable />}
      <figcaption className="mt-6 grid gap-x-6 gap-y-4 lg:grid-cols-2">
        <p className="type-small max-w-[60ch] text-evidence-ink-2">
          <span className="block font-semibold text-ink">How to read it</span>
          Every square is the same size, so the first week is a wide block and not a tall column. The first and last weeks
          are partial: the record runs from {formatDate(firstDay)} to {formatDate(lastDay)}.
        </p>
        <NotShown>{limit}</NotShown>
        {size === "full" && <SourceLink id="intern-history" showDetail />}
      </figcaption>
    </Panel>
  );
}

function Sources() {
  const most = bySource[0].count;
  return (
    <div className="mt-12">
      <h3 className="type-subhead">Listings by source</h3>
      <dl className="mt-4 grid max-w-[44rem] gap-y-2">
        {bySource.map((s) => (
          <div key={s.name} className="type-small grid grid-cols-[8.5rem_1fr] items-center">
            <dt>{s.name}</dt>
            <dd className="flex items-center gap-2">
              <span aria-hidden="true" className="h-2 rounded-r-[2px] bg-evidence-ink-2" style={{ width: `calc((100% - 3.5rem) * ${s.count / most})` }} />
              {thousands(s.count)}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function WeekTable() {
  return (
    <DataTable summary="Read every week as a table">
      <table className="type-small w-full max-w-md text-left tabular-nums">
        <thead>
          <tr className="border-b border-ink">
            <th scope="col" className="py-1.5 font-semibold">Week starting</th>
            <th scope="col" className="py-1.5 text-right font-semibold">New listings</th>
          </tr>
        </thead>
        <tbody>
          {allWeeks.map((w) => (
            <tr key={w.start} className="border-b border-evidence-ink-2/30">
              <th scope="row" className="py-1.5 font-normal">{formatDate(w.start)}</th>
              <td className="py-1.5 text-right">{thousands(w.count)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </DataTable>
  );
}
