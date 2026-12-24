import { redirect } from "@tanstack/react-router";

/**
 * Turns everything about the merch shop on the public site on or off: the merch
 * sections, menu items, shop links, the /about/merch pages and the texts that
 * mention merch. Off since December 2026 while the products are being changed.
 * Set to true and deploy to bring it all back. Also re-add the Merch line in
 * public/llms.txt.
 */
export const SHOP_ENABLED: boolean = false;

/** `beforeLoad` for the shop pages: a temporary redirect to the home page, since the shop may return. */
export function requireShop() {
  if (!SHOP_ENABLED) throw redirect({ to: "/", statusCode: 302 });
}
