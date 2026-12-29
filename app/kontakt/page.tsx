import type { Metadata } from "next";
import { Breadcrumb } from "@/components/json-ld";
import { ContactForm } from "@/components/start/ask";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt: CRM für Ihren Betrieb anfragen",
  description: "Schreiben Sie Phillip Franke aus Langenhagen, was Ihr CRM können muss, oder rufen Sie direkt an. Sie bekommen eine persönliche Antwort.",
  alternates: { canonical: "/kontakt" },
};

export default function ContactPage() {
  return (
    <section className="st-wrap st-contact">
      <Breadcrumb name="Kontakt" path="/kontakt" />
      <div>
        <h1>Früh dabei sein</h1>
        <p className="st-lead">Schreiben Sie kurz, wie Sie heute mit Anfragen arbeiten und was dabei nicht gut läuft. Ich antworte Ihnen persönlich.</p>
        <p className="st-direct">
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
      <ContactForm />
    </section>
  );
}
