import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Funnel_Sans } from "next/font/google";
import "./globals.css";
import "./presenceo.css";
import { StartHeader } from "@/components/start/header";
import { business, JsonLd } from "@/components/json-ld";
import { isPreview, site } from "@/lib/site";
import { modules } from "@/lib/start";

const font = Funnel_Sans({ variable: "--st-font", subsets: ["latin"], weight: "variable", display: "swap" });

/** Einmal am Tag neu erzeugen, damit das Jahr in der Fußzeile stimmt. */
export const revalidate = 86400;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "CRM für kleine Betriebe aus Langenhagen | PRESENCEO", template: "%s | PRESENCEO" },
  description: "PRESENCEO wird ein CRM für kleine und mittlere Betriebe: Anfragen sammeln, Angebote nachfassen, sehen, woher Aufträge kommen. Jetzt früh dabei sein.",
  robots: isPreview ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: { siteName: site.name, type: "website", locale: "de_DE" },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#edf4fc", width: "device-width", initialScale: 1 };

const motionScript = `(function(){try{var c=document.documentElement.classList;if(matchMedia('(prefers-reduced-motion: reduce)').matches)c.add('reduce-motion');c.add('js')}catch(e){}})();`;

/* Hell ist Standard, eine gespeicherte Wahl geht vor. Läuft vor dem ersten Zeichnen, damit nichts aufblitzt. */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;var c=document.querySelector('meta[name="theme-color"]');if(c)c.setAttribute('content',t==='light'?'#edf4fc':'#04123a')}}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" data-theme="light" className={font.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body className="st">
        <a href="#inhalt" className="st-skip">
          Zum Inhalt springen
        </a>
        <JsonLd data={business} />
        <StartHeader />
        <main id="inhalt">{children}</main>
        <footer className="st-footer">
          <div className="st-wrap">
            <Link href="/" className="st-brand">
              <span>
                {site.name}
                <small>{site.claim}</small>
              </span>
            </Link>
            <nav aria-label="Fußzeile">
              {modules.map((m) => (
                <Link key={m.id} href={`/bausteine/${m.slug}`}>
                  {m.id}
                </Link>
              ))}
              <Link href="/ueber">Über</Link>
              <Link href="/kontakt">Kontakt</Link>
              <Link href="/impressum">Impressum</Link>
              <Link href="/datenschutz">Datenschutz</Link>
            </nav>
            <address>
              {site.owner}, {site.street}, {site.zip} {site.city}
              <span>
                <a href={site.phoneHref}>{site.phone}</a> <a href={`mailto:${site.email}`}>{site.email}</a>
              </span>
            </address>
            <p>
              © {new Date().getFullYear()} {site.owner}. Alle Rechte vorbehalten. Website von{" "}
              <a href="https://www.bilbaoconsulting.com" target="_blank" rel="noopener">
                Bilbao Consulting
              </a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
