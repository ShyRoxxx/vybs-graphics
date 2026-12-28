import type { ReactNode } from "react";
import { SiteChrome } from "@/components/site-chrome";

export default function PagesLayout({ children }: { children: ReactNode }) {
  return <SiteChrome>{children}</SiteChrome>;
}
