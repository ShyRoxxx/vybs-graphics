import type { Metadata } from "next";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr/Phone";
import { Breadcrumb } from "@/components/json-ld";
import { ContactForm } from "@/components/start/ask";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt: CRM für Ihren Betrieb anfragen",
  description: "Schreiben Sie Phillip Franke aus Langenhagen, was Ihr CRM können muss, oder rufen Sie direkt an. Sie bekommen eine persönliche Antwort.",
  alternates: { canonical: "/kontakt" },
};

const next = [
  { title: "Sie schreiben mir", text: "Ein paar Sätze reichen. Was läuft bei Ihren Anfragen heute nicht gut?" },
  { title: "Ich antworte Ihnen", text: "Persönlich und per E-Mail. Manchmal frage ich noch kurz nach." },
  { title: "Sie bekommen Bescheid", text: "Sobald das CRM startet, melde ich mich. Das ist kostenlos und unverbindlich." },
];

export default function ContactPage() {
  return (
    <section className="st-wrap st-contact">
      <Breadcrumb name="Kontakt" path="/kontakt" />
      <div>
        <h1>Früh dabei sein</h1>
        <p className="st-lead">Das CRM ist noch in Planung. Was Sie mir jetzt schreiben, fließt mit ein.</p>
      </div>
      <ContactForm />
      <div className="st-contact-more">
        <h2>So geht es weiter</h2>
        <ol className="st-next">
          {next.map((s) => (
            <li key={s.title}>
              <b>{s.title}</b>
              <span>{s.text}</span>
            </li>
          ))}
        </ol>
        <h2>Lieber direkt?</h2>
        <p className="st-ways">
          <a href={site.phoneHref}>
            <PhoneIcon size={22} weight="bold" aria-hidden /> {site.phone}
          </a>
          <a href={`mailto:${site.email}`}>
            <EnvelopeSimpleIcon size={22} weight="bold" aria-hidden /> {site.email}
          </a>
        </p>
      </div>
    </section>
  );
}
