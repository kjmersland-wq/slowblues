import type { ArtistLocale } from "@/lib/locale";
import type { LearnGuideId } from "./index";
import type { LearnGuideBody } from "./types";

// One file per guide and language, so a reader downloads only the text on the page.
const FILES = import.meta.glob<LearnGuideBody>("./*/*.ts", { import: "default" });

export type LoadedLearnGuide = { id: LearnGuideId; locale: ArtistLocale; body: LearnGuideBody };

export async function loadLearnGuide(
  id: LearnGuideId,
  locale: ArtistLocale,
): Promise<LoadedLearnGuide> {
  return { id, locale, body: await FILES[`./${locale}/${id}.ts`]() };
}
