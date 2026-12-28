import type { ReactNode } from "react";
import { Ask, StickyCta } from "@/components/start/ask";
import { site } from "@/lib/site";
import type { ModuleId } from "@/lib/start";

/** Abschluss: links die Anfrage, rechts was vorher noch hilft (Fragen oder die anderen Teile). */
export function End({ topic, children }: { topic?: ModuleId; children: ReactNode }) {
  return (
    <>
    <section id="anfrage" className="st-end st-blue" aria-labelledby="anfrage-t">
      <div className="st-wrap">
        <div>
          <h2 id="anfrage-t">Sag Phillip, was du brauchst</h2>
          <p>PRESENCEO ist noch in Planung. Was du jetzt schreibst, fließt mit ein.</p>
          <Ask topic={topic} />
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
