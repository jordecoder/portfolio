"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./hero-map.module.css";

type Thread = { claim: string; hue?: string; paths: readonly string[]; stubs: readonly string[] };
type Drawing = { weight: number; threads: readonly Thread[] };
type Point = readonly [x: number, y: number];

/** Delays per claim, from the motion spec: the gaps shrink, so the group reads as one wave. */
const DELAYS = [0, 150, 270, 360, 420];
/** How far before a corner a line starts to turn, in pixels: across the page, and down the margin. */
const BEND = 9;
const TURN = 14;
/** Level stretch before a line reaches its block. */
const LEVEL = 14;
/** White space kept between any text and a line turning past it. */
const CLEAR = 18;

let drawn = false;

const at = (n: number) => Math.round(n * 100) / 100;

/** A polyline whose corners are true arcs, each starting `bend` pixels before the corner. */
function trace(points: readonly Point[], bend: number): string {
  let d = `M${at(points[0][0])} ${at(points[0][1])}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1];
    const [x, y] = points[i];
    const [nx, ny] = points[i + 1];
    const before = Math.hypot(x - px, y - py);
    const after = Math.hypot(nx - x, ny - y);
    if (before < 0.5 || after < 0.5) continue;
    const [ax, ay, bx, by] = [(x - px) / before, (y - py) / before, (nx - x) / after, (ny - y) / after];
    const cut = Math.min(bend, before / 2, after / 2);
    const turn = Math.atan2(ax * by - ay * bx, ax * bx + ay * by);
    const radius = at(cut / Math.tan(Math.abs(turn) / 2));
    d += `L${at(x - ax * cut)} ${at(y - ay * cut)}`;
    d += `A${radius} ${radius} 0 0 ${turn > 0 ? 1 : 0} ${at(x + bx * cut)} ${at(y + by * cut)}`;
  }
  const [x, y] = points[points.length - 1];
  return `${d}L${at(x)} ${at(y)}`;
}

/** Browsers snap borders to whole device pixels. Lines have to do the same to meet them exactly. */
function snap(n: number) {
  const dpr = window.devicePixelRatio || 1;
  return Math.round(n * dpr) / dpr;
}

function measure(map: HTMLElement): Drawing {
  const box = map.getBoundingClientRect();
  const origin = { left: snap(box.left), top: snap(box.top) };
  const weight = parseFloat(getComputedStyle(map.querySelector("[data-end]")!).borderBottomWidth) || 1;
  /** The underline of the last line of text, in the map's own coordinates. */
  const underline = (el: Element) => {
    const lines = el.getClientRects();
    const line = lines[lines.length - 1];
    return { left: line.left - origin.left, right: line.right - origin.left, y: snap(line.bottom) - weight / 2 - origin.top };
  };
  const groups = [...map.querySelectorAll<HTMLElement>("[data-claim]")].map((row) => ({
    claim: row.dataset.claim!,
    hue: row.dataset.hue,
    from: underline(row.querySelector('[data-end="claim"]')!),
    to: [...row.querySelectorAll('[data-end="source"]')].map(underline),
  }));

  if (getComputedStyle(map).getPropertyValue("--thread").trim() === "down") {
    // Narrow: out of the claim's left end, down the margin and into each source.
    const x = weight / 2;
    const list = map.querySelector<HTMLElement>("[data-claim] ul")!;
    const edge = list.getBoundingClientRect().left - origin.left;
    const threads = groups.map(({ claim, hue, from, to }) => ({
      claim,
      hue,
      paths: to.map((s) => trace([[from.left, from.y], [x, from.y], [x, s.y], [edge, s.y]], TURN)),
      stubs: to.map((s) => `M${at(edge)} ${at(s.y)}H${at(s.left)}`),
    }));
    return { weight, threads };
  }

  // Wide: every line climbs at one shared angle and straightens at one shared edge, so lines never cross
  // and lines from the same claim peel off one after another. The angle is 45 degrees, or steeper when
  // a line of text is in the way.
  const edge = map.querySelector("[data-source]")!.getBoundingClientRect().left - origin.left;
  const join = edge - LEVEL;
  const text = document.createRange();
  const words = [...map.querySelectorAll("[data-text]")].flatMap((el) => {
    text.selectNodeContents(el);
    return [...text.getClientRects()].map((r) => ({
      top: r.top - origin.top,
      bottom: r.bottom - origin.top,
      right: r.right - origin.left,
    }));
  });
  let run = 1;
  for (const { from, to } of groups) {
    for (const s of to) {
      const [high, low] = from.y < s.y ? [from.y, s.y] : [s.y, from.y];
      for (const w of words) {
        if (w.bottom <= high || w.top >= low) continue;
        const reach = s.y < from.y ? Math.min(w.bottom, low) - s.y : s.y - Math.max(w.top, high);
        if (reach > 1) run = Math.min(run, Math.max(0.1, (join - CLEAR - w.right) / reach));
      }
    }
  }
  const threads = groups.map(({ claim, hue, from, to }) => ({
    claim,
    hue,
    stubs: to.map((s) => `M${at(edge)} ${at(s.y)}H${at(s.left)}`),
    paths: to.map((s) => {
      const drop = Math.abs(s.y - from.y);
      if (drop <= 1) return trace([[from.right, from.y], [edge, s.y]], BEND);
      return trace([[from.right, from.y], [join - drop * run, from.y], [join, s.y], [edge, s.y]], BEND);
    }),
  }));
  return { weight, threads };
}

/** Draws the lines over text and links that already work without it. */
export function HeroThreads() {
  const svg = useRef<SVGSVGElement>(null);
  const [draw, setDraw] = useState(() => !drawn);
  const [drawing, setDrawing] = useState<Drawing | null>(null);
  const [active, setActive] = useState<{ claim: string; source: number } | null>(null);

  useEffect(() => {
    const map = svg.current?.parentElement;
    if (!map) return;
    let live = true;
    const update = () => {
      if (!live) return;
      // On the way to another page the map leaves the layout, and the observer reports that as a resize.
      if (map.getClientRects().length === 0) return setDraw(false);
      setDrawing(measure(map));
    };
    const observer = new ResizeObserver(update);
    document.fonts.ready.then(() => {
      if (!live) return;
      drawn = true;
      for (const el of [map, ...map.querySelectorAll("p, [data-source]")]) observer.observe(el);
      update();
    });
    document.fonts.addEventListener("loadingdone", update);
    window.addEventListener("resize", update);

    const pick = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      const claim = el?.closest<HTMLElement>("[data-claim]")?.dataset.claim;
      const source = el?.closest<HTMLElement>("[data-source]")?.dataset.source;
      setActive((was) => {
        if (!claim) return null;
        const now = { claim, source: source === undefined ? -1 : Number(source) };
        return was && was.claim === now.claim && was.source === now.source ? was : now;
      });
    };
    const over = (e: PointerEvent) => e.pointerType === "mouse" && pick(e.target);
    const focus = (e: FocusEvent) => (e.target as Element).matches(":focus-visible") && pick(e.target);
    const clear = () => setActive(null);
    map.addEventListener("pointerover", over);
    map.addEventListener("pointerleave", clear);
    map.addEventListener("focusin", focus);
    map.addEventListener("focusout", clear);
    return () => {
      live = false;
      clear();
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", update);
      window.removeEventListener("resize", update);
      map.removeEventListener("pointerover", over);
      map.removeEventListener("pointerleave", clear);
      map.removeEventListener("focusin", focus);
      map.removeEventListener("focusout", clear);
    };
  }, []);

  return (
    <svg
      ref={svg}
      // The last line starts last and ends last. After it, nothing can play the drawing again.
      onAnimationEnd={(e) => e.target === svg.current?.lastElementChild && setDraw(false)}
      className={styles.threads}
      data-draw={draw || undefined}
      data-active={active ? "" : undefined}
      aria-hidden="true"
      style={drawing ? ({ "--weight": `${drawing.weight}px` } as CSSProperties) : undefined}
    >
      {/* On the block, the line turns white and runs on into the source's underline. */}
      {drawing?.threads.map(({ claim, stubs }) => stubs.map((d, n) => <path key={`${claim}-stub-${n}`} d={d} className={styles.stub} />))}
      {drawing?.threads.map(({ claim, hue, paths }, i) =>
        paths.map((d, n) => (
          <path
            key={`${claim}-${n}`}
            d={d}
            pathLength={1}
            className={styles.thread}
            data-hue={hue}
            data-on={(active?.claim === claim && (active.source < 0 || active.source === n)) || undefined}
            style={{ "--delay": `${DELAYS[i] ?? 420}ms` } as CSSProperties}
          />
        )),
      )}
    </svg>
  );
}
