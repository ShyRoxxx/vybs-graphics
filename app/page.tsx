import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { Ask } from "@/components/start/ask";
import { Calculator } from "@/components/start/calculator";
import { CrmDemo } from "@/components/start/demo-crm";
import { End } from "@/components/start/end";
import { HeroMark } from "@/components/start/mark";
import { faq, modules } from "@/lib/start";

const [first, ...rest] = modules;

export default function HomePage() {
  return (
    <>
      <section className="st-stage st-blue">
        <HeroMark />
        <div className="st-wrap">
          <h1>Aus Anfragen werden Aufträge.</h1>
          <p className="st-lead">PRESENCEO wird ein CRM für kleine und mittlere Betriebe. Es sammelt deine Anfragen, erinnert dich an offene Angebote und zeigt, woher deine Aufträge kommen.</p>
          <Ask />
        </div>
      </section>

      <section className="st-wrap st-over" aria-labelledby="demo-t">
        <div className="st-window">
          <div className="st-head">
            <h2 id="demo-t">So soll das CRM aussehen</h2>
            <p>{modules[0].demoText}</p>
          </div>
          <CrmDemo />
        </div>
      </section>

      <section className="st-wrap st-section" aria-labelledby="teile-t">
        <h2 id="teile-t" className="st-sr">
          Die vier Teile von PRESENCEO
        </h2>
        <div className="st-parts">
          <Link href={`/bausteine/${first.slug}`} className="st-first">
            <h3>Zuerst kommt das CRM</h3>
            <ul>
              {first.features.map((f) => (
                <li key={f.title}>{f.title}</li>
              ))}
            </ul>
            <span>
              CRM ansehen <ArrowRightIcon size={18} weight="bold" aria-hidden />
            </span>
          </Link>
          <div>
            <h3>Danach drei Erweiterungen</h3>
            <p>Jeder Teil soll einzeln und monatlich buchbar sein.</p>
            <ul>
              {rest.map((m) => (
                <li key={m.id}>
                  <Link href={`/bausteine/${m.slug}`}>
                    <b>{m.id}</b>
                    <span>{m.line}</span>
                    <ArrowRightIcon size={20} weight="bold" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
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
