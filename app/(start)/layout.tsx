import type { ReactNode } from "react";
import Link from "next/link";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import "./start.css";
import { StartHeader } from "@/components/start/header";
import { Mark } from "@/components/start/mark";
import { site } from "@/lib/site";
import { brand, startNav } from "@/lib/start";

const head = Funnel_Display({ variable: "--st-head", subsets: ["latin"], weight: "variable", display: "swap" });
const body = Funnel_Sans({ variable: "--st-body", subsets: ["latin"], weight: "variable", display: "swap" });

export default function StartLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`st ${head.variable} ${body.variable}`}>
      <a href="#inhalt" className="st-skip">
        Zum Inhalt springen
      </a>
      <StartHeader />
      <main id="inhalt">{children}</main>
      <footer className="st-footer">
        <div className="st-wrap">
          <div className="st-brand">
            <Mark />
            <span>
              {brand.name}
              <small>{brand.claim}</small>
            </span>
          </div>
          <nav aria-label="Fußzeile">
            {startNav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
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
