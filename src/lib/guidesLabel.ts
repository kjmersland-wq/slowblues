import type { ArtistLocale } from "@/lib/locale";

export const GUIDES_LABEL: Record<ArtistLocale, string> = {
  en: "Blues Guides",
  no: "Bluesguider",
  sv: "Bluesguider",
  de: "Blues-Ratgeber",
  pl: "Przewodniki bluesowe",
};

/** Menu name of /learn/instruments. */
export const INSTRUMENT_GUIDES_LABEL: Record<ArtistLocale, string> = {
  en: "Choose an Instrument",
  no: "Velg instrument",
  sv: "Välj instrument",
  de: "Instrument wählen",
  pl: "Wybierz instrument",
};

/** Menu name of /learn/play. */
export const PLAY_LABEL: Record<ArtistLocale, string> = {
  en: "Play Blues",
  no: "Spill blues",
  sv: "Spela blues",
  de: "Blues spielen",
  pl: "Graj bluesa",
};

/** Menu name of /instruments, under the "Instruments & Gear" heading. */
export const GEAR_HISTORY_LABEL: Record<ArtistLocale, string> = {
  en: "Gear History",
  no: "Utstyrets historie",
  sv: "Utrustningens historia",
  de: "Geschichte des Equipments",
  pl: "Historia sprzętu",
};

/** Menu name of /learn/gear, under the "Instruments & Gear" heading. */
export const GEAR_BRANDS_LABEL: Record<ArtistLocale, string> = {
  en: "The Brands",
  no: "Merkene",
  sv: "Märkena",
  de: "Die Marken",
  pl: "Marki",
};

/** Name of /learn/gear in breadcrumbs. */
export const GEAR_LABEL: Record<ArtistLocale, string> = {
  en: "Gear",
  no: "Utstyr",
  sv: "Utrustning",
  de: "Equipment",
  pl: "Sprzęt",
};

/** The interactive courses under /learn/play. */
export const COURSE_LABEL: Record<ArtistLocale, { guitar: string; harmonica: string }> = {
  en: { guitar: "Free guitar course", harmonica: "Free harmonica course" },
  no: { guitar: "Gratis gitarkurs", harmonica: "Gratis munnspillkurs" },
  sv: { guitar: "Gratis gitarrkurs", harmonica: "Gratis munspelskurs" },
  de: { guitar: "Kostenloser Gitarrenkurs", harmonica: "Kostenloser Harpkurs" },
  pl: { guitar: "Darmowy kurs gitary", harmonica: "Darmowy kurs harmonijki" },
};
