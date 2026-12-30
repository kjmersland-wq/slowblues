import { AFFILIATE_NETWORKS, AWIN, PARTNER_LINKS_ON } from "./affiliateLinks";
import type { ArtistLocale } from "@/lib/locale";

// The products we link to at Gear4music. Pages never contain a shop URL: they link to
// /go/<product id>, and src/routes/go.$product.ts sends the visitor on. Partner links
// are switched on in ./affiliateLinks.ts. See docs/AFFILIATE.md.

export const SHOP_NAME = "Gear4music";

/**
 * Gear4music has one shop per country. A product has the same code in all of them, but the
 * category in the address is translated, and a wrong one gives an error page.
 * Checked against the hreflang links in the shop on 29 December 2026.
 */
const CATEGORIES = {
  guitar: { en: "Guitar-and-Bass", no: "Gitar-and-Bass", sv: "Gitarr-bas", de: "Gitarre-and-Bass", pl: "Gitara-i-instrumenty-basowe" },
  wind: {
    en: "Woodwind-Brass-Strings",
    no: "Treblaseinstrumenter-messinginstrumenter-strengeinstrumenter",
    sv: "Trablas--massing--stranginstrument",
    de: "Holzblaser-Blechblaser-Streichinstrumente",
    pl: "Instrumenty-dte-drewniane-dte-blaszane-I-smyczkowe",
  },
  drums: { en: "Drums-and-Percussion", no: "Trommer-and-slagverk", sv: "Trummor", de: "Drums-and-Percussion", pl: "Perkusja-i-instrumenty-perkusyjne" },
  keys: { en: "Keyboards-and-Pianos", no: "Keyboard-and-pianoer", sv: "Keyboards-and-pianon", de: "Keyboards-and-Klaviere", pl: "Keyboard-y-i-pianina" },
  pa: { en: "PA-DJ-and-Lighting", no: "PA-DJ-and-belysning", sv: "PA-DJ-and-belysning", de: "PA-DJ-and-Lichttechnik", pl: "PA-DJ-and-owietlenie" },
  recording: { en: "Recording-and-Computers", no: "Opptak-og-datamaskiner", sv: "Inspelning-and-datorer", de: "Recording-and-Computer", pl: "Nagrywanie-i-komputery" },
} satisfies Record<string, Record<ArtistLocale, string>>;

/** The countries with their own shop. All but GB, IE and US have an English version under /en/. */
const LOCAL_SHOPS = ["NO", "SE", "DK", "FI", "DE", "AT", "CH", "PL", "NL", "BE", "FR", "ES", "IT", "PT", "CZ", "SK", "SI"] as const;
export type ShopCountry = (typeof LOCAL_SHOPS)[number] | "GB" | "IE" | "US";

/** The language of the page picks the shop. English is read everywhere, so there the reader's country does. */
function shopFor(locale: ArtistLocale, country: string | null): { country: ShopCountry; root: string } {
  if (locale === "en") {
    if (country === "US") return { country, root: "https://www.gear4music.com/us/en" };
    if (country === "IE") return { country, root: "https://www.gear4music.ie" };
    const local = LOCAL_SHOPS.find((c) => c === country);
    return local ? { country: local, root: `https://www.gear4music.${local.toLowerCase()}/en` } : { country: "GB", root: "https://www.gear4music.com" };
  }
  const german = country === "AT" || country === "CH" ? country : "DE";
  const shop = ({ no: "NO", sv: "SE", de: german, pl: "PL" } as const)[locale];
  return { country: shop, root: `https://www.gear4music.${shop.toLowerCase()}/${locale}` };
}

export type MakerId =
  | "boss" | "casio" | "daddario" | "danelectro" | "dunlop" | "epiphone" | "fender" | "gear4music" | "gibson" | "gretsch" | "hartwood" | "hohner" | "ibanez" | "korg" | "laney"
  | "advance" | "alto" | "ampeg" | "behringer" | "crumar" | "fishman" | "km" | "kna" | "meinl" | "nord" | "orange" | "pageflip" | "premier" | "remo" | "vic-firth" | "zildjian"
  | "lee-oskar" | "ludwig" | "marshall" | "roland" | "seydel" | "shure" | "squier" | "tc-electronic" | "vox" | "yamaha";

