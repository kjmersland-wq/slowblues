import type { GearId, MakerId, ShopCountry } from "./gearLinks";

// Partner links are switched on here, and only here.
//
// Pages never contain these links. They point to /go/<product>, and src/routes/go.$product.ts
// sends the reader on to the Gear4music shop for their language. With nothing filled in below,
// that is an ordinary link and the site says so. As soon as something is filled in, every
// label on the site changes to "Affiliate link" (see PARTNER_LINKS_ON).

/**
 * Gear4music runs its partner programme through Awin, with one programme per country.
 * To switch it on: put your Awin publisher id in publisherId, and add each country to
 * approved when Gear4music has accepted you there, for example ["GB", "NO", "SE"].
 */
export const AWIN: { publisherId: string; approved: ShopCountry[]; programmes: Partial<Record<ShopCountry, string>> } = {
  publisherId: "3206046",
  approved: [],
  // The programme numbers, from Awin's own pages on 29 December 2026.
  programmes: { GB: "1117", DE: "27578", BE: "27580", ES: "27584", IT: "27590", NL: "27592", PL: "27598", DK: "27600", NO: "27602", SE: "27606" },
};

/** One link per shop: { NO: "https://…", DE: "https://…", default: "https://…" }. "default" covers the rest. */
export type LinksByCountry = Partial<Record<ShopCountry | "default", string>>;

/**
 * Other networks, used where Awin is not. The first of these that is filled in wins:
 *   1. products  a tracking link for that exact product
 *   2. deepLink  a link that can lead to any product; write {url} where the shop address goes
 *   3. brands    a tracking link for the brand, used for all its products
 */
export type AffiliateNetwork = {
  name: string;
  products?: Partial<Record<GearId, LinksByCountry>>;
  deepLink?: LinksByCountry;
  brands?: Partial<Record<MakerId, LinksByCountry>>;
};

/** The first network with a usable link wins, so put the one you prefer on top. */
export const AFFILIATE_NETWORKS: AffiliateNetwork[] = [
  { name: "MyLead", deepLink: {}, products: {}, brands: {} },
  { name: "Sovrn", deepLink: {} },
];

const filledIn = (links: LinksByCountry | undefined) => Object.values(links ?? {}).some(Boolean);

/** True when at least one shop link can earn us money. Then all shop links are marked as advertising. */
export const PARTNER_LINKS_ON: boolean =
  (AWIN.publisherId !== "" && AWIN.approved.length > 0) ||
  AFFILIATE_NETWORKS.some(({ products, deepLink, brands }) => filledIn(deepLink) || [...Object.values(products ?? {}), ...Object.values(brands ?? {})].some(filledIn));
