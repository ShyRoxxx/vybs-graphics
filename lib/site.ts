const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const site = {
  name: "PRESENCEO",
  claim: "Digital Systems & Growth",
  owner: "Phillip Franke",
  ownerFirstName: "Phillip",
  email: "phillip.creates@icloud.com",
  phone: "+49 176 60193983",
  phoneHref: "tel:+4917660193983",
  /** Neue Domain steht noch nicht fest; bis dahin die verbundene Adresse. */
  url: configuredUrl || "https://www.vybs-graphics.de",
  year: new Date().getFullYear(),
} as const;
