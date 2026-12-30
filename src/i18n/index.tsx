import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useLocation } from "@tanstack/react-router";
import { localizedPath } from "@/lib/locale";
import { dict, type Lang, type Dict } from "./dict";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
};

const I18nContext = createContext<Ctx | null>(null);

const VALID: Lang[] = ["no", "en", "sv", "de", "pl"];

// /no/contact redirects to /contact?lang=no (routes/$locale.$.tsx). Applied once,
// so the language menu still works while the parameter is in the address bar.
let langParamRead = false;

function readStoredLang(): Lang | null {
  try {
    if (!langParamRead) {
      langParamRead = true;
      const param = new URLSearchParams(window.location.search).get("lang") as Lang | null;
      if (param && VALID.includes(param)) localStorage.setItem("slowblues-lang", param);
    }
    const stored = localStorage.getItem("slowblues-lang") as Lang | null;
    return stored && VALID.includes(stored) ? stored : null;
  } catch {
    return null;
  }
}

// Exported so __root.tsx can set <html lang> to the same value this provider
// uses for content, instead of a hardcoded locale that disagrees with the page.
export function routeLangFromPath(pathname: string): Lang | null {
  const parts = pathname.split("/").filter(Boolean);
  const first = parts[0] as Lang | undefined;
  if (first && VALID.includes(first)) return first;

  const isDefaultArtistRoute = parts[0] === "artists";
  if (isDefaultArtistRoute) return "no";

  return null;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  // Always start with the route-derived language (deterministic on server & client)
  // so the first client render matches SSR. Stored preference is applied in an effect.
  const [lang, setLangState] = useState<Lang>(() => routeLangFromPath(location.pathname) ?? "en");

  useEffect(() => {
    const stored = readStoredLang();
    if (stored && stored !== lang && !routeLangFromPath(location.pathname)) {
      setLangState(stored);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  useEffect(() => {
    const routeLang = routeLangFromPath(location.pathname);
    // NOT "?? lang": on a client-side SPA navigation (no full reload), falling
    // back to the *current* lang lets it stick from whatever page you were
    // just on -- e.g. browse a /sv/artists/... page (routeLang "sv"), then
    // navigate to "/" (routeLang null, no stored preference) and the
    // homepage would silently render in Swedish instead of its own "en"
    // default. Ambiguous routes must always resolve the same way regardless
    // of navigation history, matching the initial SSR-safe state above.
    // The exception is a page with one address for all languages (a single
    // concert, say): it has no language of its own, so it keeps the reader's.
    const nextLang = routeLang ?? readStoredLang() ?? (localizedPath(location.pathname, "en") === null ? lang : "en");
    if (nextLang !== lang) {
      setLangState(nextLang);
    }
    try { document.documentElement.lang = nextLang; } catch {}
  }, [location.pathname, lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("slowblues-lang", l); } catch {}
    try { document.documentElement.lang = l; } catch {}
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t: dict[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}

export type { Lang };

/**
 * Tiny inline translator for strings that don't live in dict.ts.
 * Provides graceful fallbacks: pl → en, sv → no, de → en, missing → en → no.
 */
export function tr(
  lang: Lang,
  variants: { no: string; en: string; sv?: string; de?: string; pl?: string }
): string {
  if (lang === "no") return variants.no;
  if (lang === "sv") return variants.sv ?? variants.no;
  if (lang === "de") return variants.de ?? variants.en;
  if (lang === "pl") return variants.pl ?? variants.en;
  return variants.en;
}
