import { AFFILIATE_NETWORKS } from "./affiliateLinks";

// The products we link to in a shop. Pages never contain a shop URL: they link to
// /go/<product id>, and src/routes/go.$product.ts sends the visitor on. Partner links
// are pasted in ./affiliateLinks.ts. See docs/AFFILIATE.md.

type StoreId = "thomann";

type Store = {
  name: string;
  /** Page for a known product path. */
  productUrl: (path: string) => string;
  /** Search page, for products we have no fixed page for. */
  searchUrl: (query: string) => string;
};

const STORES: Record<StoreId, Store> = {
  thomann: {
    name: "Thomann",
    // "intl" sends each visitor to the shop for their own country.
    productUrl: (path) => `https://www.thomann.de/intl/${path}.htm`,
    searchUrl: (query) => `https://www.thomann.de/intl/search_dir.html?sw=${encodeURIComponent(query)}`,
  },
};

type Listing = { path: string } | { search: string };

export type MakerId =
  | "boss" | "casio" | "daddario" | "danelectro" | "dunlop" | "epiphone" | "fender" | "gibson" | "gretsch" | "harley-benton" | "hohner" | "ibanez" | "korg" | "lee-oskar"
  | "ludwig" | "marshall" | "millenium" | "pro-snake" | "roland" | "seydel" | "shure" | "squier" | "tc-electronic" | "vox" | "yamaha";

/**
 * Shown as €, €€ or €€€. The site never states a price, because it would soon be wrong.
 * Harmonicas, slides, microphones and accessories: under 40, 40 to 100, over 100 euros.
 * Pedals: under 60, 60 to 150, over 150 euros.
 * Everything else: under 250, 250 to 700, over 700 euros.
 */
export type PriceTier = 1 | 2 | 3;

type GearProduct = {
  name: string;
  maker: MakerId;
  tier: PriceTier;
  /** The first shop listed is the one we link to. */
  shops: Partial<Record<StoreId, Listing>>;
};

