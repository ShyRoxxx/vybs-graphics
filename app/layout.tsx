import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Funnel_Sans } from "next/font/google";
import "./globals.css";
import "./presenceo.css";
import { StartHeader } from "@/components/start/header";
import { Mark } from "@/components/start/mark";
import { site } from "@/lib/site";
import { modules } from "@/lib/start";

const font = Funnel_Sans({ variable: "--st-font", subsets: ["latin"], weight: "variable", display: "swap" });

/* Entwurf: vor dem Livegang noindex entfernen. */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "PRESENCEO: CRM für kleine Betriebe", template: "%s | PRESENCEO" },
  description: "PRESENCEO wird ein CRM für kleine und mittlere Betriebe. Es sammelt Anfragen, erinnert an offene Angebote und zeigt, woher Aufträge kommen.",
  robots: { index: false, follow: false },
  openGraph: { siteName: "PRESENCEO", type: "website", locale: "de_DE" },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

const motionScript = `(function(){try{var c=document.documentElement.classList;if(matchMedia('(prefers-reduced-motion: reduce)').matches)c.add('reduce-motion');c.add('js')}catch(e){}})();`;

/* Hell ist Standard, eine gespeicherte Wahl geht vor. Läuft vor dem ersten Zeichnen, damit nichts aufblitzt. */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;var c=document.querySelector('meta[name="theme-color"]');if(c)c.setAttribute('content',t==='light'?'#ffffff':'#04123a')}}catch(e){}})();`;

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
        <StartHeader />
        <main id="inhalt">{children}</main>
        <footer className="st-footer">
          <div className="st-wrap">
            <Link href="/" className="st-brand">
              <Mark sweep />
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
            <p>
              © {site.year} {site.owner}. Website von{" "}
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
