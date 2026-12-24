import { useEffect } from "react";
import { routeLangFromPath, useI18n } from "@/i18n";
import { isOpenedFromHomeScreen } from "@/lib/homeScreen";

/** One manifest per language, so the Home Screen icon opens the site in the reader's own language. */
export function HomeScreenManifest() {
  const { lang } = useI18n();

  // On iPhone the icon does not share storage with Safari, so the chosen language is unknown there.
  // Keep the language it opened in, or pages with one shared URL would fall back to English.
  useEffect(() => {
    if (!isOpenedFromHomeScreen()) return;
    const opened = routeLangFromPath(window.location.pathname);
    try {
      if (opened && !localStorage.getItem("slowblues-lang"))
        localStorage.setItem("slowblues-lang", opened);
    } catch {
      // Storage is blocked: the language simply isn't remembered.
    }
  }, []);

  // React moves this link into <head>.
  return <link rel="manifest" href={lang === "en" ? "/manifest.json" : `/manifest-${lang}.json`} />;
}
