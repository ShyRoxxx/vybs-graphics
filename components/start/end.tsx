import type { ReactNode } from "react";
import { Ask, StickyCta } from "@/components/start/ask";
import { site } from "@/lib/site";
import type { ModuleId } from "@/lib/start";

type Props = { topic?: ModuleId; title?: string; question?: string; example?: string; children: ReactNode };

/** Abschluss: links die Anfrage, rechts was vorher noch hilft (Fragen oder die anderen Teile). */
export function End({ topic, title = "Was muss Ihr CRM können?", question = "Was stört Sie bei Ihren Anfragen am meisten?", example = "z.\u00a0B. offene Angebote", children }: Props) {
  return (
    <>
      <section id="anfrage" className="st-end st-blue" aria-labelledby="anfrage-t">
        <div className="st-wrap">
          <div>
            <h2 id="anfrage-t">{title}</h2>
            <p>Ich bin Phillip Franke aus Langenhagen und plane PRESENCEO gerade. Was Sie jetzt schreiben, fließt mit ein.</p>
            <Ask topic={topic} question={question} example={example} />
            <p className="st-direct">
              <a href={site.phoneHref}>{site.phone}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          {children}
        </div>
      </section>
      <StickyCta />
    </>
  );
}
