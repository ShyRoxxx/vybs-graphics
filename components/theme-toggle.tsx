"use client";

import { useEffect, useSyncExternalStore } from "react";
import { MoonIcon } from "@phosphor-icons/react/dist/ssr/Moon";
import { SunIcon } from "@phosphor-icons/react/dist/ssr/Sun";

export type Theme = "dark" | "light";
export const THEME_KEY = "theme";
export const THEME_COLORS: Record<Theme, string> = { dark: "#04123a", light: "#edf4fc" };

/* The inline script in app/layout.tsx sets data-theme before the first paint; this only reads and flips it. */
function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
const getTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
const getServerTheme = (): Theme => "light";

export function setTheme(next: Theme) {
  const html = document.documentElement;
  const apply = () => {
    html.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[next]);
  };
  const done = () => html.classList.remove("theme-fade");
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {}

  html.classList.add("theme-fade"); // schaltet Übergänge aus, damit alle Farben gleichzeitig wechseln
  if (document.startViewTransition && !html.classList.contains("reduce-motion")) {
    document.startViewTransition(apply).finished.then(done, done);
  } else {
    apply();
    requestAnimationFrame(() => requestAnimationFrame(done));
  }
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const light = theme === "light";

  // keep the browser chrome colour in step (the meta tag may render after the inline script ran)
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
  }, [theme]);

  return (
    <button
      type="button"
      onClick={() => setTheme(light ? "dark" : "light")}
      aria-label={light ? "Dunkles Design einschalten" : "Helles Design einschalten"}
      title={light ? "Dunkles Design" : "Helles Design"}
      className={`group relative inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--fill-gray)] text-text transition-colors duration-200 hover:bg-[var(--fill-gray-hover)] ${className}`}
    >
      {/* both icons stay mounted and swap by data-theme, so server and client markup always match */}
      <SunIcon
        size={19}
        weight="bold"
        aria-hidden
        className="absolute transition-[transform,opacity] duration-500 ease-[var(--ease-out)] light:rotate-90 light:scale-50 light:opacity-0 dark:rotate-0 dark:scale-100 dark:opacity-100"
      />
      <MoonIcon
        size={19}
        weight="bold"
        aria-hidden
        className="absolute transition-[transform,opacity] duration-500 ease-[var(--ease-out)] dark:-rotate-90 dark:scale-50 dark:opacity-0 light:rotate-0 light:scale-100 light:opacity-100"
      />
    </button>
  );
}
