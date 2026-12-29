"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { Mark } from "@/components/start/mark";
import { callInstead, readInquiry, type InquiryErrors, type InquiryField } from "@/lib/inquiry";
import { modules, type ModuleId } from "@/lib/start";

type State = "idle" | "sending" | "sent";

/** Verschickt das Formular ohne Seitenwechsel. Ohne JavaScript sendet der Browser es ganz normal ab. */
function useInquiry() {
  const form = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<InquiryErrors>({});
  const opened = useRef(0);

  useEffect(() => {
    opened.current = Date.now();
    form.current?.setAttribute("novalidate", ""); // eigene Hinweise statt der Blasen des Browsers
  }, []);

  const fail = (text: string, found: InquiryErrors = {}) => {
    setState("idle");
    setMessage(text);
    setErrors(found);
    const first = Array.from(form.current?.elements ?? []).find((el) => (el as HTMLInputElement).name in found);
    (first as HTMLElement | undefined)?.focus();
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === "sending") return;
    const data = new FormData(event.currentTarget);
    const found = readInquiry(data).errors;
    if (Object.keys(found).length) return fail("Bitte prüfen Sie die markierten Angaben.", found);
    data.set("dauer", String(Math.round((Date.now() - opened.current) / 1000)));
    setState("sending");
    setMessage("");
    setErrors({});
    try {
      const res = await fetch("/api/anfrage", { method: "POST", body: data, headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20_000) });
      if (res.ok) return setState("sent");
      const body: { message?: string; errors?: InquiryErrors } = await res.json().catch(() => ({}));
      fail(body.message ?? `Ihre Nachricht konnte gerade nicht verschickt werden. ${callInstead}`, body.errors);
    } catch (e) {
      if (e instanceof DOMException && e.name === "TimeoutError") return fail(`Es kam keine Antwort. Vielleicht ist Ihre Nachricht trotzdem angekommen. ${callInstead}`);
      fail(`Keine Verbindung. Ihre Eingaben sind noch da, bitte versuchen Sie es gleich noch einmal. ${callInstead}`);
    }
  };

  return { form, state, message, errors, submit };
}