/**
 * Shown as €, €€ or €€€. The site never states a price, because it would soon be wrong.
 * Harmonicas, slides, microphones, strings, sticks and accessories: under 40, 40 to 100, over 100 euros.
 * Pedals: under 60, 60 to 150, over 150 euros.
 * Everything else: under 250, 250 to 700, over 700 euros.
 */
export type PriceTier = 1 | 2 | 3;

type GearProduct = {
  name: string;
  maker: MakerId;
  tier: PriceTier;
  category: keyof typeof CATEGORIES;
  /** The last part of the product's address, the same in every country. */
  code: string;
};

export const GEAR = {
  // Acoustic and resonator guitars
  "yamaha-f370": { name: "Yamaha F370", maker: "yamaha", tier: 1, category: "guitar", code: "739" },
  "yamaha-fg800": { name: "Yamaha FG800", maker: "yamaha", tier: 2, category: "guitar", code: "33HM" },
  "yamaha-fg820-12": { name: "Yamaha FG820-12", maker: "yamaha", tier: 2, category: "guitar", code: "3OMT" },
  "hartwood-electro-resonator": { name: "Hartwood Electro Resonator", maker: "hartwood", tier: 2, category: "guitar", code: "6TR0" },
  "gretsch-honey-dipper": { name: "Gretsch G9201 Honey Dipper", maker: "gretsch", tier: 3, category: "guitar", code: "2608" },
  "dunlop-202-slide": { name: "Dunlop 202 glass slide", maker: "dunlop", tier: 1, category: "guitar", code: "2PT8" },
  "dunlop-222-slide": { name: "Dunlop 222 metal slide", maker: "dunlop", tier: 1, category: "guitar", code: "7CY" },
  // Electric guitars and amps
  "knoxville-electric": { name: "Knoxville Electric Guitar", maker: "gear4music", tier: 1, category: "guitar", code: "7J6J" },
  "knoxville-electric-red": { name: "Knoxville Electric Guitar, red", maker: "gear4music", tier: 1, category: "guitar", code: "722W" },
  "la-select-electric": { name: "LA Select Electric Guitar", maker: "gear4music", tier: 1, category: "guitar", code: "64EM" },
  "epiphone-lp-special": { name: "Epiphone Les Paul Special Double Cut", maker: "epiphone", tier: 2, category: "guitar", code: "7D3Q" },
  "epiphone-es339": { name: "Epiphone ES-339", maker: "epiphone", tier: 2, category: "guitar", code: "85I8" },
  "squier-cv60-custom-tele": { name: "Squier Classic Vibe '60s Custom Telecaster", maker: "squier", tier: 2, category: "guitar", code: "2ZXV" },
  "squier-cv60-strat": { name: "Squier Classic Vibe '60s Stratocaster", maker: "squier", tier: 2, category: "guitar", code: "2ZY1" },
  "fender-player-ii-tele": { name: "Fender Player II Telecaster", maker: "fender", tier: 3, category: "guitar", code: "6HU3" },
  "epiphone-les-paul-50s": { name: "Epiphone Les Paul Standard 50s", maker: "epiphone", tier: 2, category: "guitar", code: "7D3A" },
  "epiphone-sg-standard": { name: "Epiphone SG Standard", maker: "epiphone", tier: 2, category: "guitar", code: "7D3L" },
  "epiphone-flying-v-70s": { name: "Epiphone Flying V 70s", maker: "epiphone", tier: 2, category: "guitar", code: "7DE9" },
  "epiphone-firebird-v": { name: "Epiphone 1963 Firebird V", maker: "epiphone", tier: 3, category: "guitar", code: "6YLH" },
  "danelectro-59m": { name: "Danelectro 59M NOS+", maker: "danelectro", tier: 2, category: "guitar", code: "7QS3" },
  "yamaha-pacifica-112": { name: "Yamaha Pacifica 112", maker: "yamaha", tier: 2, category: "guitar", code: "3SKY" },
  "epiphone-es335": { name: "Epiphone ES-335", maker: "epiphone", tier: 2, category: "guitar", code: "85FJ" },
  "boss-katana-mini": { name: "Boss Katana Mini", maker: "boss", tier: 1, category: "guitar", code: "20U8" },
  "boss-katana-25": { name: "Boss Katana 25", maker: "boss", tier: 1, category: "guitar", code: "8KNS" },
  "laney-cub-super12": { name: "Laney CUB SUPER12", maker: "laney", tier: 2, category: "guitar", code: "3AR2" },
  "boss-katana-50": { name: "Boss Katana 50 Gen 3", maker: "boss", tier: 2, category: "guitar", code: "6E94" },
  "fender-blues-junior": { name: "Fender Blues Junior IV", maker: "fender", tier: 3, category: "guitar", code: "28KX" },
  "gibson-les-paul-studio": { name: "Gibson Les Paul Studio", maker: "gibson", tier: 3, category: "guitar", code: "6SE0" },
  "gibson-les-paul-50s": { name: "Gibson Les Paul Standard 50s", maker: "gibson", tier: 3, category: "guitar", code: "74LL" },
  "gibson-es335": { name: "Gibson ES-335", maker: "gibson", tier: 3, category: "guitar", code: "7QCI" },
  "marshall-dsl5cr": { name: "Marshall DSL5CR", maker: "marshall", tier: 2, category: "guitar", code: "26GS" },
  "marshall-origin-20c": { name: "Marshall Origin 20C", maker: "marshall", tier: 2, category: "guitar", code: "2AZV" },
  "marshall-dsl20cr": { name: "Marshall DSL20CR", maker: "marshall", tier: 2, category: "guitar", code: "26GW" },
  "marshall-st20c": { name: "Marshall Studio JTM ST20C", maker: "marshall", tier: 3, category: "guitar", code: "51QH" },
  "vox-pathfinder-10": { name: "Vox Pathfinder 10", maker: "vox", tier: 1, category: "guitar", code: "AKV" },
  "vox-cambridge-50": { name: "Vox Cambridge 50", maker: "vox", tier: 2, category: "guitar", code: "398D" },
  "vox-ac15-c1": { name: "Vox AC15 Custom", maker: "vox", tier: 3, category: "guitar", code: "CE7" },
  "vox-ac30-c2": { name: "Vox AC30 Custom", maker: "vox", tier: 3, category: "guitar", code: "CE8" },
  // Pedals
  "ibanez-ts-mini": { name: "Ibanez TS Mini Tube Screamer", maker: "ibanez", tier: 2, category: "guitar", code: "1630" },
  "boss-bd2": { name: "Boss BD-2 Blues Driver", maker: "boss", tier: 2, category: "guitar", code: "7OQ" },
  "tc-hof2-mini": { name: "TC Electronic Hall of Fame 2 Mini", maker: "tc-electronic", tier: 2, category: "guitar", code: "39EO" },
  // Accessories
  "korg-pitchclip-2": { name: "Korg Pitchclip 2", maker: "korg", tier: 1, category: "guitar", code: "2K12" },
  "daddario-exl110": { name: "D'Addario EXL110 strings", maker: "daddario", tier: 1, category: "guitar", code: "6F5" },
  "dunlop-tortex-088": { name: "Dunlop Tortex 0.88 mm, 12 picks", maker: "dunlop", tier: 1, category: "guitar", code: "MEA" },
  "boss-cable-3m": { name: "Boss instrument cable, 3 m", maker: "boss", tier: 1, category: "guitar", code: "1JEJ" },
  "dunlop-trigger-fly": { name: "Dunlop Trigger Fly capo", maker: "dunlop", tier: 1, category: "guitar", code: "566G" },
  // Harmonicas
  "hohner-special-20-a": { name: "Hohner Special 20 in A", maker: "hohner", tier: 2, category: "wind", code: "7009" },
  "hohner-special-20-c": { name: "Hohner Special 20 in C", maker: "hohner", tier: 2, category: "wind", code: "6VST" },
  "hohner-marine-band-classic-a": { name: "Hohner Marine Band Classic in A", maker: "hohner", tier: 2, category: "wind", code: "72DE" },
  "hohner-marine-band-deluxe-a": { name: "Hohner Marine Band Deluxe in A", maker: "hohner", tier: 2, category: "wind", code: "6Z6E" },
  "lee-oskar-c": { name: "Lee Oskar Major Diatonic", maker: "lee-oskar", tier: 2, category: "wind", code: "MRW" },
  "seydel-session-steel": { name: "Seydel Session Steel", maker: "seydel", tier: 2, category: "wind", code: "3IR7" },
  "hohner-crossover-a": { name: "Hohner Marine Band Crossover", maker: "hohner", tier: 2, category: "wind", code: "6Z5S" },
  "lee-oskar-natural-minor-a": { name: "Lee Oskar Natural Minor in A", maker: "lee-oskar", tier: 2, category: "wind", code: "MT5" },
  "lee-oskar-melody-maker-a": { name: "Lee Oskar Melody Maker in A", maker: "lee-oskar", tier: 2, category: "wind", code: "MSV" },
  // Microphones
  "shure-sm57": { name: "Shure SM57", maker: "shure", tier: 2, category: "recording", code: "4ZV" },
  "shure-sm58": { name: "Shure SM58", maker: "shure", tier: 2, category: "pa", code: "4ZW" },
  "shure-520dx": { name: "Shure 520DX Green Bullet", maker: "shure", tier: 3, category: "pa", code: "G5U" },
  // Bass
  "la-select-bass": { name: "LA Select Bass Guitar", maker: "gear4music", tier: 1, category: "guitar", code: "1FP4" },
  "squier-affinity-pj": { name: "Squier Affinity P Bass PJ", maker: "squier", tier: 2, category: "guitar", code: "3T0G" },
  "fender-player-ii-p": { name: "Fender Player II P Bass", maker: "fender", tier: 3, category: "guitar", code: "6HX1" },
  "ibanez-tmb30": { name: "Ibanez Talman TMB30, short scale", maker: "ibanez", tier: 1, category: "guitar", code: "297J" },
  "daddario-exl170": { name: "D'Addario EXL170 bass strings", maker: "daddario", tier: 1, category: "guitar", code: "6F8" },
  "daddario-chromes-ecb81": { name: "D'Addario ECB81 Chromes flatwounds", maker: "daddario", tier: 2, category: "guitar", code: "75V8" },
  "vox-amplug-3-bass": { name: "Vox amPlug 3 Bass", maker: "vox", tier: 1, category: "guitar", code: "6751" },
  "ampeg-rocket-bass-108": { name: "Ampeg Rocket Bass 108", maker: "ampeg", tier: 1, category: "guitar", code: "3T6O" },
  "fender-rumble-25": { name: "Fender Rumble 25", maker: "fender", tier: 1, category: "guitar", code: "X0N" },
  "orange-crush-bass-50": { name: "Orange Crush Bass 50", maker: "orange", tier: 2, category: "guitar", code: "1MOL" },
  "fender-rumble-100": { name: "Fender Rumble 100", maker: "fender", tier: 2, category: "guitar", code: "X0P" },
  "fender-rumble-500": { name: "Fender Rumble 500", maker: "fender", tier: 3, category: "guitar", code: "X0R" },
  "electric-double-bass": { name: "3/4 Electric Double Bass by Gear4music", maker: "gear4music", tier: 2, category: "wind", code: "TQT" },
  "student-double-bass": { name: "Student 3/4 Double Bass by Gear4music", maker: "gear4music", tier: 2, category: "wind", code: "1O1" },
  "deluxe-double-bass": { name: "Deluxe 3/4 Solid Top Double Bass by Gear4music", maker: "gear4music", tier: 3, category: "wind", code: "1O6" },
  "kna-db-1": { name: "KNA DB-1 double bass pickup", maker: "kna", tier: 2, category: "wind", code: "5QOL" },
  "fishman-bp-100": { name: "Fishman BP-100 double bass pickup", maker: "fishman", tier: 3, category: "wind", code: "6QM" },
  // Drums
  "bdk-20-drum-kit": { name: "BDK-20 Fusion Drum Kit", maker: "gear4music", tier: 2, category: "drums", code: "4T1L" },
  "visiondrum-kit": { name: "VISIONDRUM Electronic Drum Kit", maker: "gear4music", tier: 1, category: "drums", code: "4V8M" },
  "gretsch-catalina-jazz": { name: "Gretsch Catalina Club Jazz", maker: "gretsch", tier: 3, category: "drums", code: "7WPD" },
  "gretsch-renown-jazz": { name: "Gretsch Renown Maple Jazz", maker: "gretsch", tier: 3, category: "drums", code: "2ETM" },
  "gretsch-brooklyn-jazz": { name: "Gretsch USA Brooklyn Jazz", maker: "gretsch", tier: 3, category: "drums", code: "545A" },
  "ludwig-breakbeats": { name: "Ludwig Breakbeats", maker: "ludwig", tier: 2, category: "drums", code: "7Z6V" },
  "ludwig-supralite": { name: "Ludwig Supralite 14\" x 6.5\"", maker: "ludwig", tier: 2, category: "drums", code: "43VJ" },
  "ludwig-supraphonic": { name: "Ludwig LM402 Supraphonic", maker: "ludwig", tier: 3, category: "drums", code: "QL7" },
  "ludwig-black-beauty": { name: "Ludwig LB417 Black Beauty", maker: "ludwig", tier: 3, category: "drums", code: "QLA" },
  "roland-td-02k": { name: "Roland TD-02K V-Drums", maker: "roland", tier: 2, category: "drums", code: "59P4" },
  "premier-practice-pad": { name: "Premier 12\" practice pad", maker: "premier", tier: 1, category: "drums", code: "60Y4" },
  "vic-firth-7a": { name: "Vic Firth American Classic 7A sticks", maker: "vic-firth", tier: 1, category: "drums", code: "BSQ" },
  "vic-firth-heritage-brushes": { name: "Vic Firth Heritage brushes", maker: "vic-firth", tier: 1, category: "drums", code: "QIX" },
  "drum-throne": { name: "Drum Throne by Gear4music", maker: "gear4music", tier: 2, category: "drums", code: "8BT" },
  "remo-ambassador-14": { name: "Remo Ambassador Coated 14\" snare head", maker: "remo", tier: 1, category: "drums", code: "1M4" },
  "meinl-hcs-set": { name: "Meinl HCS set, 14\" hi-hat and 18\" crash-ride", maker: "meinl", tier: 1, category: "drums", code: "I5Q" },
  "zildjian-planet-z-set": { name: "Zildjian Planet Z cymbal set", maker: "zildjian", tier: 2, category: "drums", code: "39TU" },
  "zildjian-k-sweet-ride": { name: "Zildjian K 21\" Sweet Ride", maker: "zildjian", tier: 2, category: "drums", code: "2B55" },
  // Piano, organ and keyboard amps
  "casio-cdp-s110": { name: "Casio CDP-S110", maker: "casio", tier: 2, category: "keys", code: "42X2" },
  "roland-fp-10": { name: "Roland FP-10", maker: "roland", tier: 2, category: "keys", code: "2U9X" },
  "roland-fp-40": { name: "Roland FP-40", maker: "roland", tier: 3, category: "keys", code: "8CBE" },
  "yamaha-reface-yc": { name: "Yamaha reface YC", maker: "yamaha", tier: 2, category: "keys", code: "1BGU" },
  "crumar-mojo": { name: "Crumar Mojo MKII", maker: "crumar", tier: 3, category: "keys", code: "8IRL" },
  "nord-electro-7-61": { name: "Nord Electro 7, 61 keys", maker: "nord", tier: 3, category: "keys", code: "7T19" },
  "dka-80-amp": { name: "DKA-80 keyboard amp by Gear4music", maker: "gear4music", tier: 1, category: "drums", code: "VS0" },
  "vox-vx50-kb": { name: "Vox VX50 KB", maker: "vox", tier: 2, category: "keys", code: "23T5" },
  "roland-kc-400": { name: "Roland KC-400", maker: "roland", tier: 3, category: "keys", code: "26CP" },
  "sustain-pedal": { name: "Piano-style sustain pedal by Gear4music", maker: "gear4music", tier: 1, category: "keys", code: "16B7" },
  "keyboard-stand": { name: "X-frame keyboard stand by Gear4music", maker: "gear4music", tier: 1, category: "keys", code: "5IH" },

  // On stage: stands, cables, sound
  "music-stand": { name: "Music Stand by Gear4music", maker: "gear4music", tier: 1, category: "wind", code: "1XL" },
  "conductor-music-stand": { name: "Conductor Music Stand by Gear4music", maker: "gear4music", tier: 1, category: "wind", code: "1XN" },
  "music-stand-light": { name: "Music stand light by Gear4music, 9 LED", maker: "gear4music", tier: 1, category: "wind", code: "15Q3" },
  "tablet-tripod": { name: "Tablet and phone tripod stand by Gear4music", maker: "gear4music", tier: 1, category: "pa", code: "76AQ" },
  "km-19790-tablet-holder": { name: "K&M 19790 tablet holder for mic stands", maker: "km", tier: 1, category: "pa", code: "1Z3C" },
  "page-turner-pedal": { name: "Bluetooth page turner pedal by Gear4music", maker: "gear4music", tier: 1, category: "pa", code: "5483" },
  "pageflip-butterfly": { name: "PageFlip Butterfly page turner", maker: "pageflip", tier: 3, category: "keys", code: "224O" },
  "boom-mic-stand": { name: "Boom mic stand by Gear4music", maker: "gear4music", tier: 1, category: "recording", code: "3GV" },
  "xlr-cable-6m": { name: "XLR microphone cable by Gear4music, 6 m", maker: "gear4music", tier: 1, category: "pa", code: "12K" },
  "jack-cable-6m": { name: "Instrument cable by Gear4music, 6 m", maker: "gear4music", tier: 1, category: "guitar", code: "4ZO" },
  "behringer-di100": { name: "Behringer DI100 active DI box", maker: "behringer", tier: 1, category: "pa", code: "2BI" },
  "stage-box-8": { name: "SubZero 8-channel stage box, 15 m", maker: "gear4music", tier: 2, category: "pa", code: "1ZLK" },
  "yamaha-mg10": { name: "Yamaha MG10 mixer", maker: "yamaha", tier: 1, category: "pa", code: "XBL" },
  "behringer-xr16": { name: "Behringer X AIR XR16 digital mixer", maker: "behringer", tier: 2, category: "pa", code: "1B4Q" },
  "alto-tx410": { name: "Alto TX410 active PA speaker", maker: "alto", tier: 1, category: "pa", code: "6ZZJ" },
  "yamaha-dbr10": { name: "Yamaha DBR10 active PA speaker", maker: "yamaha", tier: 2, category: "pa", code: "1386" },
  "active-floor-monitor-10": { name: "SubZero 200 W 10\" active floor monitor", maker: "gear4music", tier: 1, category: "pa", code: "2IP4" },
  "speaker-stands": { name: "PA speaker stands, pair with bag", maker: "gear4music", tier: 2, category: "pa", code: "53I" },
  "musician-earplugs": { name: "SubZero musician earplugs", maker: "gear4music", tier: 1, category: "pa", code: "1OG4" },
  "gaffer-tape": { name: "Advance matt gaffer tape, black", maker: "advance", tier: 1, category: "pa", code: "8D55" },
  "equipment-trolley": { name: "Adjustable equipment trolley by Gear4music", maker: "gear4music", tier: 2, category: "pa", code: "1I8V" },
} satisfies Record<string, GearProduct>;

