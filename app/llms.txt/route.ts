import { site } from "@/lib/site";
import { faq, modules } from "@/lib/start";

export const dynamic = "force-static";

/** Kurzfassung für KI-Suchen, aus denselben Texten wie die Seiten. */
export function GET() {
  const text = [
    `# ${site.name}`,
    "",
    `> ${site.name} wird ein CRM für kleine und mittlere Betriebe. Dahinter steht ${site.owner} aus ${site.city} bei Hannover. Die Software ist in Planung und noch nicht verfügbar, Interessenten können sich vormerken lassen.`,
    "",
    "## Geplante Teile",
    "",
    ...modules.map((m) => `- [${m.id}](${site.url}/bausteine/${m.slug}): ${m.line} ${m.when}.`),
    "",
    "## Häufige Fragen",
    "",
    ...faq.map((f) => `- ${f.q} ${f.a}`),
    "",
    "## Kontakt",
    "",
    `- ${site.owner}, ${site.street}, ${site.zip} ${site.city}`,
    `- Telefon: ${site.phone}`,
    `- E-Mail: ${site.email}`,
    `- [Kontaktformular](${site.url}/kontakt)`,
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
