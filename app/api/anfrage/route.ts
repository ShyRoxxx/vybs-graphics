import { callInstead, inquiryMail, readInquiry, type InquiryErrors } from "@/lib/inquiry";
import { site } from "@/lib/site";

const FROM = `${site.name} über die Website <formular@bilbaoconsulting.com>`;
const MAX_BYTES = 40_000;
const WINDOW = 10 * 60_000;
const MAX_PER_WINDOW = 5;

/** Begrenzung je Anschluss. Lebt nur im Arbeitsspeicher und wird nach zehn Minuten vergessen. */
const hits = new Map<string, number[]>();
function tooMany(key: string) {
  const now = Date.now();
  for (const [k, times] of hits) if (now - times[times.length - 1] > WINDOW) hits.delete(k);
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(key, [...recent, now]);
  return false;
}

/** Mit JavaScript kommt JSON zurück, ohne JavaScript führt der Weg auf eine eigene Seite. */
function reply(request: Request, status: number, message: string, errors?: InquiryErrors) {
  if (request.headers.get("accept")?.includes("application/json")) return Response.json({ message, errors }, { status });
  return new Response(null, { status: 303, headers: { Location: status === 200 ? "/anfrage/gesendet" : "/anfrage/fehler" } });
}

function foreign(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin === "null") return false;
  try {
    return new URL(origin).host !== (request.headers.get("x-forwarded-host") ?? request.headers.get("host"));
  } catch {
    return true;
  }
}

async function readForm(request: Request) {
  const body = await request.arrayBuffer();
  if (body.byteLength > MAX_BYTES) return null;
  return new Response(body, { headers: { "Content-Type": request.headers.get("content-type") ?? "" } }).formData();
}

async function send(mail: { subject: string; text: string }, replyTo: string) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.FORM_TO;
  if (!key || !to) {
    console.error("Anfrage nicht verschickt: RESEND_API_KEY oder FORM_TO fehlt.");
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: FROM, to: [to], reply_to: replyTo, ...mail }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error(`Anfrage nicht verschickt: Versanddienst antwortet mit ${res.status}.`);
    return res.ok;
  } catch {
    console.error("Anfrage nicht verschickt: Versanddienst nicht erreichbar.");
    return false;
  }
}

export async function POST(request: Request) {
  if (foreign(request)) return reply(request, 403, `Das Formular konnte nicht gesendet werden. ${callInstead}`);

  if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES) return reply(request, 413, "Die Nachricht ist zu lang. Bitte kürzen Sie sie.");
  let data: FormData | null;
  try {
    data = await readForm(request);
  } catch {
    return reply(request, 400, `Das Formular konnte nicht gelesen werden. ${callInstead}`);
  }
  if (!data) return reply(request, 413, "Die Nachricht ist zu lang. Bitte kürzen Sie sie.");

  const { inquiry, errors } = readInquiry(data);
  if (Object.keys(errors).length) return reply(request, 422, "Bitte prüfen Sie die markierten Angaben.", errors);

  // Spamschutz sagt immer Bescheid und verwirft nie still: Hinter dem Eintrag kann ein echter Mensch stecken.
  if (data.get("webseite")) return reply(request, 422, `Das Formular wurde als automatisch ausgefüllt erkannt. ${callInstead}`);
  const seconds = data.get("dauer");
  if (typeof seconds === "string" && seconds !== "" && Number(seconds) < 2) return reply(request, 422, "Das ging sehr schnell. Bitte senden Sie die Nachricht noch einmal ab.");

  const address = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unbekannt";
  if (tooMany(address)) return reply(request, 429, `Es sind gerade mehrere Anfragen von Ihrem Anschluss gekommen. ${callInstead}`);

  const ok = await send(inquiryMail(inquiry, seconds ? undefined : "Ohne JavaScript abgeschickt, der Spamschutz hat nur eingeschränkt geprüft."), inquiry.email);
  return ok ? reply(request, 200, "gesendet") : reply(request, 502, `Ihre Nachricht konnte gerade nicht verschickt werden. ${callInstead}`);
}
