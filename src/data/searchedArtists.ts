import type { ArtistLocale } from "@/lib/locale";

// The artists readers find us for, per language: picked by hand from Google Search Console
// (September to December 2026), by clicks and by how often the profile shows up in results.
// `cards` are shown with a photo on the front page, `more` as names only. An artist whose
// photo is missing or loads from someone else's website (not Wikimedia Commons) belongs in `more`. A slug that is not in the database is left out.
export const SEARCHED_ARTISTS: Record<ArtistLocale, { cards: string[]; more: string[] }> = {
  no: {
    cards: ["tor-einar-daumann-jacobsen", "daniel-eriksen", "johnny-guitar-augland", "kyla-brox"],
    more: ["big-creek-slim", "kent-erik-thorvaldsen", "vidar-busk", "amund-maarud", "otto-junior-band", "jolly-jumper-and-big-moe", "spoonful-of-blues", "troels-jensen"],
  },
  en: {
    cards: ["henrik-freischlader", "blues-company", "king-king", "erja-lyytinen"],
    more: ["otto-junior-band", "luca-sestak", "tadeusz-nalepa", "el-fish", "spoonful-of-blues", "otis-grand", "frank-muschalle", "gregor-hilden"],
  },
  sv: {
    cards: ["gregor-hilden", "sven-zetterberg", "mats-ronander", "roffe-wikstrom"],
    more: ["trickbag", "inga-rumpf", "zac-schulze-gang", "ben-poole", "louise-hoffsten", "kyla-brox", "kent-erik-thorvaldsen", "dom-martin"],
  },
  de: {
    cards: ["henrik-freischlader", "adama-janlo", "king-king", "gregor-hilden"],
    more: ["the-bluesanovas", "zac-schulze-gang", "frank-get", "blue-deal", "cinelli-brothers", "aynsley-lister", "spoonful-of-blues", "ben-poole"],
  },
  pl: {
    cards: ["big-mama-thornton", "nocna-zmiana-bluesa", "jeff-healey", "sebastian-riedel-cree"],
    more: ["tadeusz-nalepa", "kasa-chorych", "slaska-grupa-bluesowa", "leszek-cichonski", "johnny-winter", "samantha-fish", "adam-kulisz-kulisz-trio", "luca-sestak"],
  },
};
