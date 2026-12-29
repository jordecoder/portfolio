"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";
import { cx } from "@/components/ui/cx";
import { Panel } from "@/components/ui/panel";
import { formatDate } from "@/lib/format";
import { bySource, firstWeek, laterWeeks as weeks, peakIndex, thousands } from "./weekly-data";
import styles from "./weekly.module.css";

const last = weeks.length - 1;
const most = weeks[peakIndex].count;

/**
 * One bar per week. A native range input lies over the bars, so a mouse, a thumb
 * and the arrow keys all read a week the same way.
 */
export function WeeklyListings() {
  const [at, setAt] = useState(peakIndex);
  const week = weeks[at];

  function follow(e: PointerEvent<HTMLInputElement>) {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    setAt(Math.max(0, Math.min(last, Math.floor(((e.clientX - box.left) / box.width) * weeks.length))));
  }

  return (
    <Panel as="figure">
      <div className="grid gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div>
          <p className="flex items-baseline gap-3">
            <span className="type-title min-w-[3ch] text-trace tabular-nums">{week.count}</span>
            <span>new listings in the week of {formatDate(week.start)}</span>
          </p>
          <div className={styles.plot}>
            {weeks.map((w, i) => (
              <span key={w.start} className={styles.bar} data-on={i === at || undefined} style={{ "--h": w.count / most } as CSSProperties} />
            ))}
            <input
              data-needs-js
              type="range"
              min={0}
              max={last}
              value={at}
              onChange={(e) => setAt(Number(e.target.value))}
              onPointerMove={follow}
              aria-label="Week"
              aria-valuetext={`Week of ${formatDate(week.start)}: ${week.count} new listings`}
              className={styles.range}
            />
          </div>
          <div aria-hidden="true" className={cx("type-fine", styles.months)}>
            {weeks.map((w, i) => {
              const starts = i > 0 && w.start.slice(5, 7) !== weeks[i - 1].start.slice(5, 7);
              return <span key={w.start}>{starts && formatDate(w.start.slice(0, 7), "short").slice(0, 3)}</span>;
            })}
          </div>
          <p className="type-small mt-4 text-ink-2">The first import on 28 June added another {thousands(firstWeek.count)}.</p>
        </div>
        <div>
          <h3 className="type-subhead">Where they come from</h3>
          <dl className="mt-5 grid gap-y-3">
            {bySource.map((s) => (
              <div key={s.name} className="type-small">
                <div className="flex justify-between gap-4">
                  <dt>{s.name}</dt>
                  <dd className="tabular-nums">{thousands(s.count)}</dd>
                </div>
                <span aria-hidden="true" className="mt-1 block h-1.5 rounded-full bg-tone-2" style={{ width: `${(s.count / bySource[0].count) * 100}%` }} />
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Panel>
  );
}
