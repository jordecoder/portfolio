"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";
import { cx } from "@/components/ui/cx";
import { formatDate } from "@/lib/format";
import { lastDay, peakIndex, type Week } from "./weekly-data";
import styles from "./weekly-listings.module.css";

/**
 * One square per listing, one column per week. A native range input lies over the columns,
 * so a mouse, a thumb and the arrow keys all read a week the same way.
 */
export function WeeklyPlot({ weeks }: { weeks: readonly Week[] }) {
  const [at, setAt] = useState(peakIndex);
  const week = weeks[at];
  const last = weeks.length - 1;

  function follow(e: PointerEvent<HTMLInputElement>) {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const i = Math.floor(((e.clientX - box.left) / box.width) * weeks.length);
    setAt(Math.max(0, Math.min(last, i)));
  }

  return (
    <div className={styles.weekly}>
      <p className={styles.reading}>
        <span className="type-title block">{week.count}</span>
        <span className="type-small block text-evidence-ink-2">
          new listings in the week of {formatDate(week.start)}
          {at === last && `, counted up to ${formatDate(lastDay)}`}
        </span>
      </p>
      <div className={styles.plot}>
        {[100, 200].map((v) => (
          <span key={v} className={cx("type-fine", styles.line)} style={{ "--at": v } as CSSProperties}>
            {v}
          </span>
        ))}
        {weeks.map((w, i) => (
          <span key={w.start} className={styles.week} data-on={i === at || undefined}>
            <span className={styles.stack} style={{ "--n": w.count } as CSSProperties} />
          </span>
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
    </div>
  );
}
