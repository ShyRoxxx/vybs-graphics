"use client";

import { useState } from "react";
import { useCount } from "@/components/start/hooks";
import { InView } from "@/components/start/in-view";

const sources = [
  { name: "Google", all: 40, won: 14 },
  { name: "Website", all: 30, won: 9 },
  { name: "Empfehlung", all: 18, won: 13 },
  { name: "Instagram", all: 12, won: 2 },
];
const U = 4; // Höhe je Anfrage
const GAP = 22;
const X1 = 184;
const X2 = 704;
const allWon = sources.reduce((s, r) => s + r.won, 0);

/** Fläche zwischen zwei senkrechten Kanten gleicher Höhe, weich geschwungen. */
const ribbon = (y1: number, y2: number, h: number) =>
  `M${X1} ${y1}C${X1 + 230} ${y1} ${X2 - 230} ${y2} ${X2} ${y2}V${y2 + h}C${X2 - 230} ${y2 + h} ${X1 + 230} ${y1 + h} ${X1} ${y1 + h}Z`;

const layout = (() => {
  let left = 0;
  let won = 20;
  let lost = 20 + allWon * U + 48;
  return sources.map((s) => {
    const y = left;
    const w = s.won * U;
    const l = (s.all - s.won) * U;
    const r = { ...s, y, h: s.all * U, win: ribbon(y, won, w), lose: ribbon(y + w, lost, l) };
    left += s.all * U + GAP;
    won += w;
    lost += l;
    return r;
  });
})();

export function InsightsDemo() {
  const [pick, setPick] = useState<string | null>(null);
  const cur = sources.find((s) => s.name === pick) ?? { name: "Alle Quellen", all: 100, won: allWon };
  const all = useCount(cur.all);
  const won = useCount(cur.won);
  const rate = Math.round((cur.won / cur.all) * 100);
  const rateShown = useCount(rate);

  return (
    <div className="st-ins">
      <div className="st-pick" role="group" aria-label="Quelle wählen">
        <button type="button" aria-pressed={pick === null} onClick={() => setPick(null)}>
          Alle
        </button>
        {sources.map((s) => (
          <button key={s.name} type="button" aria-pressed={pick === s.name} onClick={() => setPick(s.name)}>
            {s.name}
          </button>
        ))}
      </div>
      <InView className="st-ins-plot" amount={0.25}>
        <svg viewBox="0 0 900 470" aria-hidden="true" data-pick={pick !== null}>
          <defs>
            <linearGradient id="ins-w" x1="0" x2="1">
              <stop stopColor="#3b9bff" />
              <stop offset="1" stopColor="#0153dd" />
            </linearGradient>
          </defs>
          {layout.map((r) => (
            <g key={r.name} data-on={pick === r.name} onClick={() => setPick(pick === r.name ? null : r.name)}>
              <path className="st-ins-lose" d={r.lose} />
              <path className="st-ins-win" d={r.win} fill="url(#ins-w)" />
              <rect x={X1 - 12} y={r.y} width="12" height={r.h} />
              <text x={X1 - 28} y={r.y + r.h / 2 + 6} textAnchor="end">
                {r.name}
              </text>
            </g>
          ))}
          <rect x={X2} y="20" width="12" height={allWon * U} />
          <rect x={X2} y={20 + allWon * U + 48} width="12" height={(100 - allWon) * U} opacity=".35" />
          <text x={X2 + 28} y={20 + (allWon * U) / 2 + 6}>
            Auftrag
          </text>
          <text x={X2 + 28} y={20 + allWon * U + 48 + ((100 - allWon) * U) / 2 + 6}>
            kein Auftrag
          </text>
        </svg>
        <p className="st-ins-key" aria-hidden="true">
          <span>Auftrag</span>
          <span>kein Auftrag</span>
        </p>
      </InView>
      <dl aria-hidden="true">
        <div>
          <dt>Anfragen</dt>
          <dd>{all}</dd>
        </div>
        <div>
          <dt>Aufträge</dt>
          <dd>{won}</dd>
        </div>
        <div>
          <dt>Werden zum Auftrag</dt>
          <dd>{rateShown} %</dd>
        </div>
      </dl>
      <p className="st-sr" aria-live="polite">
        {cur.name}: {cur.all} Anfragen, {cur.won} Aufträge, das sind {rate} Prozent.
      </p>
    </div>
  );
}
