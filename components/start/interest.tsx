"use client";

import { createContext, useContext, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { site } from "@/lib/site";
import { modules, type ModuleId } from "@/lib/start";

/* Die Auswahl bei den Bausteinen landet unten in der Anfrage. */
const Interest = createContext<{ chosen: ModuleId[]; toggle: (id: ModuleId) => void }>({ chosen: [], toggle: () => {} });

export function InterestProvider({ children }: { children: ReactNode }) {
  const [chosen, setChosen] = useState<ModuleId[]>(["CRM"]);
  const toggle = (id: ModuleId) =>
    setChosen((c) => modules.map((m) => m.id).filter((m) => (m === id ? !c.includes(m) : c.includes(m))));
  return <Interest.Provider value={{ chosen, toggle }}>{children}</Interest.Provider>;
}

const list = (ids: string[]) => (ids.length < 2 ? ids.join("") : `${ids.slice(0, -1).join(", ")} und ${ids[ids.length - 1]}`);

export function ModulePicker() {
  const { chosen, toggle } = useContext(Interest);
  return (
    <>
      <div className="st-mods" role="group" aria-label="Bausteine auswählen">
        {modules.map((m) => {
          const on = chosen.includes(m.id);
          return (
            <div key={m.id} className="st-mod-row">
            <button type="button" className="st-mod" aria-pressed={on} onClick={() => toggle(m.id)}>
              <span className="st-mod-check" aria-hidden="true">
                <CheckIcon size={18} weight="bold" />
              </span>
              <span className="st-mod-name">{m.id}</span>
              <span className="st-mod-what">{m.what}</span>
              <span className="st-mod-points">
                {m.points.map((p) => (
                  <span key={p}>{p}</span>
                ))}
              </span>
            </button>
            <Link href={`/bausteine/${m.id.toLowerCase()}`} className="st-mod-link">
              Ansehen<span className="st-sr">: {m.id}</span>
              <ArrowRightIcon size={18} weight="bold" aria-hidden />
            </Link>
            </div>
          );
        })}
      </div>
      <div className="st-mods-end">
        <p aria-live="polite">
          {chosen.length === 0
            ? "Tipp an, was dich interessiert."
            : chosen.length === modules.length
              ? "Du hast alle vier gewählt. Sie sollen sich wie eine einzige Software bedienen lassen."
              : `Du interessierst dich für ${list(chosen)}.`}
        </p>
        <a href="#anfrage" className="st-btn">
          <span>Mit dieser Auswahl melden</span>
        </a>
      </div>
    </>
  );
}

const openMail = (subject: string, lines: string[]) => {
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
};

/** Eine Frage statt eines langen Formulars; öffnet wie bisher das E-Mail-Programm des Besuchers. */
export function Ask() {
  const { chosen } = useContext(Interest);
  const [pain, setPain] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    openMail("PRESENCEO: früh dabei sein", [
      `Hallo ${site.ownerFirstName},`,
      "",
      "ich möchte bei PRESENCEO früh dabei sein.",
      "",
      `Das kostet uns gerade am meisten Zeit oder Kunden: ${pain.trim() || "besprechen wir am besten direkt"}`,
      `Diese Bausteine interessieren mich: ${chosen.length ? list(chosen) : "noch offen"}`,
      "",
      "Mein Betrieb:",
      "So erreichst du mich am besten:",
    ]);
    setSent(true);
  };

  return (
    <form className="st-ask" onSubmit={submit}>
      <label htmlFor="problem">Was kostet dich gerade am meisten Zeit oder Kunden?</label>
      <div>
        <input id="problem" name="problem" value={pain} onChange={(e) => setPain(e.target.value)} placeholder="z. B. Angebote, auf die keiner antwortet" autoComplete="off" />
        <button type="submit" className="st-btn st-btn-light">
          <span>Früh dabei sein</span>
        </button>
      </div>
      <p role="status">
        {sent ? "Dein E-Mail-Programm sollte sich geöffnet haben. Schick die Nachricht dort noch ab." : "Öffnet dein E-Mail-Programm mit einer fertigen Nachricht."}
      </p>
    </form>
  );
}

/** Ausführliche Anfrage auf /kontakt. Verschickt wird aus dem E-Mail-Programm des Besuchers. */
export function ContactForm() {
  const { chosen, toggle } = useContext(Interest);
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    openMail(`PRESENCEO: ${get("betrieb") || get("name")}`, [
      `Hallo ${site.ownerFirstName},`,
      "",
      get("nachricht"),
      "",
      `Interesse an: ${chosen.length ? list(chosen) : "noch offen"}`,
      "",
      get("name"),
      get("betrieb"),
    ]);
    setSent(true);
  };

  return (
    <form className="st-form-big" onSubmit={submit}>
      <fieldset>
        <legend>Was interessiert dich?</legend>
        <div className="st-pick">
          {modules.map((m) => (
            <button key={m.id} type="button" aria-pressed={chosen.includes(m.id)} onClick={() => toggle(m.id)}>
              {m.id}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="st-fields">
        <p>
          <label htmlFor="k-name">Dein Name</label>
          <input id="k-name" name="name" required autoComplete="name" />
        </p>
        <p>
          <label htmlFor="k-betrieb">Dein Betrieb</label>
          <input id="k-betrieb" name="betrieb" autoComplete="organization" />
        </p>
      </div>
      <p>
        <label htmlFor="k-text">Was läuft bei dir gerade nicht rund?</label>
        <textarea id="k-text" name="nachricht" rows={5} required />
      </p>
      <button type="submit" className="st-btn">
        <span>E-Mail vorbereiten</span>
      </button>
      <p role="status" className="st-form-note">
        {sent ? "Dein E-Mail-Programm sollte sich geöffnet haben. Schick die Nachricht dort noch ab." : "Öffnet dein E-Mail-Programm mit einer fertigen Nachricht. Hier wird nichts gespeichert."}
      </p>
    </form>
  );
}
