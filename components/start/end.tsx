import { Ask } from "@/components/start/interest";
import { InView } from "@/components/start/in-view";
import { Mark } from "@/components/start/mark";
import { site } from "@/lib/site";

/** Abschluss jeder Seite: eine Frage, ein Knopf. */
export function End({ title, text }: { title: string; text: string }) {
  return (
    <section id="anfrage" className="st-end" aria-labelledby="anfrage-t">
      <InView className="st-end-art" amount={0.2}>
        <Mark draw sweep />
      </InView>
      <div className="st-wrap">
        <h2 id="anfrage-t">{title}</h2>
        <p className="st-end-sub">{text}</p>
        <Ask />
        <p className="st-end-alt">
          Lieber direkt? <a href={site.phoneHref}>{site.phone}</a> oder <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </section>
  );
}