export type GearId = keyof typeof GEAR;

export const isGearId = (id: string): id is GearId => Object.hasOwn(GEAR, id);

/** Products we no longer recommend. Their old /go/ addresses lead to the closest one we do. */
const REPLACED: Record<string, GearId> = {
  "harley-benton-n150ce": "hartwood-electro-resonator",
  "harley-benton-te52": "knoxville-electric",
  "harley-benton-te62db": "knoxville-electric-red",
  "harley-benton-st62": "la-select-electric",
  "harley-benton-sc450-p90": "epiphone-lp-special",
  "harley-benton-hb35plus": "epiphone-es339",
  "harley-benton-tube15": "laney-cub-super12",
  "harley-benton-pb50": "la-select-bass",
  "millenium-focus-20": "bdk-20-drum-kit",
  "millenium-mps150x": "visiondrum-kit",
  "pro-snake-cable-3m": "boss-cable-3m",
  "gretsch-broadkaster-jazz": "gretsch-brooklyn-jazz",
  "harley-benton-tube5": "marshall-dsl5cr",
};

export const gearIdFor = (id: string): GearId | undefined => (isGearId(id) ? id : Object.hasOwn(REPLACED, id) ? REPLACED[id] : undefined);

/** The link used on pages. `from` is the page's slug and becomes utm_campaign. */
export function gearPath(id: GearId, from: string, locale: ArtistLocale): string {
  return `/go/${id}?from=${from}&l=${locale}`;
}

