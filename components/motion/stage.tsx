"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Plays the picture inside once as it scrolls into view, and again when its row is pointed at.
 * With no script, or with reduced motion, the picture rests on its last frame.
 */
export function Stage({ onArrival = true, className, children }: { onArrival?: boolean; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const row = el.closest("[data-row]") ?? el;

    const play = () => {
      // A second pass over the row must not cut the first one short.
      if (el.getAnimations({ subtree: true }).some((a) => a.playState === "running" && "animationName" in a)) return;
      delete el.dataset.hold;
      delete el.dataset.play;
      void el.offsetWidth;
      el.dataset.play = "";
    };
    const over = (event: Event) => (event as PointerEvent).pointerType === "mouse" && play();
    row.addEventListener("pointerenter", over);

    let observer: IntersectionObserver | undefined;
    if (onArrival) {
      // Below the screen, hold the first frame, so the picture starts from the beginning.
      if (el.getBoundingClientRect().top > window.innerHeight * 0.85) el.dataset.hold = "";
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer?.disconnect();
          play();
        },
        { threshold: 0.45 },
      );
      observer.observe(el);
    }
    return () => {
      row.removeEventListener("pointerenter", over);
      observer?.disconnect();
    };
  }, [onArrival]);

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      {children}
    </div>
  );
}
