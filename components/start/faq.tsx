import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { JsonLd } from "@/components/json-ld";
import type { Question } from "@/lib/start";

/** Fragen zum Aufklappen, geht ohne JavaScript. Dieselben Texte stehen in den strukturierten Daten. */
export function Faq({ title, items }: { title: string; items: readonly Question[] }) {
  return (
    <div id="fragen" className="st-faq">
      <JsonLd data={{ "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <h2>{title}</h2>
      {items.map((f) => (
        <details key={f.q}>
          <summary>
            {f.q}
            <PlusIcon size={18} weight="bold" aria-hidden />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
