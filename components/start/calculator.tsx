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
const COLS = 10;
/** Feste, unregelmäßige Lage je Umschlag im Haufen (immer gleich, damit Server und Browser übereinstimmen). */
const wobble = (i: number, k: number) => (((i * 73 + k * 41) % 19) / 19 - 0.5) * 2;
const LAYERS = [9, 8, 7, 6, 5, 5];

/** Platz im Fach: geordnet, von links oben */
const filed = (slot: number) => ({ x: 4 + (slot % COLS) * 56, y: 4 + Math.floor(slot / COLS) * 42, r: 0 });

/** Platz auf dem Haufen: von der Mitte nach außen, dann die nächste Lage obendrauf */
function piled(j: number) {
  let layer = 0;
  let n = j;
  while (n >= LAYERS[layer] && layer < LAYERS.length - 1) n -= LAYERS[layer++];
  const side = (n % 2 ? 1 : -1) * Math.ceil(n / 2);
  return { x: 253 + (side - (LAYERS[layer] % 2 ? 0 : 0.5)) * 50 + wobble(j, 1) * 7, y: 211 - layer * 24 + wobble(j, 2) * 5, r: wobble(j, 3) * 17 };
}

/** Rechnet nur mit den Zahlen des Besuchers. Liegen gebliebene Anfragen lassen sich antippen und wandern dann ins Fach. */
export function Calculator() {
  const [total, setTotal] = useState(20);
  const [lostRaw, setLost] = useState(6);
  const [rate, setRate] = useState(3);
  const [value, setValue] = useState(1500);
  const [back, setBack] = useState(0); // schon nachgefasst
  const lost = Math.min(lostRaw, total);
  const left = lost - back;
  const worth = (n: number) => Math.round((n * rate * value) / 10);
  const shown = useCount(worth(left));
  const backShown = useCount(worth(back));

  // übernimmt das Ergebnis in das Formular am Ende der Seite, eigener Text des Besuchers bleibt stehen
  const filled = useRef("");
  const fill = () => {
    const field = document.querySelector<HTMLInputElement>('#anfrage input[name="problem"]');
    if (!field || (field.value && field.value !== filled.current)) return;
    filled.current = `${lost} von ${total} Anfragen im Monat bleiben liegen, etwa ${euro.format(worth(lost))}`;
    field.value = filled.current;
  };
  const change = (set: (n: number) => void) => (n: number) => {
    set(n);
    setBack(0);
  };
  const follow = () => setBack((b) => Math.min(b + 1, lost));

  return (
    <div className="st-calc">
      <div className="st-calc-in">
        <Slider label="Anfragen im Monat" value={total} min={5} max={MAX} step={1} text={String(total)} onChange={change(setTotal)} />
        <Slider label="Davon nicht beantwortet oder nachgefasst" value={lost} min={0} max={total} step={1} text={String(lost)} onChange={change(setLost)} />
        <Slider label="Von 10 Anfragen werden sonst zum Auftrag" value={rate} min={1} max={9} step={1} text={String(rate)} onChange={change(setRate)} />
        <Slider label="Durchschnittlicher Auftragswert" value={value} min={100} max={10000} step={100} text={euro.format(value)} onChange={change(setValue)} />
      </div>

      <div className="st-calc-out">
        <p className="st-calc-row">
          Beantwortet <b>{total - left}</b>
        </p>
        <svg viewBox="0 0 562 260" className="st-pile" aria-hidden="true" focusable="false">
          <path className="st-pile-floor" d="M4 254H558" />
          {Array.from({ length: MAX }, (_, i) => {
            const j = i - (total - lost); // ab 0: liegen geblieben, die höchste Nummer liegt oben
            const state = i >= total ? "none" : j < 0 ? "done" : j < left ? "lost" : "back";
            const p = state === "none" ? filed(total - 1) : state === "lost" ? piled(j) : filed(state === "done" ? i : total - 1 - j);
            return (
              <g key={i} data-state={state} style={{ transform: `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) rotate(${p.r.toFixed(1)}deg)` }} onClick={state === "lost" ? follow : undefined}>
                <rect width="50" height="35" rx="5" />
                <path d="M4 5.500 25 21 46 5.500" />
              </g>
            );
          })}
        </svg>
        <p className="st-calc-row">
          Liegen geblieben <b>{left}</b>
        </p>

        <div className="st-calc-sum">
          <p>
            <strong aria-hidden="true">{euro.format(shown)}</strong>
            <span className="st-sr" aria-live="polite">
              {euro.format(worth(left))}
            </span>
            <span>{left === 0 ? "Bei Ihnen bleibt nichts liegen." : "Umsatz im Monat, der möglicherweise liegen bleibt"}</span>
          </p>
          <p data-back={back > 0}>
            <strong aria-hidden="true">{euro.format(backShown)}</strong>
            <span className="st-sr" aria-live="polite">
              {euro.format(worth(back))}
            </span>
            <span>durch Nachfassen möglich</span>
          </p>
        </div>

        <div className="st-calc-do">
          {left > 0 ? (
            <button type="button" className="st-btn" onClick={follow}>
              <span>Eine nachfassen</span>
            </button>
          ) : (
            <a href="#anfrage" className="st-btn" onClick={fill}>
              <span>Früh dabei sein</span>
            </a>
          )}
          {back > 0 ? (
            <button type="button" className="st-calc-ask" onClick={() => setBack(0)}>
              Von vorn
            </button>
          ) : (
            lost > 0 && (
              <a href="#anfrage" className="st-calc-ask" onClick={fill}>
                Mit diesen Zahlen anfragen
              </a>
            )
          )}
        </div>
        <small>Richtwert aus Ihren Angaben: {rate} von 10 Anfragen werden zum Auftrag, je {euro.format(value)}.</small>
      </div>
    </div>
  );
}
