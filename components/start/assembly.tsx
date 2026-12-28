"use client";

import { useId, useRef } from "react";
import { useScrollPaint, reduced } from "@/components/start/hooks";
import { LOWER, LowerFill, MarkGradients, PIECES, UPPER } from "@/components/start/mark";

/* Ausgangslage der vier Teile: Versatz, Drehung, Drehpunkt und Platz des Namens (SVG-Einheiten). */
const away = [
  { x: -95, y: -95, r: -16, cx: 420, cy: 364, lx: 420, ly: 372 },
  { x: 120, y: -105, r: 24, cx: 740, cy: 450, lx: 690, ly: 372 },
  { x: 135, y: 125, r: -20, cx: 660, cy: 560, lx: 628, ly: 583 },
  { x: -110, y: 95, r: 20, cx: 380, cy: 640, lx: 470, ly: 592 },
] as const;

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (n: number) => Math.max(0, Math.min(1, n));

function paint(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const p = reduced() ? 1 : clamp(-r.top / Math.max(1, r.height - window.innerHeight));
  el.querySelectorAll<SVGGElement>("[data-piece]").forEach((g, i) => {
    const a = away[i];
    // Reihenfolge des Bandes: LOCAL zuerst, INSIGHTS zuletzt
    const q = 1 - ease(clamp((p - 0.06 - i * 0.09) / 0.42));
    g.setAttribute("transform", `translate(${(a.x * q).toFixed(1)} ${(a.y * q).toFixed(1)}) rotate(${(a.r * q).toFixed(2)} ${a.cx} ${a.cy})`);
  });
  el.dataset.joined = String(p > 0.76);
}

/** „Vier Bausteine, ein System“: Beim Scrollen setzen sich die vier Teile zum Logo zusammen. */
export function Assembly() {
  const root = useRef<HTMLElement>(null);
  const id = useId();
  useScrollPaint(root, paint);

  return (
    <section ref={root} className="st-asm" aria-labelledby="asm-t" data-joined="false">
      <div className="st-asm-pin">
        <div className="st-wrap">
          <h2 id="asm-t">Vier Bausteine, ein System.</h2>
          <svg viewBox="130 140 820 780" aria-hidden="true" focusable="false">
            <defs>
              <MarkGradients id={id} />
              {PIECES.map((p) => (
                <clipPath key={p.id} id={`${id}-${p.id}`}>
                  <polygon points={p.clip} />
                </clipPath>
              ))}
              <clipPath id={`${id}-all`}>
                <path d={UPPER} />
                <path d={LOWER} />
              </clipPath>
            </defs>
            {PIECES.map((p, i) => (
              <g key={p.id} data-piece={p.id} transform={`translate(${away[i].x} ${away[i].y}) rotate(${away[i].r} ${away[i].cx} ${away[i].cy})`}>
                {p.half === "u" ? <path d={UPPER} fill={`url(#${id}-u)`} clipPath={`url(#${id}-${p.id})`} /> : <LowerFill id={id} clip={`url(#${id}-${p.id})`} />}
                <text x={away[i].lx} y={away[i].ly} textAnchor="middle" data-on={p.id === "FLOW" ? "light" : "dark"}>
                  {p.id}
                </text>
              </g>
            ))}
            <g className="st-asm-whole">
              <path d={UPPER} fill={`url(#${id}-u)`} />
              <LowerFill id={id} />
              <g clipPath={`url(#${id}-all)`}>
                <rect className="st-asm-flash" x="0" y="250" width="170" height="640" fill="#fff" />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
