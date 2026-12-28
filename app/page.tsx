import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { Ask } from "@/components/start/ask";
import { Calculator } from "@/components/start/calculator";
import { Conveyor } from "@/components/start/conveyor";
import { CrmDemo } from "@/components/start/demo-crm";
import { End } from "@/components/start/end";
import { PieceMark } from "@/components/start/mark";
import { faq, modules } from "@/lib/start";

export default function HomePage() {
  return (
    <>
      <section className="st-wrap st-hero">
        <div>
          <h1>Aus Anfragen werden Aufträge.</h1>
          <p className="st-lead">PRESENCEO wird ein CRM für kleine und mittlere Betriebe. Es sammelt deine Anfragen, erinnert dich an offene Angebote und zeigt, woher deine Aufträge kommen.</p>
          <Ask />
        </div>
        <Conveyor />
      </section>

      <section className="st-demo" aria-labelledby="demo-t">
        <div className="st-wrap">
          <div className="st-head">
            <h2 id="demo-t">So soll das CRM aussehen</h2>
            <p>{modules[0].demoText}</p>
          </div>
          <CrmDemo />
        </div>
      </section>

      <section className="st-wrap st-section" aria-labelledby="teile-t">
        <div className="st-head">
          <h2 id="teile-t">Das CRM und drei Erweiterungen</h2>
          <p>Jeder Teil soll einzeln und monatlich buchbar sein.</p>
        </div>
        <ul className="st-parts">
          {modules.map((m) => (
            <li key={m.id}>
              <Link href={`/bausteine/${m.slug}`}>
                <PieceMark piece={m.id} />
                <b>{m.id}</b>
                <span>{m.line}</span>
                <small>{m.when}</small>
                <ArrowRightIcon size={20} weight="bold" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="st-wrap st-section" aria-labelledby="rechner-t">
        <div className="st-head">
          <h2 id="rechner-t">Was kosten dich liegen gebliebene Anfragen?</h2>
          <p>Rechne es mit deinen eigenen Zahlen aus.</p>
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
