/**
 * Artists without a freely licensed photo get a designed share card (name,
 * years, place and instrument, no face) instead of the generic site image.
 * Used for og:image/twitter:image only, never as a portrait on the profile or
 * in the Person/MusicGroup JSON-LD. A real photo in the database always wins.
 */
const ARTISTS_WITH_SHARE_CARD = new Set([
  "adriano-viterbini",
  "alberto-visentin",
  "ben-poole",
  "bernard-sellam-and-the-boyz-from-the-hood",
  "boogie-boys",
  "cyril-davies",
  "danny-bryant",
  "dave-hole",
  "doghouse-sam-and-his-magnatones",
  "el-fish",
  "erik-harstad-the-buzz-brothers",
  "fiona-boyes",
  "francesco-garolfi",
  "frank-get",
  "fred-and-the-healers",
  "gloria-and-the-doctors",
  "good-time-charlie",
  "howlin-bill",
  "hungry-john-bergen-blues-band",
  "kent-erik-thorvaldsen",
  "kevin-borich",
  "kyla-brox",
  "laurence-jones",
  "lloyd-spiegel",
  "marco-pandolfi",
  "mauro-ferrarese",
  "max-lazzarin",
  "open-mouth-blues-orchestra",
  "otto-junior-band",
  "peps-persson",
  "phil-manning",
  "robbert-duijf-band",
  "stein-stokke-and-the-engine",
  "steven-troch-band",
  "the-bluesbones",
  "trickbag",
]);

export function artistShareCard(slug: string): string | null {
  return ARTISTS_WITH_SHARE_CARD.has(slug) ? `/images/share/${slug}.jpg` : null;
}
