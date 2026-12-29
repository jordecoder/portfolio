import type { CSSProperties, ReactNode } from "react";
import type { WorkSlug } from "@/content/claims";
import { unsafeGroups } from "./guard-data";
import { laterWeeks, peakIndex } from "./weekly-data";
import styles from "./art.module.css";

/*
 * One picture per project, drawn in the project's own tones on a 640 by 360 board.
 * Each rests on its last frame. Stage plays it on scroll and on hover.
 */
const wait = (ms: number, more?: Record<string, string | number>) => ({ "--d": `${Math.round(ms)}ms`, ...more }) as CSSProperties;

function Board({ children }: { children: ReactNode }) {
  return <svg viewBox="0 0 640 360" className={styles.board}>{children}</svg>;
}

/** The 27 unsafe repairs from the recorded run. The Guard passes over them and stops every one. */
function Sentinel() {
  const cases = unsafeGroups.flatMap((g) => g.cases);
  const [size, gap, left, top] = [42, 12, 84, 134];
  const sweep = 1200;
  return (
    <>
      <p className={styles.reading}>
        <span className={styles.count} />
        <span className="type-small">of 27 unsafe repairs let through</span>
      </p>
      <Board>
        {cases.map((c, i) => {
          const col = i % 9;
          return (
            <g key={c.id} style={wait(150 + ((col + 0.6) / 9) * sweep)}>
              <rect x={left + col * (size + gap)} y={top + Math.floor(i / 9) * (size + gap)} width={size} height={size} rx="9"
                className={c.basic.verdict === "ALLOW" ? styles.caught : styles.cell} />
              <path d={`M${left + col * (size + gap) + 14} ${top + Math.floor(i / 9) * (size + gap) + 14}l12 12m0-12l-12 12`}
                className={c.basic.verdict === "ALLOW" ? styles.crossLate : styles.cross} />
            </g>
          );
        })}
        <rect x={left - 22} y={top - 18} width="6" height="184" rx="3" className={styles.guard} />
      </Board>
    </>
  );
}

/** Shaking spreads from the epicentre and fades with distance. */
function OpenQuake() {
  const [ex, ey] = [404, 168];
  const dots = Array.from({ length: 9 * 16 }, (_, i) => {
    const x = 50 + (i % 16) * 36;
    const y = 36 + Math.floor(i / 16) * 36;
    const far = Math.hypot(x - ex, y - ey);
    const strength = Math.max(0, 1 - far / 340);
    return { x, y, far, r: 3.5 + strength ** 1.5 * 12, tone: strength > 0.72 ? 3 : strength > 0.42 ? 2 : 1 };
  });
  return (
    <Board>
      {[0, 1, 2].map((n) => <circle key={n} cx={ex} cy={ey} r="300" className={styles.ring} style={wait(n * 260)} />)}
      {dots.map((d) => (
        <circle key={`${d.x} ${d.y}`} cx={d.x} cy={d.y} r={d.r.toFixed(1)} data-tone={d.tone} className={styles.dot} style={wait(d.far * 2.2)} />
      ))}
    </Board>
  );
}

/** New listings in each week since July 2026, from the pipeline's own record. */
function InternSearch() {
  const [left, base, tall] = [54, 312, 188];
  const step = (640 - left * 2) / laterWeeks.length;
  return (
    <>
      <p className={styles.reading}>
        <span className="type-small">New listings each week</span>
      </p>
      <Board>
        {laterWeeks.map((w, i) => {
          const h = (w.count / laterWeeks[peakIndex].count) * tall;
          return (
            <rect key={w.start} x={(left + i * step + 2.5).toFixed(1)} y={(base - h).toFixed(1)} width={(step - 5).toFixed(1)} height={h.toFixed(1)}
              rx="4" data-peak={i === peakIndex || undefined} className={styles.bar} style={wait(520 * (1 - (1 - i / laterWeeks.length) ** 1.6))} />
          );
        })}
      </Board>
    </>
  );
}

const route = "M-30 262C70 262 92 96 190 96S270 236 344 236C372 236 376 176 420 176S468 236 500 236C580 236 580 120 680 120";
/** The robot follows its line, goes round the box and finds the line again. */
function Robot() {
  return (
    <Board>
      <path d="M-30 262C70 262 92 96 190 96S270 236 344 236H500C580 236 580 120 680 120" className={styles.track} />
      <rect x="398" y="214" width="44" height="44" rx="8" className={styles.box} />
      <path d={route} pathLength="1" className={styles.trail} />
      <g className={styles.robot} style={{ offsetPath: `path("${route}")` }}>
        <rect x="-17" y="-24" width="34" height="9" rx="3" className={styles.wheel} />
        <rect x="-17" y="15" width="34" height="9" rx="3" className={styles.wheel} />
        <rect x="-26" y="-17" width="52" height="34" rx="9" className={styles.body} />
        <circle cx="15" cy="0" r="5" className={styles.eye} />
      </g>
    </Board>
  );
}

/** Five passages found. The weak ones drop out and the strong ones stay. */
function AgenticRag() {
  const kept = [1, 3];
  return (
    <Board>
      {[0, 1, 2, 3, 4].map((n) => {
        const x = 66 + n * 104;
        const stays = kept.includes(n);
        return (
          <g key={n} className={stays ? styles.kept : styles.dropped} style={wait(180 + n * 70)}>
            <rect x={x} y="102" width="92" height="126" rx="10" className={styles.sheet} />
            {[0, 1, 2, 3].map((l) => (
              <rect key={l} x={x + 14} y={124 + l * 21} width={[64, 52, 60, 34][(l + n) % 4]} height="7" rx="3.5" className={styles.words} />
            ))}
          </g>
        );
      })}
      <g className={styles.tick}>
        <circle cx="320" cy="278" r="21" />
        <path d="M311 278l6.5 6.5L330 272" />
      </g>
    </Board>
  );
}

/** Three systems that keep separate records become one table. */
function Analytics() {
  const groups = [{ cols: 2, x: 104, from: "-34px" }, { cols: 1, x: 280, from: "0px" }, { cols: 2, x: 368, from: "34px" }];
  return (
    <Board>
      {groups.map((g, n) => (
        <g key={g.x} className={styles.block} data-tone={n + 1} style={wait(100, { "--from-x": g.from, "--from-y": n === 1 ? "-22px" : "14px" })}>
          {Array.from({ length: g.cols * 5 }, (_, i) => (
            <rect key={i} x={g.x + (i % g.cols) * 88} y={70 + Math.floor(i / g.cols) * 46} width="82" height="40" rx="7"
              data-head={i < g.cols || undefined} />
          ))}
        </g>
      ))}
    </Board>
  );
}

export const art: Record<WorkSlug, () => ReactNode> = {
  sentinel: Sentinel,
  openquake: OpenQuake,
  internsearch: InternSearch,
  robot: Robot,
  "agentic-rag": AgenticRag,
  "analytics-platform": Analytics,
};
