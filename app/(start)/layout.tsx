import type { Metadata } from "next";
import type { ReactNode } from "react";
import { StartChrome } from "@/components/start/chrome";

/* Entwurf: vor dem Livegang noindex entfernen. */
export const metadata: Metadata = {
  title: { default: "PRESENCEO", template: "%s – PRESENCEO" },
  robots: { index: false, follow: false },
  openGraph: { siteName: "PRESENCEO", type: "website", locale: "de_DE" },
};

export default function StartLayout({ children }: { children: ReactNode }) {
  return <StartChrome>{children}</StartChrome>;
}