const isWebAddress = (link: string) => link.startsWith("https://") && URL.canParse(link);

/** Where a click ends up: a partner link from ./affiliateLinks.ts, or else the shop's own address. */
export function shopUrl(id: GearId, from: string | null, locale: ArtistLocale, readerCountry: string | null): string {
  const { name, maker, category, code } = GEAR[id];
  const { country, root } = shopFor(locale, readerCountry);
  // The shop accepts any text before the code and corrects it to its own.
  const slug = name.replace(/['".,]/g, "").replace(/[^A-Za-z0-9]+/g, "-");
  const url = new URL(`${root}/${CATEGORIES[category][locale]}/${slug}/${code}`);
  url.searchParams.set("utm_source", "slow-blues.com");
  url.searchParams.set("utm_medium", PARTNER_LINKS_ON ? "affiliate" : "referral");
  if (from && /^[a-z0-9-]{1,80}$/.test(from)) url.searchParams.set("utm_campaign", from);

  const programme = AWIN.programmes[country];
  if (AWIN.publisherId && programme && AWIN.approved.includes(country)) {
    const link = new URL("https://www.awin1.com/cread.php");
    link.searchParams.set("awinmid", programme);
    link.searchParams.set("awinaffid", AWIN.publisherId);
    if (from && /^[a-z0-9-]{1,50}$/.test(from)) link.searchParams.set("clickref", from);
    link.searchParams.set("ued", url.href);
    return link.href;
  }
  for (const { products, deepLink, brands } of AFFILIATE_NETWORKS) {
    const pick = (links: Record<string, string | undefined> | undefined) => links?.[country] || links?.default;
    const links = [pick(products?.[id]), pick(deepLink)?.replace("{url}", encodeURIComponent(url.href)), pick(brands?.[maker])];
    const link = links.find((l) => l && isWebAddress(l));
    if (link) return link;
  }
  return url.href;
}
