"use client";

import { useEffect, useState } from "react";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { PlayIcon } from "@phosphor-icons/react/dist/ssr/Play";

const triggers = ["Anfrage über die Website", "Verpasster Anruf", "Angebot angenommen"] as const;
const actions = [
  { id: "lead", label: "Als Lead anlegen", done: "Jana Beispiel ist im System." },
  { id: "danke", label: "Bestätigung schicken", done: "Jana weiß, dass du dich meldest." },
  { id: "team", label: "An Mitarbeiter geben", done: "Tom hat eine neue Aufgabe." },
  { id: "erinnern", label: "Nach 3 Tagen erinnern", done: "Erinnerung für Tom steht." },
  { id: "chef", label: "Dich informieren", done: "Du hast eine kurze Nachricht bekommen." },
] as const;

export function FlowDemo() {
  const [trigger, setTrigger] = useState<string>(triggers[0]);
  const [on, setOn] = useState<string[]>(["lead", "danke", "team"]);
  const [step, setStep] = useState(-1); // -1 = wartet, sonst letzter erledigter Schritt
  const chosen = actions.filter((a) => on.includes(a.id));
  const running = step >= 0 && step < chosen.length;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setStep((s) => s + 1), 750);
    return () => window.clearTimeout(t);
  }, [running, step]);

  return (
    <div className="st-flowdemo">
      <div className="st-flow-set">
        <fieldset>
          <legend>Wenn das passiert</legend>
          <div className="st-pick">
            {triggers.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={t === trigger}
                onClick={() => {
                  setTrigger(t);
                  setStep(-1);
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Dann soll das passieren</legend>
          <div className="st-pick">
            {actions.map((a) => (
              <button
                key={a.id}
                type="button"
                aria-pressed={on.includes(a.id)}
                onClick={() => {
                  setOn((o) => (o.includes(a.id) ? o.filter((x) => x !== a.id) : [...o, a.id]));
                  setStep(-1);
                }}
              >
                {a.label}
              </button>
            ))}
          </div>
        </fieldset>
        <button type="button" className="st-btn" disabled={running || chosen.length === 0} onClick={() => setStep(0)}>
          <span className="st-btn-ico">
            <PlayIcon size={16} weight="fill" aria-hidden /> {running ? "Läuft" : "Testlauf starten"}
          </span>
        </button>
      </div>
      <div className="st-pipe">
        <ol>
          <li data-state={step >= 0 ? "done" : "idle"}>
            <i aria-hidden="true" />
            <div>
              <b>{trigger}</b>
              <span>{step >= 0 ? "Jana Beispiel, Badsanierung" : "Wartet auf den Start"}</span>
            </div>
          </li>
          {chosen.map((a, i) => (
            <li key={a.id} data-state={step > i ? "done" : step === i ? "now" : "idle"}>
              <i aria-hidden="true">{step > i && <CheckIcon size={16} weight="bold" />}</i>
              <div>
                <b>{a.label}</b>
                <span>{step > i ? a.done : step === i ? "Läuft gerade" : "Kommt danach"}</span>
              </div>
            </li>
          ))}
        </ol>
        <p role="status">
          {chosen.length === 0
            ? "Wähl links mindestens einen Schritt aus."
            : step >= chosen.length
              ? `Fertig. ${chosen.length === 1 ? "Ein Handgriff" : `${chosen.length} Handgriffe`}, um die du dich nicht kümmern musstest.`
              : ""}
        </p>
      </div>
    </div>
  );
}
