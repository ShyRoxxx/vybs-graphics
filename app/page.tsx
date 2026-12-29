import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { Calculator } from "@/components/start/calculator";
import { CrmDemo } from "@/components/start/demo-crm";
import { Steps } from "@/components/start/steps";
import { End } from "@/components/start/end";
import { HeroMark } from "@/components/start/mark";
import { faq, modules } from "@/lib/start";

export default function HomePage() {
  return (
    <>
      <section className="st-wrap st-hero">
        <div>
          <h1>Aus Anfragen werden Aufträge.</h1>
          <p className="st-lead">PRESENCEO wird ein CRM für kleine und mittlere Betriebe. Es sammelt Ihre Anfragen, erinnert Sie an offene Angebote und zeigt, woher Ihre Aufträge kommen.</p>
          <p className="st-actions">
            <a href="#anfrage" className="st-btn">
              <span>Früh dabei sein</span>
            </a>
            <span>Gerade in Planung</span>
          </p>
        </div>
        <HeroMark />
      </section>

      <section className="st-wrap" aria-labelledby="demo-t">
        <div className="st-head">
          <h2 id="demo-t">So soll das CRM aussehen</h2>
          <p>Beispiel mit erfundenen Kunden. Mit den Pfeilen schieben Sie eine Anfrage weiter.</p>
        </div>
        <CrmDemo />
      </section>

      <section className="st-wrap st-section" aria-labelledby="ablauf-t">
        <div className="st-head">
          <h2 id="ablauf-t">Von der Suche bis zum Auftrag</h2>
        </div>
        <Steps />
      </section>

      <section className="st-stages st-blue" aria-labelledby="teile-t">
        <div className="st-wrap">
          <h2 id="teile-t">Zuerst kommt das CRM, danach drei Erweiterungen</h2>
          <p className="st-lead">Jeder Teil soll einzeln und monatlich buchbar sein.</p>
          <ul>
            {modules.map((m) => (
              <li key={m.id}>
                <Link href={`/bausteine/${m.slug}`}>
                  <small>{m.when}</small>
                  <b>{m.id}</b>
                  <span>{m.line}</span>
                  <ArrowRightIcon size={20} weight="bold" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="st-wrap st-section" aria-labelledby="rechner-t">
        <div className="st-head">
          <h2 id="rechner-t">Was bleibt bei Ihnen liegen?</h2>
          <p>Stellen Sie Ihre Zahlen ein. Jeder Umschlag ist eine Anfrage.</p>
        </div>
        <Calculator />
      </section>

      <End>
        <div id="fragen" className="st-faq">
          <h2>Häufige Fragen</h2>
          {faq.map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <PlusIcon size={18} weight="bold" aria-hidden />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </End>
    </>
  );
}