export const GEAR = {
  // Acoustic and resonator guitars
  "yamaha-f370": { name: "Yamaha F370", maker: "yamaha", tier: 1, shops: { thomann: { search: "Yamaha F370" } } },
  "yamaha-fg800": { name: "Yamaha FG800", maker: "yamaha", tier: 2, shops: { thomann: { path: "yamaha_fg800_nt_467748" } } },
  "yamaha-fg820-12": { name: "Yamaha FG820-12", maker: "yamaha", tier: 2, shops: { thomann: { path: "yamaha_fg820_12_ntii" } } },
  "harley-benton-n150ce": { name: "Harley Benton N-150CE", maker: "harley-benton", tier: 1, shops: { thomann: { search: "Harley Benton N-150CE" } } },
  "gretsch-honey-dipper": { name: "Gretsch G9201 Honey Dipper", maker: "gretsch", tier: 3, shops: { thomann: { path: "gretsch_g9201_honey_dipper" } } },
  "dunlop-202-slide": { name: "Dunlop 202 glass slide", maker: "dunlop", tier: 1, shops: { thomann: { path: "dunlop_202" } } },
  "dunlop-222-slide": { name: "Dunlop 222 metal slide", maker: "dunlop", tier: 1, shops: { thomann: { path: "dunlop_222" } } },
  // Electric guitars and amps
  "harley-benton-te52": { name: "Harley Benton TE-52", maker: "harley-benton", tier: 1, shops: { thomann: { path: "harley_benton_hbt1952" } } },
  "harley-benton-te62db": { name: "Harley Benton TE-62DB", maker: "harley-benton", tier: 1, shops: { thomann: { path: "harley_benton_te_62db_car" } } },
  "harley-benton-st62": { name: "Harley Benton ST-62", maker: "harley-benton", tier: 1, shops: { thomann: { path: "harley_benton_hbms60_vw" } } },
  "harley-benton-sc450-p90": { name: "Harley Benton SC-450 P90 Goldtop", maker: "harley-benton", tier: 1, shops: { thomann: { path: "harley_benton_sc_450_p90_gt_classic_series" } } },
  "harley-benton-hb35plus": { name: "Harley Benton HB-35Plus", maker: "harley-benton", tier: 1, shops: { thomann: { path: "harley_benton_hb_35plus_cherry" } } },
  "squier-cv60-custom-tele": { name: "Squier Classic Vibe '60s Custom Telecaster", maker: "squier", tier: 2, shops: { thomann: { path: "fender_sq_cv_60s_custom_tele_3_sb" } } },
  "squier-cv60-strat": { name: "Squier Classic Vibe '60s Stratocaster", maker: "squier", tier: 2, shops: { thomann: { path: "fender_classic_vibe_60s_strat_lpb" } } },
  "fender-player-ii-tele": { name: "Fender Player II Telecaster", maker: "fender", tier: 3, shops: { thomann: { path: "fender_player_ii_tele_rw_pwt" } } },
  "epiphone-les-paul-50s": { name: "Epiphone Les Paul Standard 50s", maker: "epiphone", tier: 2, shops: { thomann: { path: "epiphone_les_paul_standard_50s_wcs_634337" } } },
  "epiphone-sg-standard": { name: "Epiphone SG Standard", maker: "epiphone", tier: 2, shops: { thomann: { path: "epiphone_sg_standard_cherry_ibg" } } },
  "epiphone-flying-v-70s": { name: "Epiphone Flying V 70s", maker: "epiphone", tier: 2, shops: { thomann: { path: "epiphone_flying_v_70s_maui_blue" } } },
  "epiphone-firebird-v": { name: "Epiphone 1963 Firebird V", maker: "epiphone", tier: 3, shops: { thomann: { path: "epiphone_1963_firebird_v_vibrola_pw" } } },
  "danelectro-59m": { name: "Danelectro 59M NOS+", maker: "danelectro", tier: 2, shops: { thomann: { path: "danelectro_59m_nos_dc_bk" } } },
  "yamaha-pacifica-112": { name: "Yamaha Pacifica 112", maker: "yamaha", tier: 2, shops: { thomann: { path: "yamaha_pacifica_112vm_ib_rl" } } },
  "epiphone-es335": { name: "Epiphone ES-335", maker: "epiphone", tier: 2, shops: { thomann: { path: "epiphone_es_335_ch" } } },
  "boss-katana-mini": { name: "Boss Katana Mini", maker: "boss", tier: 1, shops: { thomann: { path: "boss_katana_mini" } } },
  "harley-benton-tube5": { name: "Harley Benton TUBE5 Celestion", maker: "harley-benton", tier: 1, shops: { thomann: { path: "harley_benton_tube5_celestion" } } },
  "boss-katana-25": { name: "Boss Katana 25", maker: "boss", tier: 1, shops: { thomann: { path: "boss_katana_25" } } },
  "harley-benton-tube15": { name: "Harley Benton TUBE15 Celestion", maker: "harley-benton", tier: 2, shops: { thomann: { path: "harley_benton_tube15_celestion" } } },
  "boss-katana-50": { name: "Boss Katana 50 Gen 3", maker: "boss", tier: 2, shops: { thomann: { path: "boss_katana_50_gen_3" } } },
  "fender-blues-junior": { name: "Fender Blues Junior IV", maker: "fender", tier: 3, shops: { thomann: { path: "fender_blues_junior_iv" } } },
  "gibson-les-paul-studio": { name: "Gibson Les Paul Studio", maker: "gibson", tier: 3, shops: { thomann: { path: "gibson_les_paul_studio_wine_red" } } },
  "gibson-les-paul-50s": { name: "Gibson Les Paul Standard 50s", maker: "gibson", tier: 3, shops: { thomann: { path: "gibson_les_paul_standard_50s_gt" } } },
  "gibson-es335": { name: "Gibson ES-335 Satin", maker: "gibson", tier: 3, shops: { thomann: { path: "gibson_es_335_satin_cherry" } } },
  "marshall-dsl5cr": { name: "Marshall DSL5CR", maker: "marshall", tier: 2, shops: { thomann: { path: "marshall_dsl5cr" } } },
  "marshall-origin-20c": { name: "Marshall Origin 20C", maker: "marshall", tier: 2, shops: { thomann: { path: "marshall_origin_20c_combo" } } },
  "marshall-dsl20cr": { name: "Marshall DSL20CR", maker: "marshall", tier: 2, shops: { thomann: { path: "marshall_dsl20cr" } } },
  "marshall-st20c": { name: "Marshall Studio JTM ST20C", maker: "marshall", tier: 3, shops: { thomann: { path: "marshall_studio_jtm_st20c_combo" } } },
  "vox-pathfinder-10": { name: "Vox Pathfinder 10", maker: "vox", tier: 1, shops: { thomann: { path: "vox_pathfinder" } } },
  "vox-cambridge-50": { name: "Vox Cambridge 50", maker: "vox", tier: 2, shops: { thomann: { path: "vox_cambridge_50" } } },
  "vox-ac15-c1": { name: "Vox AC15 C1", maker: "vox", tier: 3, shops: { thomann: { path: "vox_ac15_cc1" } } },
  "vox-ac30-c2": { name: "Vox AC30 C2", maker: "vox", tier: 3, shops: { thomann: { path: "vox_ac30_c2_gitarrencombo" } } },
  // Pedals
  "ibanez-ts-mini": { name: "Ibanez TS Mini Tube Screamer", maker: "ibanez", tier: 2, shops: { thomann: { path: "ibanez_ts_mini" } } },
  "boss-bd2": { name: "Boss BD-2 Blues Driver", maker: "boss", tier: 2, shops: { thomann: { path: "boss_bd2_blues_driver" } } },
  "tc-hof2-mini": { name: "TC Electronic Hall of Fame 2 Mini", maker: "tc-electronic", tier: 2, shops: { thomann: { path: "tc_electronic_hall_of_fame_2_mini_reverb" } } },
  // Accessories
  "korg-pitchclip-2": { name: "Korg Pitchclip 2", maker: "korg", tier: 1, shops: { thomann: { path: "korg_pc_2_pitchclip" } } },
  "daddario-exl110": { name: "D'Addario EXL110 strings", maker: "daddario", tier: 1, shops: { thomann: { path: "daddario_exl110" } } },
  "dunlop-tortex-088": { name: "Dunlop Tortex 0.88 mm, 12 picks", maker: "dunlop", tier: 1, shops: { thomann: { path: "dunlop_tortex_standard" } } },
  "pro-snake-cable-3m": { name: "pro snake guitar cable, 3 m", maker: "pro-snake", tier: 1, shops: { thomann: { path: "pro_snake_tpi_3" } } },
  "dunlop-trigger-fly": { name: "Dunlop Trigger Fly capo", maker: "dunlop", tier: 1, shops: { thomann: { path: "dunlop_trigger_fly_capo_bk" } } },
  // Harmonicas
  "hohner-special-20-a": { name: "Hohner Special 20 in A", maker: "hohner", tier: 1, shops: { thomann: { path: "hohner_special20classic_adur" } } },
  "hohner-special-20-c": { name: "Hohner Special 20 in C", maker: "hohner", tier: 1, shops: { thomann: { path: "hohner_special_20_classic_cdur_mundharmonika" } } },
  "hohner-marine-band-classic-a": { name: "Hohner Marine Band Classic in A", maker: "hohner", tier: 1, shops: { thomann: { path: "hohner_marine_band_classic_a" } } },
  "hohner-marine-band-deluxe-a": { name: "Hohner Marine Band Deluxe in A", maker: "hohner", tier: 2, shops: { thomann: { path: "hohner_marine_band_deluxe_a" } } },
  "lee-oskar-c": { name: "Lee Oskar Major Diatonic", maker: "lee-oskar", tier: 2, shops: { thomann: { path: "lee_oskar_cdur_major_diatonic_797003" } } },
  "seydel-session-steel": { name: "Seydel Session Steel", maker: "seydel", tier: 2, shops: { thomann: { path: "ca_seydel_soehne_session_steel_c" } } },
  "hohner-crossover-a": { name: "Hohner Marine Band Crossover", maker: "hohner", tier: 2, shops: { thomann: { path: "hohner_marine_band_crossover_a" } } },
  "lee-oskar-natural-minor-a": { name: "Lee Oskar Natural Minor in A", maker: "lee-oskar", tier: 2, shops: { thomann: { path: "lee_oskar_amoll_natural_minor_797030" } } },
  "lee-oskar-melody-maker-a": { name: "Lee Oskar Melody Maker in A", maker: "lee-oskar", tier: 2, shops: { thomann: { path: "lee_oskar_adur_melodymaker_797020" } } },
  // Microphones
  "shure-sm57": { name: "Shure SM57 LC", maker: "shure", tier: 2, shops: { thomann: { path: "shure_sm57_lc" } } },
  "shure-sm58": { name: "Shure SM58 LC", maker: "shure", tier: 2, shops: { thomann: { path: "shure_sm58" } } },
  "shure-520dx": { name: "Shure 520DX Green Bullet", maker: "shure", tier: 3, shops: { thomann: { path: "shure_520_dx" } } },
  // Bass
  "harley-benton-pb50": { name: "Harley Benton PB-50", maker: "harley-benton", tier: 1, shops: { thomann: { path: "harley_benton_pb_50_sb_vintage_series" } } },
  "squier-affinity-pj": { name: "Squier Affinity P Bass PJ", maker: "squier", tier: 2, shops: { thomann: { path: "fender_sq_affinity_p_bass_pj_lpb" } } },
  "fender-player-ii-p": { name: "Fender Player II P Bass", maker: "fender", tier: 3, shops: { thomann: { path: "fender_player_ii_p_bass_rw_3ts" } } },
  // Drums
  "millenium-focus-20": { name: "Millenium Focus 20", maker: "millenium", tier: 2, shops: { thomann: { path: "millenium_focus_20_drum_set_black" } } },
  "millenium-mps150x": { name: "Millenium MPS-150X", maker: "millenium", tier: 2, shops: { thomann: { path: "millenium_mps_150x_e_drum_mesh_set" } } },
  "gretsch-catalina-jazz": { name: "Gretsch Catalina Club Jazz", maker: "gretsch", tier: 3, shops: { thomann: { path: "gretsch_catalina_club_jazz_ysf" } } },
  "gretsch-renown-jazz": { name: "Gretsch Renown Maple Jazz", maker: "gretsch", tier: 3, shops: { thomann: { path: "gretsch_drums_renown_maple_jazz_pw" } } },
  "gretsch-broadkaster-jazz": { name: "Gretsch Broadkaster SB Jazz", maker: "gretsch", tier: 3, shops: { thomann: { path: "gretsch_broadkaster_sb_jazz_walnut" } } },
  "ludwig-breakbeats": { name: "Ludwig Breakbeats", maker: "ludwig", tier: 2, shops: { thomann: { path: "ludwig_breakbeats_frosted_sparkle" } } },
  "ludwig-supralite": { name: "Ludwig Supralite 14\" x 6.5\"", maker: "ludwig", tier: 2, shops: { thomann: { path: "ludwig_14_x65_supralite" } } },
  "ludwig-supraphonic": { name: "Ludwig LM402 Supraphonic", maker: "ludwig", tier: 3, shops: { thomann: { path: "ludwig_lm402_14x65_supra_phonic" } } },
  "ludwig-black-beauty": { name: "Ludwig LB417 Black Beauty", maker: "ludwig", tier: 3, shops: { thomann: { path: "ludwig_lb417_14x65_black_beauty" } } },
  // Piano
  "casio-cdp-s110": { name: "Casio CDP-S110", maker: "casio", tier: 2, shops: { thomann: { path: "casio_cdp_s110_bk" } } },
  "roland-fp-10": { name: "Roland FP-10", maker: "roland", tier: 2, shops: { thomann: { search: "Roland FP-10" } } },
  "roland-fp-40": { name: "Roland FP-40", maker: "roland", tier: 3, shops: { thomann: { path: "roland_fp_40_bk" } } },
} satisfies Record<string, GearProduct>;

