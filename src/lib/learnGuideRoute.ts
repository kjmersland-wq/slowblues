import { notFound, redirect } from "@tanstack/react-router";
import { findLearnGuide, learnGuidePath, type LearnGuideId, type LearnGuideMeta } from "@/data/learnGuides";
import { loadLearnGuide, type LoadedLearnGuide } from "@/data/learnGuides/load";
import { isLocale, type ArtistLocale } from "@/lib/locale";
import { learnGuideHead } from "@/lib/learnGuideSeo";

/** The guide at /learn/<group>/<slug>, or a 404. */
export function requireLearnGuide(group: LearnGuideMeta["group"], slug: string): LearnGuideId {
  const id = findLearnGuide(group, slug);
  if (!id) throw notFound();
  return id;
}

/** Guard for /<locale>/learn/... guides. English lives unprefixed. */
export function requireLearnLocale(locale: string, id: LearnGuideId): ArtistLocale {
  if (!isLocale(locale)) throw notFound();
  if (locale === "en") throw redirect({ to: learnGuidePath(id, "en") as any, statusCode: 301 });
  return locale;
}

export const loadLocalizedLearnGuide = (locale: string, id: LearnGuideId) => loadLearnGuide(id, requireLearnLocale(locale, id));

export const learnGuideRouteHead = (guide: LoadedLearnGuide | undefined) => (guide ? learnGuideHead(guide.id, guide.locale) : { meta: [{ title: "SlowBlues" }] });
