// Every shop link on the site is built from this file. Pages never contain a
// shop URL: they link to /go/<product id>, and src/routes/go.$product.ts sends
// the visitor on. See docs/AFFILIATE.md for how to turn a partnership on.

export type StoreId = "thomann";

type Store = {
  name: string;
  /** Page for a known product path. */
  productUrl: (path: string) => string;
  /** Search page, for products we have no fixed page for. */
  searchUrl: (query: string) => string;
  /**
   * The tracking parameters from the partner programme, e.g. "offid=1&affid=123".
   * Empty = no partnership: links work as plain links and no page calls them affiliate links.
   */
  tracking: string;
};

export const STORES: Record<StoreId, Store> = {
  thomann: {
    name: "Thomann",
    // "intl" sends each visitor to the shop for their own country.
    productUrl: (path) => `https://www.thomann.de/intl/${path}.htm`,
    searchUrl: (query) => `https://www.thomann.de/intl/search_dir.html?sw=${encodeURIComponent(query)}`,
    tracking: "",
  },
};

type Listing = { path: string } | { search: string };

type GearProduct = {
  name: string;
  /** Rounded price in euro including VAT, as seen at Thomann (see PRICES_CHECKED). Left out when we have not seen one. */
  eur?: number;
  /** The first shop listed is the one we link to. */
  shops: Partial<Record<StoreId, Listing>>;
};

/** Shown on the pages. Update it when the prices below are checked again. */
export const PRICES_CHECKED = "2026-12";

