import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";

/** Ergebnis für Besucher ohne JavaScript. Mit JavaScript steht die Meldung direkt im Formular. */
const results = {
  gesendet: { title: "Ihre Nachricht ist angekommen", text: "Danke. Ich lese sie und antworte Ihnen per E-Mail." },
  fehler: { title: "Das hat nicht geklappt", text: "Ihre Nachricht wurde nicht verschickt. Gehen Sie zurück und prüfen Sie die Angaben, oder melden Sie sich direkt bei mir." },
} as const;
type Props = { params: Promise<{ ergebnis: string }> };
const find = (key: string) => (key in results ? results[key as keyof typeof results] : null);

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(results).map((ergebnis) => ({ ergebnis }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: find((await params).ergebnis)?.title, robots: { index: false, follow: false } };
}

export default async function ResultPage({ params }: Props) {
  const r = find((await params).ergebnis);
  if (!r) notFound();
  return (
    <section className="st-wrap st-page">
      <h1>{r.title}</h1>
      <p className="st-lead">{r.text}</p>
      <p className="st-direct">
        <a href={site.phoneHref}>{site.phone}</a>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <p className="st-actions">
        <Link href="/" className="st-btn">
          <span>Zur Startseite</span>
        </Link>
      </p>
    </section>
  );
}
