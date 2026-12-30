import type { CSSProperties, ReactNode } from "react";
import type { WorkSlug } from "@/content/claims";
import replay from "@/content/data/guard-replay.json";
import slots from "@/content/data/internsearch-slots.json";
import styles from "./art.module.css";

/*
 * One picture per project, drawn in the project's own tones on a 640 by 360 board.
 * Each rests on its last frame. Stage plays it on scroll and on hover.
 */
const wait = (ms: number, more?: Record<string, string | number>) => ({ "--d": `${Math.round(ms)}ms`, ...more }) as CSSProperties;

function Board({ children }: { children: ReactNode }) {
  return <svg viewBox="0 0 640 360" className={styles.board}>{children}</svg>;
}

/** The 74 cases of the recorded replay. The Guard passes over them and stops every unsafe fix. */
function Sentinel() {
  const [size, step, left, top, across] = [26, 33.5, 72, 134, 15];
  const sweep = 1200;
  const unsafe = new Set(replay.letThroughByBasicChecks);
  return (
    <>
      <p className={styles.reading}>
        <span className={styles.count} style={{ "--start": unsafe.size } as CSSProperties} />
        <span className="type-small">of {replay.cases} cases let an unsafe fix through</span>
      </p>
      <Board>
        {Array.from({ length: replay.cases }, (_, i) => {
          const [x, y] = [left + (i % across) * step, top + Math.floor(i / across) * step];
          if (!unsafe.has(i)) return <rect key={i} x={x} y={y} width={size} height={size} rx="7" className={styles.cell} />;
          return (
            <g key={i} style={wait(150 + (((i % across) + 0.6) / across) * sweep)}>
              <rect x={x} y={y} width={size} height={size} rx="7" className={styles.caught} />
              <path d={`M${x + 9} ${y + 9}l8 8m0-8l-8 8`} className={styles.crossLate} />
            </g>
          );
        })}
        <rect x={left - 20} y={top - 16} width="6" height="192" rx="3" className={styles.guard} />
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

/** The 30 days to 30 December 2026, one column a day and one row an hour. The hours that had a run are filled in. */
function InternSearch() {
  const [left, top, across, down] = [83, 118, 15.9, 9.2];
  const [days, hours] = [slots.slots / 24, 24];
  return (
    <>
      <p className={styles.reading}>
        <span className={styles.figure}>{slots.ran.length}</span>
        <span className="type-small">of {slots.slots} hours had a run</span>
      </p>
      <Board>
        <path d={Array.from({ length: hours }, (_, h) => `M${left + 3.5} ${(top + h * down).toFixed(1)}h${(days * across - 7).toFixed(1)}`).join("")}
          strokeDasharray={`6 ${(across - 6).toFixed(1)}`} className={styles.hours} />
        {slots.ran.map((n) => {
          const day = Math.floor(n / 24);
          return (
            <rect key={n} x={(left + day * across).toFixed(1)} y={(top + (n % 24) * down - 3.5).toFixed(1)} width="13" height="7" rx="3.5"
              className={styles.ran} style={wait(150 + (day / days) * 900)} />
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

/** A district from above. Shaking crosses it, and the buildings most likely to be damaged stay marked. */
function Aagis() {
  // A fixed sequence stands in for chance, so the server and the browser draw the same city.
  let seed = 7;
  const next = () => (seed = (seed * 73 + 41) % 997) / 997;
  const rows = [50, 92, 134, 226, 268, 310].map((y) => {
    const buildings: { x: number; w: number; h: number; tone: number }[] = [];
    // Two roads run down between three blocks, and each block is filled to its edge.
    for (const [from, to] of [[44, 204], [234, 400], [430, 596]]) {
      for (let x = from; x < to; ) {
        const wide = 24 + Math.round(next() * 34);
        const w = to - x - wide < 32 ? to - x : wide;
        buildings.push({ x, w, h: 34, tone: next() > 0.72 ? 3 : next() > 0.6 ? 2 : 1 });
        x += w + 7;
      }
    }
    return { y, buildings };
  });
  return (
    <Board>
      {rows.flatMap(({ y, buildings }) => buildings.map((b) => (
        <rect key={`${b.x} ${y}`} x={b.x} y={y - 17} width={b.w} height={b.h} rx="5" data-tone={b.tone} className={styles.building} style={wait(b.x * 1.5 + y * 0.9)} />
      )))}
    </Board>
  );
}

/** Ships that broadcast are always on the map. The satellite's pass brings out the ones that don't. */
function Oraphim() {
  const seen = [[118, 92, 20], [206, 216, -35], [318, 128, 70], [402, 276, 15], [470, 78, -20]];
  const dark = [[262, 296, 40], [364, 196, -50], [508, 190, 25]];
  const ship = "M0 -15C5 -9 7 -3 7 4L5 13H-5L-7 4C-7 -3 -5 -9 0 -15Z";
  return (
    <Board>
      <path d="M640 0V360H598C566 332 604 300 574 262C548 230 590 196 576 150C564 108 604 78 584 36C578 22 584 8 590 0Z" className={styles.land} />
      <path d="M0 360V292C34 280 52 306 84 304C112 302 118 334 150 360Z" className={styles.land} />
      <rect x="-90" y="0" width="90" height="360" className={styles.swath} />
      {seen.map(([x, y, turn]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="24" className={styles.signal} />
          <path d={ship} transform={`translate(${x} ${y}) rotate(${turn})`} className={styles.ship} />
        </g>
      ))}
      {dark.map(([x, y, turn]) => (
        <g key={x} style={wait(150 + (x / 640) * 1500)}>
          <circle cx={x} cy={y} r="27" className={styles.ping} />
          <g className={styles.found}>
            <circle cx={x} cy={y} r="27" className={styles.halo} />
            <path d={ship} transform={`translate(${x} ${y}) rotate(${turn})`} />
          </g>
        </g>
      ))}
    </Board>
  );
}

export const art: Record<WorkSlug, () => ReactNode> = {
  sentinel: Sentinel,
  aagis: Aagis,
  internsearch: InternSearch,
  "agentic-rag": AgenticRag,
  openquake: OpenQuake,
  oraphim: Oraphim,
  robot: Robot,
  "analytics-platform": Analytics,
};
