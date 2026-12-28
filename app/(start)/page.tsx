import type { Metadata } from "next";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr/ArrowDown";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { Assembly } from "@/components/start/assembly";
import { Calculator } from "@/components/start/calculator";
import { Conveyor } from "@/components/start/conveyor";
import { ModulePicker } from "@/components/start/interest";
import { End } from "@/components/start/end";
import { InView } from "@/components/start/in-view";
import { Mark } from "@/components/start/mark";
import { Steps } from "@/components/start/steps";
import { stages, startFaq } from "@/lib/start";

export const metadata: Metadata = {
  title: { absolute: "PRESENCEO: Software für Leads, Vertrieb und Nachfassen" },
  description: "PRESENCEO wird die Software für kleine und mittlere Unternehmen, mit der aus Anfragen Aufträge werden. Zuerst kommt das CRM.",
  openGraph: { title: "PRESENCEO", description: "Aus Anfragen werden Aufträge.", siteName: "PRESENCEO", type: "website", locale: "de_DE" },
};

export default function StartPage() {
  return (
    <>
      <section className="st-hero st-wrap">
        <div className="st-hero-text">
          <h1>Aus Anfragen werden Aufträge.</h1>
          <p>PRESENCEO wird die Software für kleine und mittlere Unternehmen, die neue Kunden gewinnen und keine Anfrage mehr verlieren wollen.</p>
          <div className="st-actions">
            <a href="#anfrage" className="st-btn">
              <span>Früh dabei sein</span>
            </a>
            <a href="#ablauf" className="st-link">
              So soll es laufen <ArrowDownIcon size={18} weight="bold" aria-hidden />
            </a>
          </div>
          <p className="st-status">Gerade in Planung. Zuerst kommt das CRM.</p>
        </div>
        <Conveyor />
      </section>

      <section id="ablauf" className="st-flow st-wrap" aria-labelledby="ablauf-t">
        <h2 id="ablauf-t">Von der Suche bis zum Auftrag, ohne dass etwas liegen bleibt</h2>
        <Steps />
      </section>

      <Assembly />

      <section id="bausteine" className="st-section st-wrap" aria-labelledby="bausteine-t">
        <div className="st-lead">
          <h2 id="bausteine-t">Nimm, was du brauchst.</h2>
          <p>Jeder soll für sich funktionieren und mit den anderen zusammenspielen. Tipp an, was dich interessiert.</p>
        </div>
        <ModulePicker />
      </section>

      <section id="rechner" className="st-section st-wrap" aria-labelledby="rechner-t">
        <div className="st-lead">
          <h2 id="rechner-t">Was bleibt bei dir liegen?</h2>
          <p>Stell deine Zahlen ein und sieh nach, ob sich Nachfassen für dich lohnt.</p>
        </div>
        <Calculator />
      </section>

      <section id="stand" className="st-stages" aria-labelledby="stand-t">
        <InView className="st-stages-mark">
          <Mark draw sweep />
        </InView>
        <div className="st-wrap">
          <h2 id="stand-t">Es fängt mit dem CRM an. Der Rest baut darauf auf.</h2>
          <ol>
            {stages.map((s) => (
              <li key={s.when}>
                <span>{s.when}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="fragen" className="st-section st-wrap st-faq" aria-labelledby="fragen-t">
        <h2 id="fragen-t">Gut zu wissen</h2>
        <div>
          {startFaq.map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <PlusIcon size={20} weight="bold" aria-hidden />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <End title="Sag mir, was dein CRM können muss." text="Ich bin Phillip und plane PRESENCEO gerade. Wer sich jetzt meldet, redet mit." />
    </>
  );
}
