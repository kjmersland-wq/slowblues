import { useEffect, useState } from "react";
import type { ArtistLocale } from "@/lib/locale";
import { useI18n } from "./index";

/**
 * A page's text in the reader's language. The route loads the language of the URL; the
 * unprefixed English URL is also shown to readers who have picked another language, and
 * theirs is fetched here. `load` must be the same function on every render.
 */
export function useReadersVersion<T extends { id: string; locale: ArtistLocale }>(loaded: T, load: (id: T["id"], locale: ArtistLocale) => Promise<T>): T {
  const { lang } = useI18n();
  const [other, setOther] = useState<T>();
  useEffect(() => {
    if (lang === loaded.locale) return;
    let current = true;
    void load(loaded.id, lang).then((v) => current && setOther(v));
    return () => {
      current = false;
    };
  }, [lang, load, loaded.id, loaded.locale]);
  return lang !== loaded.locale && other?.id === loaded.id && other.locale === lang ? other : loaded;
}
