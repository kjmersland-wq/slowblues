import type { ArtistLocale } from "@/lib/locale";
import type { GearGuide, GearGuideTexts } from "./types";

// One file per brand, loaded only on that brand's page.
const FILES = import.meta.glob<GearGuideTexts>(["./*.ts", "!./load.ts", "!./types.ts"], { import: "default" });

/** The guide for a brand, or undefined for brands that only have a founder's story. */
export async function loadGearGuide(id: string, locale: ArtistLocale): Promise<GearGuide | undefined> {
  return (await FILES[`./${id}.ts`]?.())?.[locale];
}

/** Whether a brand page has a buying guide. */
export const hasGearGuide = (id: string): boolean => `./${id}.ts` in FILES;
