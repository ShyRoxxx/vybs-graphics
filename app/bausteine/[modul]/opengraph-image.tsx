import { ogImage, ogSize } from "@/lib/og";
import { modules } from "@/lib/start";

export const alt = "PRESENCEO: geplante Software für kleine und mittlere Betriebe";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => modules.map((m) => ({ modul: m.slug }));

const lines: Record<string, string[]> = {
  crm: ["Ein CRM, das", "ans Nachfassen", "denkt"],
  flow: ["Anfragen", "automatisch", "verteilen"],
  insights: ["Welche Werbung", "bringt Ihnen", "Aufträge?"],
  local: ["Ihr Profil", "bei Google,", "aktuell"],
};

export default async function OpenGraphImage({ params }: { params: Promise<{ modul: string }> }) {
  const { modul } = await params;
  return ogImage(`PRESENCEO ${modul.toUpperCase()}`, lines[modul] ?? ["PRESENCEO"], 80);
}
