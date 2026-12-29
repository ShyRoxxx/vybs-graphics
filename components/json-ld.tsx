import { site } from "@/lib/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

/** Der Betrieb, auf jeder Seite gleich. */
export const business = {
  "@type": "ProfessionalService",
  "@id": `${site.url}/#betrieb`,
  name: site.name,
  legalName: site.legalName,
  slogan: site.claim,
  description: "PRESENCEO ist ein CRM für kleine und mittlere Betriebe in Planung, mit Erweiterungen für Automatisierung, Auswertung und das Google-Profil.",
  url: site.url,
  logo: `${site.url}/brand/presenceo-logo.svg`,
  image: `${site.url}/opengraph-image`,
  telephone: site.phone,
  email: site.email,
  founder: { "@type": "Person", name: site.owner },
  address: { "@type": "PostalAddress", streetAddress: site.street, postalCode: site.zip, addressLocality: site.city, addressRegion: "Niedersachsen", addressCountry: "DE" },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
};

export function Breadcrumb({ name, path }: { name: string; path: string }) {
  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Startseite", item: site.url },
          { "@type": "ListItem", position: 2, name, item: `${site.url}${path}` },
        ],
      }}
    />
  );
}
