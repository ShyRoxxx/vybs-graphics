import type { Metadata } from "next";
import Link from "next/link";
import { StartChrome } from "@/components/start/chrome";
import { Mark } from "@/components/start/mark";

export const metadata: Metadata = { title: { absolute: "Seite nicht gefunden – PRESENCEO" } };

export default function NotFound() {
  return (
    <StartChrome>
      <section className="st-wrap st-mhero">
        <div>
          <h1>Hier ist nichts angekommen.</h1>
          <p>Der Link ist veraltet oder vertippt. Auf der Startseite geht es weiter.</p>
          <div className="st-actions">
            <Link href="/" className="st-btn">
              <span>Zur Startseite</span>
            </Link>
            <Link href="/kontakt" className="st-link">
              Kontakt
            </Link>
          </div>
        </div>
        <Mark draw sweep className="st-mhero-mark" />
      </section>
    </StartChrome>
  );
}
