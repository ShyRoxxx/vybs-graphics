"use client";

import { useId, useState, type CSSProperties } from "react";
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

/** Rechnet nur mit den Zahlen des Besuchers, ohne eigene Erfolgswerte. */
export function Calculator() {
  const [total, setTotal] = useState(20);
  const [lostRaw, setLost] = useState(6);
  const [rate, setRate] = useState(3);
  const [value, setValue] = useState(1500);
  const lost = Math.min(lostRaw, total);
  const sum = Math.round((lost * rate * value) / 10);
  const shown = useCount(sum);

  return (
    <div className="st-calc">
      <div className="st-calc-in">
        <Slider label="Anfragen im Monat" value={total} min={5} max={60} step={1} text={String(total)} onChange={setTotal} />
        <Slider label="Davon bleiben ohne Antwort oder Nachfassen" value={lost} min={0} max={total} step={1} text={String(lost)} onChange={setLost} />
        <Slider label="So viele von 10 Anfragen werden sonst ein Auftrag" value={rate} min={1} max={9} step={1} text={`${rate} von 10`} onChange={setRate} />
        <Slider label="So viel bringt dir ein Auftrag" value={value} min={100} max={10000} step={100} text={euro.format(value)} onChange={setValue} />
      </div>
      <div className="st-calc-out">
        <p>
          <strong aria-hidden="true">{euro.format(shown)}</strong>
          <span className="st-sr" aria-live="polite">
            {euro.format(sum)}
          </span>
          <span>im Monat stecken in Anfragen, um die sich keiner mehr kümmert.</span>
        </p>
        <div className="st-dots" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <i key={i} data-lost={i >= total - lost} />
          ))}
        </div>
        <small>Gerechnet mit deinen Zahlen. Ein Versprechen ist das nicht.</small>
      </div>
    </div>
  );
}
