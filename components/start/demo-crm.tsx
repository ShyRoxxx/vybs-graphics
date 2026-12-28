"use client";

import { useState, type DragEvent } from "react";
import { flushSync } from "react-dom";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { BellRingingIcon } from "@phosphor-icons/react/dist/ssr/BellRinging";
import { BriefcaseIcon } from "@phosphor-icons/react/dist/ssr/Briefcase";
import { ChartBarIcon } from "@phosphor-icons/react/dist/ssr/ChartBar";
import { ChecksIcon } from "@phosphor-icons/react/dist/ssr/Checks";
import { TrayIcon } from "@phosphor-icons/react/dist/ssr/Tray";
import { UsersIcon } from "@phosphor-icons/react/dist/ssr/Users";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { reduced, useCount } from "@/components/start/hooks";

const columns = ["Neu", "Kontakt", "Angebot", "Auftrag"] as const;
const LAST = columns.length - 1;
const start = [
  { id: 1, job: "Büro-Umzug", who: "Kanzlei Muster", value: 3200, at: 0 },
  { id: 2, job: "Gartenpflege", who: "Familie Beispiel", value: 1150, at: 0 },
  { id: 3, job: "Heizung warten", who: "Café am Markt", value: 640, at: 1 },
  { id: 4, job: "Badsanierung", who: "Jana Beispiel", value: 8400, at: 2, waits: "5 Tage offen" },
  { id: 5, job: "Dachfenster", who: "Herr Muster", value: 2900, at: 3 },
];
const side = [
  { label: "Anfragen", Icon: TrayIcon, on: true },
  { label: "Kunden", Icon: UsersIcon, on: false },
  { label: "Angebote", Icon: BriefcaseIcon, on: false },
  { label: "Aufgaben", Icon: ChecksIcon, on: false },
  { label: "Auswertung", Icon: ChartBarIcon, on: false },
];
const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export function CrmDemo() {
  const [leads, setLeads] = useState(start);
  const [tab, setTab] = useState(0); // nur am Handy: welche Spalte zu sehen ist
  const [over, setOver] = useState<number | null>(null);
  const won = leads.filter((l) => l.at === LAST).reduce((s, l) => s + l.value, 0);
  const open = leads.filter((l) => l.at < LAST).reduce((s, l) => s + l.value, 0);
  const wonShown = useCount(won);
  const openShown = useCount(open);

  // Die Karten gleiten per View Transition in die neue Spalte; ohne Unterstützung springen sie einfach um.
  const change = (next: typeof start) => {
    if (!document.startViewTransition || reduced()) return setLeads(next);
    document.startViewTransition(() => flushSync(() => setLeads(next)));
  };
  const move = (id: number, at: number) => {
    change(leads.map((l) => (l.id === id ? { ...l, at } : l)));
  };
  const drop = (e: DragEvent, at: number) => {
    e.preventDefault();
    setOver(null);
    const id = Number(e.dataTransfer.getData("text/plain"));
    if (id) move(id, at);
  };

  return (
    <div className="st-app">
      <div className="st-app-side" aria-hidden="true">
        <b>PRESENCEO</b>
        {side.map(({ label, Icon, on }) => (
          <span key={label} data-on={on}>
            <Icon size={18} weight="bold" /> {label}
          </span>
        ))}
      </div>
      <div className="st-crm">
      <div className="st-crm-sum">
        <p>
          <strong>{euro.format(openShown)}</strong> noch offen
        </p>
        <p data-won="true">
          <strong>{euro.format(wonShown)}</strong> gewonnen
        </p>
        <button type="button" onClick={() => change(start)}>
          Von vorn
        </button>
      </div>
      <div className="st-crm-tabs" role="group" aria-label="Stand der Anfragen">
        {columns.map((c, i) => (
          <button key={c} type="button" aria-pressed={tab === i} onClick={() => setTab(i)}>
            {c} <span>{leads.filter((l) => l.at === i).length}</span>
          </button>
        ))}
      </div>
      <div className="st-crm-board">
        {columns.map((c, i) => {
          const mine = leads.filter((l) => l.at === i);
          return (
            <section
              key={c}
              aria-label={c}
              data-tab={tab === i}
              data-over={over === i}
              data-won={i === LAST}
              onDragOver={(e) => {
                e.preventDefault();
                setOver(i);
              }}
              onDragLeave={() => setOver(null)}
              onDrop={(e) => drop(e, i)}
            >
              <h3>
                {c} <span>{mine.length}</span>
              </h3>
              {mine.map((l) => (
                <article
                  key={l.id}
                  draggable
                  style={{ viewTransitionName: `lead-${l.id}` }}
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/plain", String(l.id));
                    e.dataTransfer.effectAllowed = "move";
                  }}
                >
                  <b>{l.job}</b>
                  <span>{l.who}</span>
                  <span className="st-crm-val">{euro.format(l.value)}</span>
                  {l.waits && i < LAST && (
                    <span className="st-crm-wait">
                      <BellRingingIcon size={16} weight="fill" aria-hidden /> {l.waits}
                    </span>
                  )}
                  {i < LAST ? (
                    <button type="button" onClick={() => move(l.id, i + 1)} aria-label={`${l.job} weiter zu ${columns[i + 1]}`}>
                      <ArrowRightIcon size={18} weight="bold" aria-hidden />
                    </button>
                  ) : (
                    <span className="st-crm-done" aria-hidden="true">
                      <CheckIcon size={18} weight="bold" />
                    </span>
                  )}
                </article>
              ))}
              {mine.length === 0 && <p>Gerade nichts hier.</p>}
            </section>
          );
        })}
      </div>
      </div>
    </div>
  );
}