export type GearId = keyof typeof GEAR;

export const isGearId = (id: string): id is GearId => Object.hasOwn(GEAR, id);

const shopFor = (id: GearId) => Object.entries(GEAR[id].shops)[0] as [StoreId, Listing];

export const shopName = (id: GearId): string => STORES[shopFor(id)[0]].name;

/** The link used on pages. `from` is the page's slug and becomes utm_campaign. */
export function gearPath(id: GearId, from: string): string {
  return `/go/${id}?from=${from}`;
}

const isWebAddress = (link: string) => link.startsWith("https://") && URL.canParse(link);

/** Where a click ends up: a partner link from ./affiliateLinks.ts, or else the shop's own address. */
export function shopUrl(id: GearId, from: string | null, country: string | null): string {
  const [store, listing] = shopFor(id);
  const url = new URL("path" in listing ? STORES[store].productUrl(listing.path) : STORES[store].searchUrl(listing.search));

  for (const { products, deepLink, brands, params } of AFFILIATE_NETWORKS) {
    const pick = (links: Record<string, string | undefined> | undefined) => (country && links?.[country]) || links?.default;
    const links = [pick(products?.[id]), pick(deepLink)?.replace("{url}", encodeURIComponent(url.href)), pick(brands?.[GEAR[id].maker])];
    const link = links.find((l) => l && isWebAddress(l));
    if (link) return link;
    if (params) {
      for (const [key, value] of new URLSearchParams(params)) url.searchParams.set(key, value);
      return withUtm(url, "affiliate", from);
    }
  }
  return withUtm(url, "referral", from);
}

function withUtm(url: URL, medium: string, from: string | null): string {
  url.searchParams.set("utm_source", "slow-blues.com");
  url.searchParams.set("utm_medium", medium);
  if (from && /^[a-z0-9-]{1,80}$/.test(from)) url.searchParams.set("utm_campaign", from);
  return url.href;
}
