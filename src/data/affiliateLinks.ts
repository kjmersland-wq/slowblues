import type { GearId, MakerId } from "./gearLinks";

// Paste partner links here. This is the only file to change when you join or leave a programme.
//
// Pages never contain these links. They point to /go/<product>, and src/routes/go.$product.ts
// sends the reader on. For each click it goes through the networks below from the top, and
// inside a network it takes the first of these that is filled in:
//
//   1. products  a tracking link for that exact product
//   2. deepLink  a link that can lead to any product; write {url} where the shop address goes
//   3. brands    a tracking link for the brand, used for all its products
//   4. params    parameters added to the ordinary Thomann address
//
// With nothing filled in, the reader goes straight to the product at Thomann.
//
// Links are per country: { NO: "https://…", DE: "https://…", default: "https://…" }.
// The country is where the reader is, not the language of the page. "default" covers the rest.

type Country = "NO" | "SE" | "DK" | "FI" | "DE" | "AT" | "CH" | "PL" | "GB" | "IE" | "NL" | "BE" | "FR" | "ES" | "IT" | "US";
export type LinksByCountry = Partial<Record<Country | "default", string>>;

export type AffiliateNetwork = {
  name: string;
  products?: Partial<Record<GearId, LinksByCountry>>;
  deepLink?: LinksByCountry;
  brands?: Partial<Record<MakerId, LinksByCountry>>;
  params?: string;
};

/** The first network with a usable link wins, so put the one you prefer on top. */
export const AFFILIATE_NETWORKS: AffiliateNetwork[] = [
  {
    // Direct partnership. Copy the parameters exactly as the partner programme gives them,
    // for example params: "offid=1&affid=123".
    name: "Thomann",
    params: "",
  },
  {
    name: "MyLead",
    deepLink: {
      // default: "https://…{url}",
    },
    products: {
      // "hohner-special-20-c": { NO: "https://…", DE: "https://…", default: "https://…" },
    },
    brands: {
      // fender: { default: "https://…" },
    },
  },
  {
    name: "Sovrn",
    deepLink: {
      // default: "https://…{url}",
    },
  },
];
