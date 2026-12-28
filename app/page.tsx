import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { Calculator } from "@/components/start/calculator";
import { CrmDemo } from "@/components/start/demo-crm";
import { End } from "@/components/start/end";
import { HeroMark } from "@/components/start/mark";
import { faq, modules } from "@/lib/start";

export default function HomePage() {
  return (
    <>
      <section className="st-wrap st-hero">
        <div>
          <h1>Aus Anfragen werden Aufträge.</h1>
          <p className="st-lead">PRESENCEO wird ein CRM für kleine und mittlere Betriebe. Es sammelt deine Anfragen, erinnert dich an offene Angebote und zeigt, woher deine Aufträge kommen.</p>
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
          <p>Beispiel mit erfundenen Kunden. Tipp auf einen Pfeil, um die Anfrage weiterzuschieben.</p>
        </div>
        <CrmDemo />
      </section>

      <section className="st-wrap st-section" aria-labelledby="teile-t">
        <div className="st-head">
          <h2 id="teile-t">Das CRM und drei Erweiterungen</h2>
          <p>Jeder Teil soll einzeln und monatlich buchbar sein.</p>
        </div>
        <ul className="st-rows">
          {modules.map((m) => (
            <li key={m.id}>
              <Link href={`/bausteine/${m.slug}`}>
                <b>{m.id}</b>
                <span>{m.line}</span>
                <ArrowRightIcon size={22} weight="bold" aria-hidden />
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
