"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * One observer for the whole page. Anything marked `data-reveal` that starts below the screen arrives
 * as it scrolls in, once. What is already on screen is left alone, so nothing blinks on load.
 */
export function Reveal() {
  const path = usePathname();

  useLayoutEffect(() => {
    const fold = window.innerHeight;
    const waiting = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter((el) => el.getBoundingClientRect().top > fold);
    const show = (el: Element) => {
      el.removeAttribute("data-hidden");
      observer.unobserve(el);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        // Jumping to a section can skip past things, so whatever is above the screen counts as seen.
        for (const { isIntersecting, boundingClientRect, target } of entries) {
          if (isIntersecting || boundingClientRect.bottom < 0) show(target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of waiting) {
      el.setAttribute("data-hidden", "");
      observer.observe(el);
    }
    // Tabbing to a link shows what holds it at once.
    const focus = (event: FocusEvent) => {
      const el = event.target instanceof Element ? event.target.closest("[data-hidden]") : null;
      if (el) show(el);
    };
    document.addEventListener("focusin", focus);
    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", focus);
      waiting.forEach((el) => el.removeAttribute("data-hidden"));
    };
  }, [path]);

  return null;
}
