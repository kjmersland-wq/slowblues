import { useEffect } from "react";
import { useLocation } from "@tanstack/react-router";
import { routeLangFromPath, useI18n } from "./index";

/**
 * Pages with a single address are rendered with an English <title>. Once the reader's own
 * language is known, show the page's translated heading in the browser tab instead.
 * Pages under /no, /sv, /de and /pl already have their own title and are left alone.
 */
export function useReadersTitle(heading: string) {
  const { lang } = useI18n();
  const { pathname } = useLocation();
  const translate = lang !== "en" && routeLangFromPath(pathname) === null;

  useEffect(() => {
    if (!translate) return;
    const original = document.title;
    const translated = heading.includes("SlowBlues") ? heading : `${heading} — SlowBlues`;
    document.title = translated;
    return () => {
      // Unless the next page has set its own title by now.
      if (document.title === translated) document.title = original;
    };
  }, [translate, heading, pathname]);
}
