import type { Metadata } from "next";
import { LegalText } from "@/components/legal-text";
import { imprint } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Anbieterkennzeichnung von Phillip Franke Grafikdesign (Vybs Graphics), Langenhagen.",
  alternates: { canonical: "/impressum" },
};

export default function ImprintPage() {
  return (
    <section className="st-wrap st-legal">
      <h1>Impressum</h1>
      <LegalText sections={imprint} />
    </section>
  );
}
