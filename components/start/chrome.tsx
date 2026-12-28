import type { ReactNode } from "react";
import Link from "next/link";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import "@/components/start/start.css";
import { StartHeader } from "@/components/start/header";
import { InterestProvider } from "@/components/start/interest";
import { Mark } from "@/components/start/mark";
import { site } from "@/lib/site";
import { brand, startNav } from "@/lib/start";

const head = Funnel_Display({ variable: "--st-head", subsets: ["latin"], weight: "variable", display: "swap" });
const body = Funnel_Sans({ variable: "--st-body", subsets: ["latin"], weight: "variable", display: "swap" });

/** Rahmen aller PRESENCEO-Seiten: Kopf, Fuß, Schriften. */
export function StartChrome({ children }: { children: ReactNode }) {
  return (
    <div className={`st ${head.variable} ${body.variable}`}>
      <a href="#inhalt" className="st-skip">
        Zum Inhalt springen
      </a>
      <StartHeader />
      <InterestProvider>
        <main id="inhalt">{children}</main>
      </InterestProvider>
      <footer className="st-footer">
        <div className="st-wrap">
          <Link href="/" className="st-brand">
            <Mark sweep />
            <span>
              {brand.name}
              <small>{brand.claim}</small>
            </span>
          </Link>
          <nav aria-label="Fußzeile">
            {startNav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
            <Link href="/kontakt">Kontakt</Link>
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
          </nav>
          <p>
            © {site.year} {site.owner}. Website von{" "}
            <a href="https://www.bilbaoconsulting.com" target="_blank" rel="noopener">
              Bilbao Consulting
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
