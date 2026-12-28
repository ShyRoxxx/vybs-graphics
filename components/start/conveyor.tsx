"use client";

import { useEffect, useId, useRef, useState } from "react";
import { PauseIcon } from "@phosphor-icons/react/dist/ssr/Pause";
import { PlayIcon } from "@phosphor-icons/react/dist/ssr/Play";
import { LOWER, MarkGradients, UPPER } from "@/components/start/mark";
import { bandCards } from "@/lib/start";

/* Mittellinie des Bandes: Gerade, Bogen, Gerade, Auslauf. Längen in SVG-Einheiten. */
const L1 = 329;
const L2 = Math.PI * 105;
const L3 = 130;
const L4 = 372;
const TOTAL = L1 + L2 + L3 + L4;
const FLIP = (L1 + L2 * 0.6) / TOTAL;
const LOOP = 26; // Sekunden für einen Durchlauf
const START = 0.13;

function at(t: number): [number, number] {
  let s = t * TOTAL;
  if (s < L1) return [335 + s, 364];
  s -= L1;
  if (s < L2) {
    const a = s / 105 - Math.PI / 2;
    return [664 + Math.cos(a) * 105, 469 + Math.sin(a) * 105];
  }
  s -= L2;
  if (s < L3) return [664 - s, 574];
  const u = Math.min(1, (s - L3) / L4);
  const v = 1 - u;
  const c = (a: number, b: number, d: number, e: number) => v * v * v * a + 3 * v * v * u * b + 3 * v * u * u * d + u * u * u * e;
  return [c(534, 415, 310, 269), c(574, 574, 682, 808)];
}

const clamp = (n: number) => Math.max(0, Math.min(1, n));

function pose(t: number) {
  const [x, y] = at(t);
  const flip = clamp((t - FLIP + 0.035) / 0.07); // 0 = Anfrage, 1 = Auftrag
  const scaleX = Math.max(0.02, Math.abs(1 - flip * 2));
  const opacity = Math.min(clamp((t - 0.015) / 0.06), clamp((0.9 - t) / 0.08));
  return { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scaleX.toFixed(3)} 1)`, opacity: opacity.toFixed(2), done: flip >= 0.5 };
}

export function Conveyor() {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const cards = useRef<(SVGGElement | null)[]>([]);
  const time = useRef(START);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    const el = root.current;
    if (!el || !running || document.documentElement.classList.contains("reduce-motion")) return;
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      time.current = (time.current + dt / LOOP) % 1;
      cards.current.forEach((g, i) => {
        if (!g) return;
        const p = pose((time.current + i / bandCards.length) % 1);
        g.setAttribute("transform", p.transform);
        g.setAttribute("opacity", p.opacity);
        g.dataset.done = String(p.done);
      });
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (e.isIntersecting) frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [running]);

  return (
    <div ref={root} className="st-band">
      <svg viewBox="236 290 640 536" role="img" aria-label="Das Logo als laufendes Band: Oben kommen Anfragen hinein, unten kommen Aufträge heraus.">
        <defs>
          <MarkGradients id={id} />
          <mask id={`${id}-mu`} maskUnits="userSpaceOnUse" x="236" y="290" width="640" height="536">
            <path className="st-draw st-draw-1" pathLength={1} d="M280 364H664A105 105 0 0 1 664 580" fill="none" stroke="#fff" strokeWidth="190" />
          </mask>
          <mask id={`${id}-ml`} maskUnits="userSpaceOnUse" x="200" y="290" width="676" height="600">
            <path className="st-draw st-draw-2" pathLength={1} d="M655 400A87 87 0 0 1 655 574H534C415 574 310 682 250 840" fill="none" stroke="#fff" strokeWidth="200" />
          </mask>
        </defs>
        <g mask={`url(#${id}-mu)`}>
          <path d={UPPER} fill={`url(#${id}-u)`} />
        </g>
        <g mask={`url(#${id}-ml)`}>
          <path d={LOWER} fill={`url(#${id}-l)`} />
        </g>
        <g className="st-cards">
          {bandCards.map((c, i) => {
            const p = pose((START + i / bandCards.length) % 1);
            return (
              <g
                key={c.job}
                ref={(g) => {
                  cards.current[i] = g;
                }}
                className="st-card"
                data-done={p.done}
                transform={p.transform}
                opacity={p.opacity}
              >
                <g className="st-card-a">
                  <rect x="-74" y="-34" width="148" height="68" rx="10" />
                  <text x="-60" y="-5" className="st-card-t">{c.job}</text>
                  <text x="-60" y="17" className="st-card-s">{c.from}</text>
                </g>
                <g className="st-card-b">
                  <rect x="-74" y="-34" width="148" height="68" rx="10" />
                  <text x="-60" y="-5" className="st-card-t">{c.job}</text>
                  <text x="-60" y="17" className="st-card-s">Auftrag</text>
                  <circle cx="52" cy="12" r="10" />
                  <path d="m47.500 12 3.200 3.300 6-6.300" />
                </g>
              </g>
            );
          })}
        </g>
      </svg>
      <button type="button" className="st-pause" onClick={() => setRunning((r) => !r)}>
        {running ? <PauseIcon size={14} weight="fill" aria-hidden /> : <PlayIcon size={14} weight="fill" aria-hidden />}
        {running ? "Band anhalten" : "Band starten"}
      </button>
    </div>
  );
}
