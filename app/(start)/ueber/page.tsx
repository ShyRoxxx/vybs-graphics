import type { Metadata } from "next";
import { Blueprint } from "@/components/start/blueprint";
import { End } from "@/components/start/end";
import { InView } from "@/components/start/in-view";
import { principles } from "@/lib/start";

export const metadata: Metadata = {
  title: "Über PRESENCEO",
  description: "Warum Phillip Franke aus Langenhagen eine Software für kleine und mittlere Unternehmen plant.",
  alternates: { canonical: "/ueber" },
};

export default function AboutPage() {
  return (
    <>
      <section className="st-wrap st-mhero st-ahero">
        <div>
          <h1>Gute Betriebe verlieren Kunden, ohne es zu merken.</h1>
          <p>Ich bin Phillip Franke aus Langenhagen und plane PRESENCEO, damit das aufhört.</p>
        </div>
        <Blueprint />
      </section>

      <section className="st-story" aria-label="Warum es PRESENCEO gibt">
        <div className="st-wrap">
          <p>Manche Unternehmen bekommen zu wenig Anfragen. Andere bekommen genug und verlieren sie wieder.</p>
          <p>Die E-Mail geht unter. Das Angebot ist raus, und keiner fragt nach. Am Ende weiß niemand, woher der letzte gute Auftrag eigentlich kam.</p>
          <p>PRESENCEO soll den ganzen Weg begleiten: vom ersten Fund bei Google bis zum fertigen Auftrag. Angefangen wird mit dem CRM, danach kommen die anderen Bausteine dazu.</p>
        </div>
      </section>

      <section className="st-section st-wrap" aria-labelledby="art-t">
        <h2 id="art-t">So soll es sein</h2>
        <InView className="st-princ" amount={0.2}>
          <ul>
            {principles.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </InView>
      </section>

      <End title="Wo verlierst du gerade Kunden?" text="Schreib mir, wie es bei dir läuft. Das hilft mir, das Richtige zu bauen." />
    </>
  );
}
