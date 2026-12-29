import type { Metadata } from "next";
import { ContactForm } from "@/components/start/ask";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Schreiben Sie Phillip Franke, was Ihr CRM können muss, oder rufen Sie direkt an.",
  alternates: { canonical: "/kontakt" },
};

export default function ContactPage() {
  return (
    <section className="st-wrap st-contact">
      <div>
        <h1>Früh dabei sein</h1>
        <p className="st-lead">Schreiben Sie kurz, wie Sie heute mit Anfragen arbeiten und was dabei nicht gut läuft. Phillip Franke meldet sich persönlich bei Ihnen.</p>
        <p className="st-direct">
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
      <ContactForm />
    </section>
  );
}
