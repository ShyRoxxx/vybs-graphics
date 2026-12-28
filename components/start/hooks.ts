"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export const reduced = () => document.documentElement.classList.contains("reduce-motion");

/** Zählt weich zum neuen Wert. */
export function useCount(target: number): number {
  const [shown, setShown] = useState(target);
  const current = useRef(target);
  useEffect(() => {
    const from = current.current;
    if (from === target) return;
    const length = reduced() ? 0 : 450;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const k = length ? Math.max(0, Math.min(1, (now - start) / length)) : 1;
      current.current = Math.round(from + (target - from) * (1 - (1 - k) ** 3));
      setShown(current.current);
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return shown;
}

/** Ruft `paint` höchstens einmal pro Bild auf, solange das Element in der Nähe des Bildschirms ist. */
export function useScrollPaint(ref: RefObject<HTMLElement | null>, paint: (el: HTMLElement) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let near = false;
    const run = () => {
      frame = 0;
      paint(el);
    };
    const queue = () => {
      if (near && !frame) frame = requestAnimationFrame(run);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting;
        queue();
      },
      { rootMargin: "25% 0px" },
    );
    io.observe(el);
    run();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
    };
  }, [ref, paint]);
}
