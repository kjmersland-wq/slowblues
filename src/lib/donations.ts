import { notFound, redirect } from "@tanstack/react-router";
import { homePath, isLocale } from "@/lib/locale";
import { SHOP_ENABLED } from "@/lib/shop";

/**
 * Turns donations on the public site on or off: the "buy a coffee" box, the
 * Stripe checkout and the texts that mention donations. Off since December
 * 2026: the site will only sell merch, later. Set to true and deploy to bring
 * it all back; the checkout also needs STRIPE_SECRET_KEY.
 */
export const DONATIONS_ENABLED: boolean = false;

/**
 * The support page exists for donations and merch. With both off its menu
 * links and sitemap entries go too, and its URLs redirect to the home page.
 * When it returns, re-add the Support line in public/llms.txt.
 */
export const SUPPORT_PAGE_ENABLED: boolean = DONATIONS_ENABLED || SHOP_ENABLED;

/** `beforeLoad` for the support pages: a temporary redirect, since the page may return. */
export function requireSupportPage(locale: string) {
  if (!isLocale(locale)) throw notFound();
  if (!SUPPORT_PAGE_ENABLED) throw redirect({ to: homePath(locale) as any, statusCode: 302 });
}
