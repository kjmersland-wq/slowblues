/** The browser's own install dialog (Chrome, Edge, Samsung Internet). Safari and Firefox have none. */
export interface InstallPromptEvent extends Event {
  prompt: () => Promise<unknown>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

declare global {
  interface Window {
    __installPrompt?: InstallPromptEvent | null;
  }
}

/**
 * Runs in <head>, because the browser can offer installation before React has loaded.
 * The offer is kept for AddToHomeScreen, so it only shows when the reader asks for it.
 */
export const CAPTURE_INSTALL_PROMPT =
  'window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__installPrompt=e});';

export type MobilePlatform = "ios" | "android";

export function mobilePlatform(): MobilePlatform | null {
  const ua = navigator.userAgent;
  // iPadOS presents itself as a Mac, but no Mac has a touch screen.
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1))
    return "ios";
  return /Android/.test(ua) ? "android" : null;
}

/** True when the site was opened from its Home Screen icon. */
export function isOpenedFromHomeScreen(): boolean {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}
