"use client";

import { useState, type ReactNode } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { BellRingingIcon } from "@phosphor-icons/react/dist/ssr/BellRinging";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { StarIcon } from "@phosphor-icons/react/dist/ssr/Star";
import { steps } from "@/lib/start";

/* Kleine Beispiel-Ansichten. Betriebe und Zahlen sind erfunden und stehen nur für die Idee. */

function FoundVisual() {
  return (
    <div className="st-sheet st-map">
      <svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice">
        <path d="M-10 120 130 70 210 96 410 20M90-10 130 70 104 190M210 96 250 190M210 96 300-10M-10 40 104 24M250 150 410 110" />
      </svg>
      <span className="st-pin">
        <MapPinIcon size={34} weight="fill" />
      </span>
      <div className="st-map-card">
        <b>Ihr Betrieb</b>
        <span className="st-stars">
          {[0, 1, 2, 3, 4].map((i) => (
            <StarIcon key={i} size={15} weight="fill" />
          ))}
        </span>
        <span>1,2 km entfernt, jetzt geöffnet</span>
      </div>
    </div>
  );
}

function CaptureVisual() {
  return (
    <div className="st-capture">
      <div className="st-sheet st-webform">
        <b>Anfrage auf Ihrer Website</b>
        <span>Name</span>
        <i>Jana Beispiel</i>
        <span>Worum geht es?</span>
        <i>Bad im Altbau sanieren</i>
      </div>
      <div className="st-sheet st-entry">
        <small>Neuer Lead</small>
        <b>Jana Beispiel</b>
        <span>Badsanierung, über die Website</span>
      </div>
    </div>
  );
}

function OfferVisual() {
  const row = ["Neu", "Kontakt", "Angebot", "Auftrag"];
  return (
    <div className="st-sheet st-lead-card">
      <div className="st-lead-top">
        <span className="st-avatar">JB</span>
        <span>
          <b>Badsanierung</b>
          Jana Beispiel
        </span>
      </div>
      <div className="st-stagebar">
        {row.map((r, i) => (
          <span key={r} data-on={i <= 2}>
            {r}
          </span>
        ))}
      </div>
      <dl>
        <dt>Zuständig</dt>
        <dd>Tom aus dem Büro</dd>
        <dt>Angebot</dt>
        <dd>8.400 €</dd>
      </dl>
    </div>
  );
}

function RemindVisual() {
  return (
    <div className="st-remind">
      <div className="st-sheet st-remind-back" />
      <div className="st-sheet st-remind-back" />
      <div className="st-sheet st-remind-card">
        <span className="st-bell">
          <BellRingingIcon size={24} weight="fill" />
        </span>
        <span>
          <b>Angebot seit 5 Tagen offen</b>
          Badsanierung, Jana Beispiel
        </span>
        <em>
          Jetzt nachfassen <ArrowRightIcon size={15} weight="bold" />
        </em>
      </div>
    </div>
  );
}

function InsightVisual() {
  const rows = [
    { from: "Empfehlung", all: 58, won: 40 },
    { from: "Google", all: 92, won: 36 },
    { from: "Website", all: 70, won: 24 },
    { from: "Instagram", all: 44, won: 7 },
  ];
  return (
    <div className="st-sheet st-insight">
      <p>
        <span data-k="all">Anfragen</span>
        <span data-k="won">Aufträge</span>
      </p>
      {rows.map((r) => (
        <div key={r.from}>
          <span>{r.from}</span>
          <i style={{ width: `${r.all}%` }}>
            <u style={{ width: `${(r.won / r.all) * 100}%` }} />
          </i>
        </div>
      ))}
    </div>
  );
}

const visuals: ReactNode[] = [<FoundVisual key="1" />, <CaptureVisual key="2" />, <OfferVisual key="3" />, <RemindVisual key="4" />, <InsightVisual key="5" />];

/** Fünf Schritte zum Durchklicken: links die Liste, rechts das Bild zum gewählten Schritt. */
export function Steps() {
  const [open, setOpen] = useState(0);
  return (
    <ol className="st-steps">
      {steps.map((s, i) => (
        <li key={s.id} data-open={i === open}>
          <h3>
            <button type="button" aria-expanded={i === open} aria-controls={`schritt-${s.id}`} onClick={() => setOpen(i)}>
              {s.title}
            </button>
          </h3>
          <div id={`schritt-${s.id}`} hidden={i !== open}>
            <p>{s.text}</p>
            <div className="st-step-art" aria-hidden="true">
              {visuals[i]}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
