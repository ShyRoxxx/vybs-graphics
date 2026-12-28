import type { Metadata } from "next";
import { ContactForm } from "@/components/start/ask";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Schreib Phillip Franke, was dein CRM können muss, oder ruf direkt an.",
  alternates: { canonical: "/kontakt" },
};

export default function ContactPage() {
  return (
    <section className="st-wrap st-contact">
      <div>
        <h1>Früh dabei sein</h1>
        <p className="st-lead">Schreib kurz, wie du heute mit Anfragen arbeitest und was dabei nicht gut läuft. Phillip meldet sich persönlich bei dir.</p>
        <p className="st-direct">
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
      <ContactForm />
    </section>
  );
}
