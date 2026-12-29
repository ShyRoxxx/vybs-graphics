import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/json-ld";
import { Blueprint } from "@/components/start/blueprint";

export const metadata: Metadata = {
  title: "Phillip Franke aus Langenhagen",
  description: "Phillip Franke aus Langenhagen bei Hannover plant PRESENCEO, ein CRM für kleine und mittlere Betriebe. Hier steht, warum.",
  alternates: { canonical: "/ueber" },
};

export default function AboutPage() {
  return (
    <section className="st-wrap st-page st-about">
      <Breadcrumb name="Über" path="/ueber" />
      <div>
        <h1>Warum ich PRESENCEO plane</h1>
        <p className="st-lead">Ich bin Phillip Franke aus Langenhagen.</p>
        <p>Viele Betriebe bekommen genug Anfragen, verlieren aber einen Teil davon wieder. Eine <span className="whitespace-nowrap">E-Mail</span> geht unter, ein Angebot wird nicht nachgefasst, und am Ende weiß keiner, woher der letzte Auftrag kam.</p>
        <p>Dafür plane ich eine Software, die leicht zu bedienen ist und die ich für jeden Betrieb einrichte. Das CRM kommt zuerst. Danach folgen automatische Abläufe, Auswertungen und Hilfe beim Google-Profil.</p>
        <p>Im Moment sammle ich, was Betriebe im Alltag wirklich brauchen. Wenn Sie mir davon erzählen, hilft mir das sehr.</p>
        <p className="st-actions">
          <Link href="/kontakt" className="st-btn">
            <span>Nachricht schreiben</span>
          </Link>
        </p>
      </div>
      <Blueprint />
    </section>
  );
}
