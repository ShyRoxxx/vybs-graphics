import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Seite nicht gefunden" };

export default function NotFound() {
  return (
    <section className="st-wrap st-page">
      <h1>Diese Seite gibt es nicht</h1>
      <p className="st-lead">Der Link ist veraltet oder falsch geschrieben.</p>
      <p className="st-actions">
        <Link href="/" className="st-btn">
          <span>Zur Startseite</span>
        </Link>
      </p>
    </section>
  );
}
