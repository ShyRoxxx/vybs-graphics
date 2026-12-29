const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const site = {
  name: "PRESENCEO",
  claim: "Digital Systems & Growth",
  owner: "Phillip Franke",
  /** Rechtlicher Name laut Kundenstammdaten */
  legalName: "Phillip Franke Grafikdesign",
  street: "Hoher Kamp 40",
  zip: "30855",
  city: "Langenhagen",
  /** Lage der Anschrift laut OpenStreetMap, für die strukturierten Daten */
  geo: { lat: 52.46434, lng: 9.75003 },
  email: "phillip.creates@icloud.com",
  phone: "+49 176 60193983",
  phoneHref: "tel:+4917660193983",
  /** Kommt aus NEXT_PUBLIC_SITE_URL, sonst die verbundene Adresse. */
  url: configuredUrl || "https://www.vybs-graphics.de",
} as const;

/** Nur die Vorschau bleibt aus den Suchmaschinen draußen. */
export const isPreview = process.env.VERCEL_ENV === "preview";
