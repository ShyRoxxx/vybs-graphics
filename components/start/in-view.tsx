"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Setzt `is-in`, sobald der Inhalt zu sehen ist. Die Bewegung selbst steht in start.css. */
export function InView({ children, className = "", amount = 0.35 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.classList.add("is-in");
        io.disconnect();
      },
      { threshold: amount },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [amount]);
  return (
    <div ref={ref} className={`st-inview ${className}`}>
      {children}
    </div>
  );
}
