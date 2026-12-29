"use client";

import { Component, createRef, type JSX, type ReactNode, type RefObject } from "react";

type Props = { id: string; as?: "li" | "div" | "section"; className?: string; children: ReactNode };
type Place = { x: number; y: number };

/** Durations come back as "260ms" or, once minified, ".26s". */
function toMs(value: string) {
  return parseFloat(value) * (value.trim().endsWith("ms") ? 1 : 1000);
}

/** Offsets ignore transforms and count from the nearest moving parent, so nested items work. */
function placeOf(el: HTMLElement): Place {
  return { x: el.offsetLeft, y: el.offsetTop };
}

/**
 * Slides to its new place when its parent renders the list in a new order.
 * Needs a stable `key`. A class, because only a class can measure just before the DOM changes.
 */
export class ReorderItem extends Component<Props> {
  private el = createRef<HTMLElement>();
  private running: Animation[] = [];

  getSnapshotBeforeUpdate(): Place | null {
    return this.el.current && placeOf(this.el.current);
  }

  componentDidUpdate(_props: Props, _state: unknown, before: Place | null) {
    const el = this.el.current;
    if (!el || !before) return;
    const after = placeOf(el);
    const moved = { x: before.x - after.x, y: before.y - after.y };
    if (!moved.x && !moved.y) return;

    // Carry on from wherever the last move had got to.
    const now = getComputedStyle(el);
    const midway = new DOMMatrixReadOnly(now.transform);
    const from = { x: moved.x + midway.m41, y: moved.y + midway.m42 };
    const opacity = Number(now.opacity);
    const token = (name: string) => now.getPropertyValue(name).trim();
    this.running.forEach((animation) => animation.cancel());

    // Nobody can follow a jump of more than a screen, so that fades too.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || Math.abs(from.y) > window.innerHeight) {
      this.running = [
        el.animate({ opacity: [opacity < 1 ? opacity : 0, 1] }, { duration: toMs(token("--dur-fast")), easing: "ease" }),
      ];
      return;
    }

    const timing = { duration: toMs(token("--dur-panel")), easing: token("--ease-in-out") };
    this.running = [
      el.animate({ transform: [`translate(${from.x}px, ${from.y}px)`, "none"] }, timing),
      // Lines pass over each other. The one moving up is the one to read, so it goes on top.
      el.animate({ zIndex: moved.y > 0 ? [1, 1] : [0, 0], backgroundColor: ["var(--page)", "var(--page)"] }, timing),
    ];
  }

  componentWillUnmount() {
    this.running.forEach((animation) => animation.cancel());
  }

  render(): JSX.Element {
    const { id, as: Tag = "li", className, children } = this.props;
    return (
      <Tag
        ref={this.el as RefObject<never>}
        data-reorder={id}
        className={className}
        style={{ position: "relative", overflowAnchor: "none" }}
      >
        {children}
      </Tag>
    );
  }
}
