import type { Metadata } from "next";
import Link from "next/link";
import { Blueprint } from "@/components/start/blueprint";

export const metadata: Metadata = {
  title: "Über Phillip Franke",
  description: "Phillip Franke aus Langenhagen plant PRESENCEO, ein CRM für kleine und mittlere Betriebe.",
  alternates: { canonical: "/ueber" },
};

export default function AboutPage() {
  return (
    <section className="st-wrap st-about">
      <div>
        <h1>Warum ich PRESENCEO plane</h1>
        <p className="st-lead">Ich bin Phillip Franke aus Langenhagen.</p>
        <p>Viele Betriebe bekommen genug Anfragen, verlieren aber einen Teil davon wieder. Eine E-Mail geht unter, ein Angebot wird nicht nachgefasst, und am Ende weiß keiner, woher der letzte Auftrag kam.</p>
        <p>Dafür plane ich eine Software, die leicht zu bedienen ist und die ich für jeden Betrieb einrichte. Das CRM kommt zuerst. Danach folgen automatische Abläufe, Auswertungen und Hilfe beim Google-Profil.</p>
        <p>Im Moment sammle ich, was Betriebe im Alltag wirklich brauchen. Wenn du mir davon erzählst, hilft mir das sehr.</p>
        <p className="st-actions">
          <Link href="/kontakt" className="st-btn">
            <span>Phillip schreiben</span>
          </Link>
        </p>
      </div>
      <Blueprint />
    </section>
  );
}
