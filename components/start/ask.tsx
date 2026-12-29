"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { modules, type ModuleId } from "@/lib/start";

const openMail = (subject: string, lines: string[]) => {
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
};
const sentText = "Ihr E-Mail-Programm sollte sich geöffnet haben. Bitte schicken Sie die Nachricht dort noch ab.";

/** Kurze Anfrage mit einer Frage. Verschickt wird aus dem E-Mail-Programm des Besuchers. */
export function Ask({ topic = "CRM" }: { topic?: ModuleId }) {
  const id = useId();
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    openMail(`PRESENCEO ${topic}: früh dabei sein`, [
      "Guten Tag Herr Franke,",
      "",
      `ich interessiere mich für ${topic === "CRM" ? "das CRM" : topic} und möchte Bescheid bekommen, sobald es losgeht.`,
      ...(text.trim() ? ["", `Das stört mich im Moment am meisten: ${text.trim()}`] : []),
      "",
      "Mein Name:",
      "Mein Betrieb:",
    ]);
    setSent(true);
  };

  return (
    <form className="st-ask" onSubmit={submit}>
      <label htmlFor={id}>Was stört Sie bei Ihren Anfragen am meisten?</label>
      <div>
        <input id={id} name="problem" value={text} onChange={(e) => setText(e.target.value)} placeholder="z. B. offene Angebote" autoComplete="off" />
        <button type="submit" className="st-btn">
          <span>Früh dabei sein</span>
        </button>
      </div>
      <p role="status">{sent ? sentText : "Öffnet Ihr E-Mail-Programm. Unverbindlich, Phillip Franke antwortet Ihnen persönlich."}</p>
    </form>
  );
}

/** Auf dem Handy bleibt der Knopf unten erreichbar, solange kein Formular zu sehen ist. */
export function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const seen = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setShow(seen.size === 0 && window.scrollY > 200);
    });
    document.querySelectorAll(".st-ask, .st-mhero, .st-hero, .st-footer").forEach((f) => io.observe(f));
    return () => io.disconnect();
  }, []);
  return (
    <div className="st-sticky" data-show={show} inert={!show}>
      <a href="#anfrage" className="st-btn">
        <span>Früh dabei sein</span>
      </a>
    </div>
  );
}

/** Ausführliche Anfrage auf /kontakt. */
export function ContactForm() {
  const [chosen, setChosen] = useState<ModuleId[]>(["CRM"]);
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    openMail(`PRESENCEO: ${get("betrieb") || get("name")}`, [
      "Guten Tag Herr Franke,",
      "",
      get("nachricht"),
      "",
      `Interesse an: ${chosen.join(", ") || "noch offen"}`,
      "",
      get("name"),
      get("betrieb"),
    ]);
    setSent(true);
  };

  return (
    <form className="st-form" onSubmit={submit}>
      <fieldset>
        <legend>Was interessiert Sie?</legend>
        <div className="st-pick">
          {modules.map(({ id }) => (
            <button key={id} type="button" aria-pressed={chosen.includes(id)} onClick={() => setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))}>
              {id}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="st-fields">
        <p>
          <label htmlFor="k-name">Name</label>
          <input id="k-name" name="name" required autoComplete="name" />
        </p>
        <p>
          <label htmlFor="k-betrieb">Betrieb</label>
          <input id="k-betrieb" name="betrieb" autoComplete="organization" />
        </p>
      </div>
      <p>
        <label htmlFor="k-text">Nachricht</label>
        <textarea id="k-text" name="nachricht" rows={5} required />
      </p>
      <button type="submit" className="st-btn">
        <span>E-Mail vorbereiten</span>
      </button>
      <p role="status" className="st-note">
        {sent ? sentText : "Öffnet Ihr E-Mail-Programm mit der fertigen Nachricht."}
      </p>
    </form>
  );
}