export const GEAR = {
  // Acoustic and resonator guitars
  "yamaha-f370": { name: "Yamaha F370", eur: 180, shops: { thomann: { search: "Yamaha F370" } } },
  "yamaha-fg800": { name: "Yamaha FG800", eur: 330, shops: { thomann: { path: "yamaha_fg800_nt_467748" } } },
  "yamaha-fg820-12": { name: "Yamaha FG820-12", eur: 460, shops: { thomann: { path: "yamaha_fg820_12_ntii" } } },
  "harley-benton-n150ce": { name: "Harley Benton N-150CE", eur: 220, shops: { thomann: { search: "Harley Benton N-150CE" } } },
  "gretsch-honey-dipper": { name: "Gretsch G9201 Honey Dipper", eur: 890, shops: { thomann: { path: "gretsch_g9201_honey_dipper" } } },
  "dunlop-202-slide": { name: "Dunlop 202 glass slide", shops: { thomann: { path: "dunlop_202" } } },
  "dunlop-222-slide": { name: "Dunlop 222 metal slide", eur: 15, shops: { thomann: { path: "dunlop_222" } } },
  // Electric guitars and amps
  "harley-benton-te52": { name: "Harley Benton TE-52", eur: 170, shops: { thomann: { path: "harley_benton_hbt1952" } } },
  "harley-benton-te62db": { name: "Harley Benton TE-62DB", eur: 160, shops: { thomann: { path: "harley_benton_te_62db_car" } } },
  "harley-benton-st62": { name: "Harley Benton ST-62", eur: 150, shops: { thomann: { path: "harley_benton_hbms60_vw" } } },
  "harley-benton-sc450-p90": { name: "Harley Benton SC-450 P90 Goldtop", eur: 150, shops: { thomann: { path: "harley_benton_sc_450_p90_gt_classic_series" } } },
  "squier-cv60-custom-tele": { name: "Squier Classic Vibe '60s Custom Telecaster", eur: 410, shops: { thomann: { path: "fender_sq_cv_60s_custom_tele_3_sb" } } },
  "squier-cv60-strat": { name: "Squier Classic Vibe '60s Stratocaster", eur: 420, shops: { thomann: { path: "fender_classic_vibe_60s_strat_lpb" } } },
  "fender-player-ii-tele": { name: "Fender Player II Telecaster", eur: 800, shops: { thomann: { path: "fender_player_ii_tele_rw_pwt" } } },
  "epiphone-les-paul-50s": { name: "Epiphone Les Paul Standard 50s", eur: 670, shops: { thomann: { path: "epiphone_les_paul_standard_50s_wcs_634337" } } },
  "epiphone-sg-standard": { name: "Epiphone SG Standard", eur: 570, shops: { thomann: { path: "epiphone_sg_standard_cherry_ibg" } } },
  "epiphone-flying-v-70s": { name: "Epiphone Flying V 70s", eur: 600, shops: { thomann: { path: "epiphone_flying_v_70s_maui_blue" } } },
  "epiphone-firebird-v": { name: "Epiphone 1963 Firebird V", eur: 1400, shops: { thomann: { path: "epiphone_1963_firebird_v_vibrola_pw" } } },
  "danelectro-59m": { name: "Danelectro 59M NOS+", eur: 600, shops: { thomann: { path: "danelectro_59m_nos_dc_bk" } } },
  "yamaha-pacifica-112": { name: "Yamaha Pacifica 112", eur: 315, shops: { thomann: { path: "yamaha_pacifica_112vm_ib_rl" } } },
  "epiphone-es335": { name: "Epiphone ES-335", shops: { thomann: { path: "epiphone_es_335_ch" } } },
  "boss-katana-mini": { name: "Boss Katana Mini", eur: 110, shops: { thomann: { path: "boss_katana_mini" } } },
  "harley-benton-tube5": { name: "Harley Benton TUBE5 Celestion", eur: 150, shops: { thomann: { path: "harley_benton_tube5_celestion" } } },
  "boss-katana-25": { name: "Boss Katana 25", eur: 200, shops: { thomann: { path: "boss_katana_25" } } },
  "harley-benton-tube15": { name: "Harley Benton TUBE15 Celestion", eur: 270, shops: { thomann: { path: "harley_benton_tube15_celestion" } } },
  "boss-katana-50": { name: "Boss Katana 50 Gen 3", eur: 300, shops: { thomann: { path: "boss_katana_50_gen_3" } } },
  "fender-blues-junior": { name: "Fender Blues Junior IV", eur: 830, shops: { thomann: { path: "fender_blues_junior_iv" } } },
  // Harmonicas
  "hohner-special-20-a": { name: "Hohner Special 20 in A", eur: 33, shops: { thomann: { path: "hohner_special20classic_adur" } } },
  "hohner-special-20-c": { name: "Hohner Special 20 in C", eur: 33, shops: { thomann: { path: "hohner_special_20_classic_cdur_mundharmonika" } } },
  "hohner-marine-band-classic-a": { name: "Hohner Marine Band Classic in A", eur: 33, shops: { thomann: { path: "hohner_marine_band_classic_a" } } },
  "hohner-marine-band-deluxe-a": { name: "Hohner Marine Band Deluxe in A", eur: 48, shops: { thomann: { path: "hohner_marine_band_deluxe_a" } } },
  "lee-oskar-c": { name: "Lee Oskar Major Diatonic", eur: 42, shops: { thomann: { path: "lee_oskar_cdur_major_diatonic_797003" } } },
  "seydel-session-steel": { name: "Seydel Session Steel", eur: 50, shops: { thomann: { path: "ca_seydel_soehne_session_steel_c" } } },
  "hohner-crossover-a": { name: "Hohner Marine Band Crossover", eur: 62, shops: { thomann: { path: "hohner_marine_band_crossover_a" } } },
  // Bass
  "harley-benton-pb50": { name: "Harley Benton PB-50", eur: 120, shops: { thomann: { path: "harley_benton_pb_50_sb_vintage_series" } } },
  "squier-affinity-pj": { name: "Squier Affinity P Bass PJ", eur: 270, shops: { thomann: { path: "fender_sq_affinity_p_bass_pj_lpb" } } },
  "fender-player-ii-p": { name: "Fender Player II P Bass", eur: 910, shops: { thomann: { path: "fender_player_ii_p_bass_rw_3ts" } } },
  // Drums
  "millenium-focus-20": { name: "Millenium Focus 20", eur: 300, shops: { thomann: { path: "millenium_focus_20_drum_set_black" } } },
  "millenium-mps150x": { name: "Millenium MPS-150X", eur: 300, shops: { thomann: { path: "millenium_mps_150x_e_drum_mesh_set" } } },
  "gretsch-catalina-jazz": { name: "Gretsch Catalina Club Jazz", eur: 900, shops: { thomann: { path: "gretsch_catalina_club_jazz_ysf" } } },
  // Piano
  "casio-cdp-s110": { name: "Casio CDP-S110", eur: 300, shops: { thomann: { path: "casio_cdp_s110_bk" } } },
  "roland-fp-10": { name: "Roland FP-10", eur: 410, shops: { thomann: { search: "Roland FP-10" } } },
  "roland-fp-40": { name: "Roland FP-40", eur: 780, shops: { thomann: { path: "roland_fp_40_bk" } } },
} satisfies Record<string, GearProduct>;

export type GearId = keyof typeof GEAR;

export function findGear(id: string): GearProduct | undefined {
  return Object.hasOwn(GEAR, id) ? GEAR[id as GearId] : undefined;
}

function shopFor(product: GearProduct): { id: StoreId; store: Store; listing: Listing } {
  const [id, listing] = Object.entries(product.shops)[0] as [StoreId, Listing];
  return { id, store: STORES[id], listing };
}

export function shopInfo(id: GearId): { name: string; affiliate: boolean } {
  const { store } = shopFor(GEAR[id]);
  return { name: store.name, affiliate: store.tracking !== "" };
}

/** The link used on pages. `from` is the page's slug and becomes utm_campaign. */
export function gearPath(id: GearId, from: string): string {
  return `/go/${id}?from=${from}`;
}

/** The shop's own address, with utm and partner parameters. */
export function shopUrl(product: GearProduct, from: string | null): string {
  const { store, listing } = shopFor(product);
  const url = new URL("path" in listing ? store.productUrl(listing.path) : store.searchUrl(listing.search));
  url.searchParams.set("utm_source", "slow-blues.com");
  url.searchParams.set("utm_medium", store.tracking ? "affiliate" : "referral");
  if (from && /^[a-z0-9-]{1,80}$/.test(from)) url.searchParams.set("utm_campaign", from);
  for (const [key, value] of new URLSearchParams(store.tracking)) url.searchParams.set(key, value);
  return url.toString();
}
