"use client";

import { useState, type CSSProperties } from "react";
import { AppSide } from "@/components/start/app-side";
import { glide, useCount } from "@/components/start/hooks";

const months = ["Juli", "August", "September", "Oktober", "November", "Dezember"];
/** Erfundenes Beispiel: Anfragen und Aufträge je Monat */
const sources = [
  { name: "Google", asked: [5, 6, 6, 7, 8, 8], won: [1, 2, 2, 3, 3, 3] },
  { name: "Website", asked: [6, 5, 5, 5, 4, 5], won: [2, 1, 2, 1, 1, 2] },
  { name: "Empfehlung", asked: [2, 3, 3, 3, 4, 3], won: [1, 2, 2, 3, 3, 2] },
  { name: "Instagram", asked: [1, 1, 2, 2, 3, 3], won: [0, 0, 0, 1, 0, 1] },
].map((s) => ({ ...s, all: total(s.asked), wins: total(s.won), rate: Math.round((total(s.won) / total(s.asked)) * 100) }));

function total(n: number[]) {
  return n.reduce((a, b) => a + b, 0);
}
const everyMonth = (key: "asked" | "won") => months.map((_, i) => total(sources.map((s) => s[key][i])));
const allSources = { name: "Alle Quellen", asked: everyMonth("asked"), won: everyMonth("won") };
const most = Math.max(...sources.map((s) => s.all));

const orders = [
  { key: "all", label: "Anfragen", says: "Google bringt die meisten Anfragen, aber nur etwa jede dritte wird zum Auftrag." },
  { key: "wins", label: "Aufträge", says: "Bei den Aufträgen liegt Google nur noch knapp vor den Empfehlungen: 14 zu 13." },
  { key: "rate", label: "Quote", says: "Empfehlungen werden doppelt so oft zum Auftrag wie Anfragen über Google." },
] as const;

export function InsightsDemo() {
  const [order, setOrder] = useState<(typeof orders)[number]>(orders[0]);
  const [pick, setPick] = useState<string | null>(null);
  const cur = sources.find((s) => s.name === pick) ?? allSources;
  const all = total(cur.asked);
  const won = total(cur.won);
  const rate = Math.round((won / all) * 100);
  const allShown = useCount(all);
  const wonShown = useCount(won);
  const rateShown = useCount(rate);
  const high = Math.max(...cur.asked);
  const rows = [...sources].sort((a, b) => b[order.key] - a[order.key]);

  return (
    <div className="st-app">
      <AppSide active="Auswertung" />
      <div className="st-crm">
        <div className="st-crm-sum" aria-hidden="true">
          <p>
            <strong>{allShown}</strong> Anfragen
          </p>
          <p data-won="true">
            <strong>{wonShown}</strong> Aufträge
          </p>
          <p>
            <strong>{rateShown}&nbsp;%</strong> Abschlussquote
          </p>
        </div>
        <p className="st-sr" aria-live="polite">
          {cur.name}: {all} Anfragen, {won} Aufträge, das sind {rate} Prozent.
        </p>

        <div className="st-ins">
          <div>
            <p id="sortierung" className="st-ins-by">
              Sortiert nach
            </p>
            <div className="st-crm-tabs st-ins-order" role="group" aria-labelledby="sortierung">
              {orders.map((o) => (
                <button key={o.key} type="button" aria-pressed={o === order} onClick={() => glide(() => setOrder(o))}>
                  {o.label}
                </button>
              ))}
            </div>
            <ul className="st-ins-rows">
              {rows.map((s) => (
                <li key={s.name} style={{ viewTransitionName: `quelle-${s.name.toLowerCase()}` }}>
                  <button type="button" aria-pressed={pick === s.name} onClick={() => setPick(pick === s.name ? null : s.name)}>
                    <b>{s.name}</b>
                    <strong>{s.rate}&nbsp;%</strong>
                    <i aria-hidden="true" style={{ "--all": s.all / most, "--won": s.wins / s.all } as CSSProperties} />
                    <span>
                      {s.wins} von {s.all} wurden zum Auftrag
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="st-ins-says" role="status">
              {order.says}
            </p>
          </div>

          <figure className="st-ins-time">
            <figcaption>
              <b>{cur.name} im Verlauf</b>
              <span className="st-ins-key" aria-hidden="true">
                <span>Anfragen</span>
                <span>davon Aufträge</span>
              </span>
            </figcaption>
            <ol>
              {months.map((m, i) => (
                <li key={m}>
                  <span className="st-sr">
                    {m}: {cur.asked[i]} Anfragen, {cur.won[i]} Aufträge
                  </span>
                  <span className="st-ins-col" aria-hidden="true" style={{ "--all": cur.asked[i] / high, "--won": cur.won[i] / high } as CSSProperties}>
                    <em>{cur.asked[i]}</em>
                    <i />
                    <i>
                      <u />
                    </i>
                    {cur.won[i] > 0 && <em data-won="true">{cur.won[i]}</em>}
                  </span>
                  <small aria-hidden="true">{m.slice(0, 3)}</small>
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </div>
    </div>
  );
}
