import type { ReactNode } from "react";
import { LightLayer } from "@/components/light-layer";
import { RouteRefresh } from "@/components/route-refresh";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

/** Rahmen der bisherigen Unterseiten (Glas-Design). Die neue Startseite hat einen eigenen: app/(start)/layout.tsx */
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <div aria-hidden="true" className="color-field" />
      <RouteRefresh />
      <LightLayer />
      <a
        href="#inhalt"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
      >
        Zum Inhalt springen
      </a>
      <SiteHeader />
      <main id="inhalt" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
