import type { FigureId } from "@/components/learn/GuideFigure";
import type { GearId } from "@/data/gearLinks";
import type { LearnPhotoId } from "@/data/learnPhotos";

/**
 * Text may contain links written as [label](target). The target is a path on
 * the site ("/learn/play/guitar"), "artist:<slug>", "album:<artist>|<title>" or an https address.
 */
export type Block =
  | string
  | { list: string[] }
  /** `unnumbered`: for titles that already carry a number, such as "Week 3". */
  | { steps: { title: string; text: string }[]; unnumbered?: true }
  | { table: { columns: string[]; rows: string[][] } }
  /** Recommended gear, cheapest first: beginner, middle, better. */
  | { gear: { id: GearId; text: string }[] }
  | { tool: "tuner" | "bass-tuner" | "counter" | "harp" | "backing" }
  | { figure: FigureId }
  | { photo: LearnPhotoId; caption: string };

export type Section = { id?: string; heading: string; blocks: Block[] };

export type LearnGuideBody = {
  lead: string;
  sections: Section[];
  faq: { q: string; a: string }[];
};
