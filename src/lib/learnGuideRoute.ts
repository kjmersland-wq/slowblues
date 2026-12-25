import { notFound, redirect } from "@tanstack/react-router";
import { learnGuidePath, type LearnGuideId } from "@/data/learnGuides";
import { isLocale } from "@/lib/locale";

/**
 * Guard for /<locale>/learn/... guides. They have a prefixed URL in Norwegian
 * only; the other languages go to the English page. That is a temporary
 * redirect for sv, de and pl, since those may be translated later.
 */
export function requireLearnLocale(locale: string, id: LearnGuideId): void {
  if (!isLocale(locale)) throw notFound();
  if (locale !== "no") throw redirect({ to: learnGuidePath(id, "en") as any, statusCode: locale === "en" ? 301 : 302 });
}
