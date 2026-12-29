"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

export const reduced = () => document.documentElement.classList.contains("reduce-motion");

/** Ändert den Zustand so, dass benannte Teile an ihren neuen Platz gleiten. Ohne Unterstützung springen sie einfach um. */
export function glide(update: () => void) {
  if (!document.startViewTransition || reduced()) return update();
  document.startViewTransition(() => flushSync(update));
}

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
