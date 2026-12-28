import type { Metadata } from "next";
import { LegalText } from "@/components/legal-text";
import { privacy } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Welche Daten diese Website verarbeitet, wofür und auf welcher Grundlage.",
  alternates: { canonical: "/datenschutz" },
};

export default function PrivacyPage() {
  return (
    <section className="st-wrap st-page st-legal">
      <h1>Datenschutz</h1>
      <LegalText sections={privacy} />
    </section>
  );
}
