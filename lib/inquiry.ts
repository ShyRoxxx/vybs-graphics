import { modules, type ModuleId } from "@/lib/start";
import { site } from "@/lib/site";

export type InquiryField = "email" | "name" | "telefon" | "nachricht" | "problem" | "betrieb";
export type InquiryErrors = Partial<Record<InquiryField, string>>;
export type Inquiry = Record<InquiryField, string> & { art: "kurz" | "kontakt"; topics: ModuleId[] };

const limits: Record<InquiryField, number> = { email: 200, name: 120, telefon: 40, nachricht: 4000, problem: 500, betrieb: 160 };
const emailPattern = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:".]{2,}$/;
const labels: Record<InquiryField, string> = { email: "E-Mail-Adresse", name: "Name", telefon: "Telefonnummer", nachricht: "Nachricht", problem: "Antwort", betrieb: "Betrieb" };

export const callInstead = `Bitte rufen Sie mich an unter ${site.phone} oder schreiben Sie an ${site.email}.`;

/** Liest und prüft das Formular. Läuft im Browser und noch einmal auf dem Server. */
export function readInquiry(data: FormData): { inquiry: Inquiry; errors: InquiryErrors } {
  const get = (k: InquiryField) => {
    const raw = data.get(k);
    // Beim Absenden wird aus einem Zeilenumbruch \r\n. Zurück auf ein Zeichen, damit beide Seiten gleich zählen.
    const text = typeof raw === "string" ? raw.replace(/\r\n?/g, "\n").trim() : "";
    return k === "nachricht" ? text : text.replace(/[\r\n\t]+/g, " ");
  };
  const picked = data.getAll("thema");
  const inquiry: Inquiry = {
    art: data.get("art") === "kontakt" ? "kontakt" : "kurz",
    topics: modules.map((m) => m.id).filter((id) => picked.includes(id)),
    email: get("email"),
    name: get("name"),
    telefon: get("telefon"),
    nachricht: get("nachricht"),
    problem: get("problem"),
    betrieb: get("betrieb"),
  };
  const errors: InquiryErrors = {};
  (Object.keys(limits) as InquiryField[]).forEach((k) => {
    if (inquiry[k].length > limits[k]) errors[k] = `${labels[k]}: bitte auf ${limits[k]} Zeichen kürzen.`;
  });
  if (!inquiry.email) errors.email = "Bitte geben Sie Ihre E-Mail-Adresse an, damit ich antworten kann.";
  else if (!errors.email && !emailPattern.test(inquiry.email)) errors.email = "Bitte prüfen Sie die E-Mail-Adresse, zum Beispiel name@betrieb.de.";
  if (inquiry.telefon && !/\d(?:\D*\d){4}/.test(inquiry.telefon)) errors.telefon = "Bitte prüfen Sie die Telefonnummer oder lassen Sie das Feld leer.";
  if (inquiry.art === "kontakt") {
    if (!inquiry.name) errors.name = "Bitte geben Sie Ihren Namen an.";
    if (!inquiry.nachricht) errors.nachricht = "Bitte schreiben Sie kurz, worum es geht.";
  }
  return { inquiry, errors };
}

export function inquiryMail(q: Inquiry, note?: string) {
  const rows: [string, string][] = [
    ["Name", q.name],
    ["Betrieb", q.betrieb],
    ["E-Mail", q.email],
    ["Telefon", q.telefon],
    ["Interesse an", q.topics.join(", ")],
    ["Stört am meisten", q.problem],
  ];
  const text = [
    "Neue Anfrage über die Website",
    "",
    ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    ...(q.nachricht ? ["", "Nachricht:", q.nachricht] : []),
    "",
    ...(note ? [`Hinweis: ${note}`] : []),
    "Mit „Antworten“ schreiben Sie direkt an den Absender der Anfrage.",
  ].join("\n");
  return { subject: `Anfrage über die Website: ${q.betrieb || q.name || q.email}`, text };
}
