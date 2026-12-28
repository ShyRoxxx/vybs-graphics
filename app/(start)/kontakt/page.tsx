import type { Metadata } from "next";
import { ContactForm } from "@/components/start/interest";
import { Mark } from "@/components/start/mark";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Früh bei PRESENCEO dabei sein: Schreib Phillip Franke, was deine Software können muss.",
  alternates: { canonical: "/kontakt" },
};

export default function ContactPage() {
  return (
    <section className="st-wrap st-contact">
      <div>
        <h1>Red mit, bevor es fertig ist.</h1>
        <p>PRESENCEO ist in Planung. Erzähl mir, wie du heute mit Anfragen arbeitest und was dich daran nervt.</p>
        <ul>
          <li>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <a href={site.phoneHref}>{site.phone}</a>
          </li>
        </ul>
        <Mark draw sweep className="st-contact-mark" />
      </div>
      <ContactForm />
    </section>
  );
}
