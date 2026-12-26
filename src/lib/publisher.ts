import type { ArtistLocale } from "@/lib/locale";

/**
 * Publisher details shown in the footer, on the legal pages, /about and
 * /contact, and in the site-wide Organization schema. Change them here.
 */
export const PUBLISHER = {
  name: "Kjell Mersland",
  editor: "Kjell Mersland",
  email: "support@slow-blues.com",
  // The postal address German law (Impressum, § 5 DDG) and the Thomann programme ask for.
  // Everything here is public. While `street` is empty, only the country is shown.
  address: { street: "", postalCode: "", city: "" },
  /** VAT number (USt-IdNr. / NIP), if there is one. */
  vatId: "",
  countryCode: "PL",
  country: { no: "Polen", en: "Poland", sv: "Polen", de: "Polen", pl: "Polska" },
};

/** The address line by line, ending with the country. */
export function publisherAddress(locale: ArtistLocale): string[] {
  const { street, postalCode, city } = PUBLISHER.address;
  return [...(street ? [street, `${postalCode} ${city}`.trim()] : []), PUBLISHER.country[locale]];
}

/** The same as schema.org PostalAddress. */
export function publisherPostalAddress() {
  const { street, postalCode, city } = PUBLISHER.address;
  return {
    "@type": "PostalAddress",
    ...(street ? { streetAddress: street, postalCode, addressLocality: city } : {}),
    addressCountry: PUBLISHER.countryCode,
  };
}
