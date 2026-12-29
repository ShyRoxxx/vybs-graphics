"use client";

import { useId, useRef, useState, type CSSProperties } from "react";
import { useCount } from "@/components/start/hooks";

const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

function Slider(p: { label: string; value: number; min: number; max: number; step: number; text: string; onChange: (n: number) => void }) {
  const id = useId();
  const fill = ((p.value - p.min) / (p.max - p.min)) * 100;
  return (
    <div className="st-slider">
      <label htmlFor={id}>{p.label}</label>
      <output htmlFor={id}>{p.text}</output>
      <input
        id={id}
        type="range"
        min={p.min}
        max={p.max}
        step={p.step}
        value={p.value}
        aria-valuetext={p.text}
        style={{ "--fill": `${fill}%` } as CSSProperties}
        onChange={(e) => p.onChange(Number(e.target.value))}
      />
    </div>
  );
}

const MAX = 40;
const COLS = 8;
/** Feste, unregelmäßige Lage je Umschlag im Haufen (immer gleich, damit Server und Browser übereinstimmen). */
const wobble = (i: number, k: number) => (((i * 73 + k * 41) % 19) / 19 - 0.5) * 2;

function place(i: number, total: number, lost: number) {
  const j = i - (total - lost);
  if (j < 0) return { x: 32 + (i % COLS) * 62, y: 20 + Math.floor(i / COLS) * 46, r: 0, lost: false };
  // von der Mitte nach außen, dann die nächste Lage obendrauf
  const layer = j < 9 ? 0 : j < 17 ? 1 : j < 24 ? 2 : j < 30 ? 3 : j < 35 ? 4 : 5;
  const first = [0, 9, 17, 24, 30, 35][layer];
  const size = [9, 8, 7, 6, 5, 5][layer];
  const n = j - first;
  const side = (n % 2 ? 1 : -1) * Math.ceil(n / 2);
  return { x: 251 + (side - (size % 2 ? 0 : 0.5)) * 50 + wobble(j, 1) * 7, y: 366 - layer * 24 + wobble(j, 2) * 5, r: wobble(j, 3) * 17, lost: true };
}

/** Rechnet nur mit den Zahlen des Besuchers. Beantwortete Anfragen stehen geordnet, die anderen fallen auf den Haufen. */
export function Calculator() {
  const [total, setTotal] = useState(20);
  const [lostRaw, setLost] = useState(6);
  const [rate, setRate] = useState(3);
  const [value, setValue] = useState(1500);
  const lost = Math.min(lostRaw, total);
  const sum = Math.round((lost * rate * value) / 10);
  const shown = useCount(sum);
  // übernimmt das Ergebnis in das Formular am Ende der Seite
  const filled = useRef("");
  const fill = () => {
    const field = document.querySelector<HTMLInputElement>('#anfrage input[name="problem"]');
    // eigener Text des Besuchers bleibt stehen
    if (!field || (field.value && field.value !== filled.current)) return;
    filled.current = `${lost} von ${total} Anfragen im Monat bleiben liegen, etwa ${euro.format(sum)}`;
    field.value = filled.current;
  };

  return (
    <div className="st-calc">
      <div className="st-calc-in">
        <Slider label="Anfragen im Monat" value={total} min={5} max={MAX} step={1} text={String(total)} onChange={setTotal} />
        <Slider label="Davon nicht beantwortet oder nachgefasst" value={lost} min={0} max={total} step={1} text={String(lost)} onChange={setLost} />
        <Slider label="Von 10 Anfragen werden sonst zum Auftrag" value={rate} min={1} max={9} step={1} text={String(rate)} onChange={setRate} />
        <Slider label="Durchschnittlicher Auftragswert" value={value} min={100} max={10000} step={100} text={euro.format(value)} onChange={setValue} />
      </div>
      <div className="st-calc-out">
        <svg viewBox="0 0 560 418" className="st-pile" aria-hidden="true" focusable="false">
          <path className="st-pile-floor" d="M10 409H550" />
          {Array.from({ length: MAX }, (_, i) => {
            const on = i < total;
            const p = place(Math.min(i, total - 1), total, lost);
            return (
              <g key={i} data-lost={p.lost} style={{ transform: `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) rotate(${p.r.toFixed(1)}deg)`, opacity: on ? 1 : 0 }}>
                <rect width="54" height="37" rx="5" />
                <path d="M4 5.500 27 22 50 5.500" />
              </g>
            );
          })}
        </svg>
        <p>
          <strong aria-hidden="true">{euro.format(shown)}</strong>
          <span className="st-sr" aria-live="polite">
            {euro.format(sum)}
          </span>
          <span>{lost === 0 ? "Bei Ihnen bleibt nichts liegen." : "Umsatz im Monat, der möglicherweise liegen bleibt"}</span>
        </p>
        <small>
          {lost} {lost === 1 ? "Anfrage" : "Anfragen"}, davon {rate} von 10 als Auftrag zu je {euro.format(value)}. Ein Richtwert aus Ihren Angaben.
        </small>
        {lost > 0 && (
          <a href="#anfrage" className="st-calc-ask" onClick={fill}>
            Mit diesen Zahlen anfragen
          </a>
        )}
      </div>
    </div>
  );
}
