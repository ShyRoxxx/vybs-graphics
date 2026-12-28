import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Anton, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

/* One editorial grotesk for headlines and text: sober, tight, made for print-like layouts. */
const display = Schibsted_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

/* Condensed headline face for the preview cards: the look of the real slides (heavy, uppercase, tight). */
const condensed = Anton({
  variable: "--font-condensed",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – Grafikdesign aus Langenhagen für Social Media, Print & Logos`,
    template: `%s – ${site.name}`,
  },
  description:
    "Grafikdesign aus Langenhagen bei Hannover: Instagram-Designs, Flyer, Visitenkarten und Logos für Unternehmen. Feste Preise ab 15 €, kostenloses Beispieldesign vorab.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: site.name,
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "32x32" }],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#f0f5fb",
  width: "device-width",
  initialScale: 1,
};

const motionScript = `(function(){try{var m=window.matchMedia('(prefers-reduced-motion: reduce)');if(m.matches){document.documentElement.classList.add('reduce-motion')}document.documentElement.classList.add('js')}catch(e){}})();`;

/* Light is the default; a stored choice from the theme toggle wins. Runs before the first paint, so no flash. */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;var c=document.querySelector('meta[name="theme-color"]');if(c)c.setAttribute('content',t==='light'?'#f0f5fb':'#04123a')}}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" data-theme="light" className={`${display.variable} ${condensed.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body className="min-h-dvh flex flex-col">
        {children}
      </body>
    </html>
  );
}
