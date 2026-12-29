import type { GearId } from "@/data/gearLinks";
import type { ArtistLocale } from "@/lib/locale";

/** Paragraph or bullet list. Text may hold **bold** and [links](target), see data/learnGuides/types.ts. */
export type GearBlock = string | string[];

/** The buying guide on a brand page, /learn/gear/<id>. */
export type GearGuide = {
  /** Browser tab and search results. Keeps the founder's name, which is what people search for. */
  seoTitle: string;
  description: string;
  /** Rows of the comparison table, cheapest first. Say nothing here about what things cost. */
  products: { id: GearId; bestFor: string; specs: string }[];
  heading: string;
  parts: { heading: string; blocks: GearBlock[] }[];
  faq: { q: string; a: string }[];
};

export type GearGuideTexts = Record<ArtistLocale, GearGuide>;
