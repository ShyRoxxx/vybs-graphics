import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { modules } from "@/lib/start";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", ...modules.map((m) => `/bausteine/${m.slug}`), "/ueber", "/kontakt", "/impressum", "/datenschutz"];
  return routes.map((r) => ({ url: `${site.url}${r}`, lastModified: "2026-12-29" }));
}