/** Beschriftung, Feld und Hinweis gehören zusammen. */
function Field({ name, label, error, children }: { name: InquiryField; label: ReactNode; error?: string; children: (p: { id: string; name: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode }) {
  const id = useId();
  return (
    <div className="st-field">
      <label htmlFor={id}>{label}</label>
      {children({ id, name, "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${id}-f` : undefined })}
      {error && (
        <p id={`${id}-f`} className="st-err">
          {error}
        </p>
      )}
    </div>
  );
}

/** Für Menschen unsichtbar. Wer es ausfüllt, ist fast immer ein Programm. */
const Trap = () => (
  <div className="st-sr" aria-hidden="true">
    <label>
      Bitte leer lassen
      <input name="webseite" tabIndex={-1} autoComplete="off" />
    </label>
  </div>
);

const PrivacyNote = () => (
  <>
    Wie ich mit Ihren Angaben umgehe, steht in der <Link href="/datenschutz">Datenschutzerklärung</Link>.
  </>
);

function Sent() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => box.current?.focus(), []);
  return (
    <div className="st-sent" ref={box} tabIndex={-1} role="status">
      <b>Ihre Nachricht ist angekommen.</b>
      <p>Danke. Ich lese sie und antworte Ihnen per E-Mail.</p>
      <p>Ihr Phillip Franke</p>
    </div>
  );
}

/** Kurze Anfrage mit einer Frage. */
export function Ask({ topic = "CRM", question, example }: { topic?: ModuleId; question: string; example: string }) {
  const { form, state, message, errors, submit } = useInquiry();
  if (state === "sent") return <Sent />;

  return (
    <form ref={form} className="st-ask" action="/api/anfrage" method="post" onSubmit={submit}>
      <input type="hidden" name="art" value="kurz" />
      <input type="hidden" name="thema" value={topic} />
      <Trap />
      <Field name="problem" label={question} error={errors.problem}>
        {(p) => <input {...p} maxLength={500} placeholder={example} autoComplete="off" />}
      </Field>
      <div className="st-ask-row">
        <Field name="email" label="Ihre E-Mail-Adresse" error={errors.email}>
          {(p) => <input {...p} type="email" required maxLength={200} autoComplete="email" spellCheck={false} />}
        </Field>
        <button type="submit" className="st-btn" aria-disabled={state === "sending"}>
          <span>{state === "sending" ? "Wird gesendet …" : "Früh dabei sein"}</span>
        </button>
      </div>
      <p role="alert" className="st-err">
        {message}
      </p>
      <p>
        Unverbindlich, ich antworte Ihnen persönlich. <PrivacyNote />
      </p>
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

/** Umschlag, der sich nach dem Absenden schließt. */
function SentLetter() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    box.current?.focus({ preventScroll: true });
    box.current?.scrollIntoView({ block: "nearest" });
  }, []);
  return (
    <div className="st-posted" ref={box} tabIndex={-1} role="status">
      <svg viewBox="0 0 320 250" aria-hidden="true" focusable="false">
        <path className="st-posted-back" d="M10 100H310V240H10Z" />
        <g className="st-posted-paper">
          <rect x="28" y="106" width="264" height="126" rx="4" />
          <path d="M48 130H168M48 150H272M48 170H240" />
        </g>
        <path className="st-posted-front" d="M10 100 160 186 310 100V232a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8Z" />
        <path className="st-posted-flap" d="M10 100H310L166 184a12 12 0 0 1-12 0Z" />
      </svg>
      <b>Ihre Nachricht ist angekommen.</b>
      <p>Danke. Ich lese sie und antworte Ihnen per E-Mail.</p>
      <p>Ihr Phillip Franke</p>
    </div>
  );
}

/** Ausführliche Anfrage auf /kontakt, gestaltet als Brief in einem Umschlag. */
export function ContactForm() {
  const { form, state, message, errors, submit } = useInquiry();
  if (state === "sent") return <SentLetter />;

  return (
    <form ref={form} className="st-letter" action="/api/anfrage" method="post" onSubmit={submit}>
      <input type="hidden" name="art" value="kontakt" />
      <Trap />
      <div className="st-paper">
        <div className="st-stamp" aria-hidden="true">
          <Mark />
        </div>
        <p className="st-greet">Guten Tag Herr Franke,</p>
        <fieldset>
          <legend>ich interessiere mich für</legend>
          <div className="st-pick st-topics">
            {modules.map(({ id, short }) => (
              <label key={id}>
                <input type="checkbox" name="thema" value={id} />
                <span>
                  <b>{id}</b>
                  {short}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <Field name="nachricht" label="Das läuft bei uns nicht gut" error={errors.nachricht}>
          {(p) => <textarea {...p} rows={4} required maxLength={4000} placeholder="z.&nbsp;B. Angebote bleiben liegen, weil keiner nachfragt" />}
        </Field>
        <p className="st-greet">Viele Grüße</p>
        <div className="st-fields">
          <Field name="name" label="Name" error={errors.name}>
            {(p) => <input {...p} required maxLength={120} autoComplete="name" />}
          </Field>
          <Field name="email" label="E-Mail" error={errors.email}>
            {(p) => <input {...p} type="email" required maxLength={200} autoComplete="email" spellCheck={false} />}
          </Field>
          <Field name="betrieb" label="Betrieb (freiwillig)" error={errors.betrieb}>
            {(p) => <input {...p} maxLength={160} autoComplete="organization" />}
          </Field>
          <Field name="telefon" label="Telefon (freiwillig)" error={errors.telefon}>
            {(p) => <input {...p} type="tel" maxLength={40} autoComplete="tel" />}
          </Field>
        </div>
      </div>
      <div className="st-pocket st-blue">
        <button type="submit" className="st-btn" aria-disabled={state === "sending"}>
          <span>{state === "sending" ? "Wird gesendet …" : "Nachricht senden"}</span>
        </button>
        <p role="alert" className="st-err">
          {message}
        </p>
        <p className="st-note">
          Name, E-Mail und Nachricht brauche ich, um zu antworten. <PrivacyNote />
        </p>
      </div>
    </form>
  );
}
