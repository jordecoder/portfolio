"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { cx } from "./cx";

const systemTheme = () => (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

/** The browser's own bar follows the page colour, which the media queries in the viewport tag can't know about. */
function paintBrowserBar() {
  const page = getComputedStyle(document.documentElement).getPropertyValue("--page").trim();
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.setAttribute("content", page));
}

export function ThemeToggle({ className }: { className?: string }) {
  useEffect(() => {
    if (document.documentElement.dataset.theme) paintBrowserBar();
  }, []);

  function toggle() {
    const root = document.documentElement;
    const system = systemTheme();
    const next = (root.dataset.theme ?? system) === "dark" ? "light" : "dark";
    root.dataset.switching = "";
    root.dataset.theme = next;
    paintBrowserBar(); // Reading the computed colour also applies the new theme now, while transitions are off.
    requestAnimationFrame(() => {
      delete root.dataset.switching;
    });
    try {
      // Choosing what the system already uses means following the system again on the next visit.
      if (next === system) localStorage.removeItem("theme");
      else localStorage.setItem("theme", next);
    } catch {
      // Private windows can refuse storage. The choice still holds for this page.
    }
  }

  // Both icons and names are in the HTML and CSS picks one, so the server never has to guess the theme.
  return (
    <button
      type="button"
      onClick={toggle}
      data-needs-js
      className={cx("press inline-flex size-11 items-center justify-center rounded-[6px] text-ink-2 hover:text-ink", className)}
    >
      <Moon aria-hidden="true" size={18} strokeWidth={1.75} className="dark:hidden" />
      <Sun aria-hidden="true" size={18} strokeWidth={1.75} className="hidden dark:block" />
      <span className="sr-only dark:hidden">Use the dark theme</span>
      <span className="sr-only hidden dark:inline">Use the light theme</span>
    </button>
  );
}
