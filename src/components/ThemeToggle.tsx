"use client";

import { MoonIcon, SunIcon } from "./icons";

/**
 * Theme state lives on <html data-theme>, set before first paint by the inline
 * script in layout.tsx, so there's no flash of the wrong theme. The button
 * holds no React state: CSS picks which icon to show, so the server and
 * client markup always match (no hydration mismatch).
 */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private mode / storage disabled: the theme still changes for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className="grid size-9 place-items-center rounded-full border border-border bg-card text-muted transition hover:border-accent hover:text-foreground"
    >
      <SunIcon className="icon-sun" />
      <MoonIcon className="icon-moon" />
    </button>
  );
}

/** Runs in <head> before paint: saved choice, else the OS setting. */
export const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;
