import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useI18n, type Lang } from "@/i18n";
import { Search, ChevronDown, Menu, X } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import logoSB from "@/assets/logo-slowblues-448.webp";
import { BOOK_LABELS } from "@/components/books/bookLabels";
import { BORN_LABEL } from "@/lib/birthdaySeo";
import { GEAR_BRANDS_LABEL, GEAR_HISTORY_LABEL, GUIDES_LABEL, INSTRUMENT_GUIDES_LABEL } from "@/lib/guidesLabel";
import { homePath, localizedPath } from "@/lib/locale";
import { SUPPORT_PAGE_ENABLED } from "@/lib/donations";
import { SHOP_ENABLED } from "@/lib/shop";
import { AddToHomeScreen } from "@/components/AddToHomeScreen";

// Names, not flag emojis: Windows draws the flags as letters ("NO NO", "GB EN").
const LANGS: { code: Lang; label: string }[] = [
  { code: "no", label: "Norsk" },
  { code: "en", label: "English" },
  { code: "sv", label: "Svenska" },
  { code: "de", label: "Deutsch" },
  { code: "pl", label: "Polski" },
];

export function SiteHeader() {
  const { lang, setLang, t } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!langOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [langOpen]);

  const activeLang = LANGS.find((l) => l.code === lang) ?? LANGS[1];

  const switchLanguage = (nextLang: Lang) => {
    setLang(nextLang);
    setLangOpen(false);

    // Pages with one URL per language have to change URL: there the path decides the language.
    const target = localizedPath(location.pathname, nextLang);
    if (target && target !== location.pathname) void navigate({ to: target as any });
  };

  // `heading` starts a named part of the menu, above the item that carries it.
  type Item = { to: string; label: string; heading?: string };
  const groups: { key: string; label: string; items: Item[] }[] = [
    { key: "artists", label: t.nav.artists, items: [
      { to: "/artists", label: t.nav.artists },
      { to: "/born-this-week", label: BORN_LABEL[lang] },
      { to: "/updates", label: t.nav.updates },
    ]},
    { key: "learn", label: t.nav.learn, items: [
      { to: "/history", label: t.nav.history },
      { to: "/styles", label: t.nav.styles },
      { to: "/compare", label: t.nav.compareStyles },
      { to: "/guides", label: GUIDES_LABEL[lang] },
      { to: "/learn/play", label: t.nav.learnPlay },
      { to: "/books", label: BOOK_LABELS[lang].menu },
      { to: "/learn/instruments", label: INSTRUMENT_GUIDES_LABEL[lang], heading: t.nav.instruments },
      { to: "/instruments", label: GEAR_HISTORY_LABEL[lang] },
      { to: "/learn/gear", label: GEAR_BRANDS_LABEL[lang] },
    ]},
    { key: "experience", label: t.nav.experience, items: [
      { to: "/listen", label: t.nav.listen },
      { to: "/watch", label: t.nav.watch },
      { to: "/radio", label: t.nav.radio },
      { to: "/gallery", label: t.nav.gallery },
      { to: "/concerts", label: t.nav.concerts },
      { to: "/festivals", label: t.nav.festivals },
      { to: "/worldmap", label: t.nav.worldmap },
      { to: "/quiz", label: t.nav.quiz },
      { to: "/reviews", label: t.nav.reviews },
    ]},
    { key: "about", label: t.nav.about, items: [
      { to: "/guestbook", label: t.nav.guestbook },
      { to: "/about/blues-organisations", label: t.nav.bluesOrganisations },
      ...(SHOP_ENABLED ? [{ to: "/about/merch", label: t.nav.merch }] : []),
      { to: "/about/advertise", label: t.nav.advertise },
      ...(SUPPORT_PAGE_ENABLED ? [{ to: "/support", label: t.nav.support }] : []),
      { to: "/contact", label: t.nav.contact },
      { to: "/privacy", label: t.nav.privacy },
    ]},
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-background/85 border-b border-border">
      <div className="max-w-7xl mx-auto px-3 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
        <Link to={homePath(lang) as any} className="flex items-center gap-2 sm:gap-3 shrink min-w-0">
          <img src={logoSB} alt="Slow-Blues.com — Global Blues Encyclopedia" className="h-9 sm:h-11 w-auto shrink-0" />
          <div className="hidden sm:block min-w-0">
            <div className="font-display text-lg tracking-wide leading-none truncate">SLOWBLUES</div>
            <div className="text-[9px] tracking-[0.22em] text-muted-foreground uppercase mt-1 truncate">{t.header.tagline}</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 text-sm">
          <Link to={homePath(lang) as any} className="px-3 py-1.5 rounded-md hover:text-gold transition" activeOptions={{ exact: true }} activeProps={{ className: "px-3 py-1.5 rounded-md bg-gold/10 text-gold" }}>
            {t.nav.home}
          </Link>
          {groups.map((g) => (
            <div key={g.key} className="relative" onMouseEnter={() => setMenu(g.key)} onMouseLeave={() => setMenu(null)}>
              <button className="px-3 py-1.5 rounded-md hover:text-gold transition inline-flex items-center gap-1">
                {g.label} <ChevronDown className="size-3" />
              </button>
              {/* Always in the HTML (only hidden) so crawlers find the pages behind the menu */}
              <div className={`absolute left-0 top-full pt-2 min-w-[200px] ${menu === g.key ? "" : "hidden"}`}>
                <div className="bg-card border border-border rounded-md py-2 shadow-xl">
                  {g.items.map((it) => (
                    <Fragment key={it.to}>
                      {it.heading && (
                        <div className="mt-2 border-t border-border px-4 pt-3 pb-1 text-[10px] uppercase tracking-[0.18em] text-gold/70">{it.heading}</div>
                      )}
                      <Link to={(localizedPath(it.to, lang) ?? it.to) as any} className="block px-4 py-2 text-sm hover:bg-gold/10 hover:text-gold transition">
                        {it.label}
                      </Link>
                    </Fragment>
                  ))}
                </div>
              </div>
            </div>
          ))}
          {SUPPORT_PAGE_ENABLED && (
            <Link to={localizedPath("/support", lang) as any} className="px-3 py-1.5 rounded-md hover:text-gold transition" activeProps={{ className: "px-3 py-1.5 rounded-md bg-gold/10 text-gold" }}>
              {t.nav.support}
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div ref={langRef} className="relative">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={t.nav.language}
              onClick={() => setLangOpen((o) => !o)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded border border-border/60 hover:border-gold/60 text-xs sm:text-sm transition"
            >
              <span className="font-semibold">{activeLang.label}</span>
              <ChevronDown className="size-3" />
            </button>
            {langOpen && (
              <ul role="listbox" className="absolute right-0 top-full mt-1 min-w-[120px] bg-card border border-border rounded-md py-1 shadow-xl z-50">
                {LANGS.map((l) => (
                  <li key={l.code}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={lang === l.code}
                       onClick={() => switchLanguage(l.code)}
                      className={`w-full flex items-center gap-2 px-3 py-1.5 text-sm hover:bg-gold/10 hover:text-gold transition ${lang === l.code ? "text-gold font-semibold" : ""}`}
                    >
                      <span lang={l.code}>{l.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <Link to="/search" aria-label={t.nav.search} className="hidden sm:flex items-center gap-1.5 text-sm text-muted-foreground hover:text-gold">
            <Search className="size-4" aria-hidden="true" /> {t.nav.search}
          </Link>
          <button className="lg:hidden p-1 -mr-1" aria-label={t.nav.menu} onClick={() => setOpen((o) => !o)}>
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background max-h-[calc(100vh-3.5rem)] overflow-y-auto">
          <div className="max-w-7xl mx-auto px-5 py-4 text-sm">
            <div className="flex flex-wrap gap-2 pb-3 mb-3 border-b border-border">
              <Link to={homePath(lang) as any} onClick={() => setOpen(false)} className="px-3 py-1.5 rounded-full bg-card border border-gold/20 hover:border-gold hover:text-gold">
                {t.nav.home}
              </Link>
              {SUPPORT_PAGE_ENABLED && (
                <Link to={localizedPath("/support", lang) as any} onClick={() => setOpen(false)} className="px-3 py-1.5 rounded-full bg-card border border-gold/20 hover:border-gold hover:text-gold">
                  {t.nav.support}
                </Link>
              )}
              <Link to="/search" onClick={() => setOpen(false)} className="px-3 py-1.5 rounded-full bg-card border border-gold/20 hover:border-gold hover:text-gold flex items-center gap-1.5">
                <Search className="size-3.5" aria-hidden="true" /> {t.nav.search}
              </Link>
              <AddToHomeScreen className="px-3 py-1.5 rounded-full bg-card border border-gold/20 hover:border-gold hover:text-gold flex items-center gap-1.5" />
            </div>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
              {groups.map((g) => (
                <div key={g.key}>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-gold/70 mb-1.5">{g.label}</div>
                  <div className="flex flex-col">
                    {g.items.map((it) => (
                      <Fragment key={it.to}>
                        {it.heading && (
                          <div className="mt-2 mb-0.5 text-[10px] uppercase tracking-[0.18em] text-gold/70">{it.heading}</div>
                        )}
                        <Link to={(localizedPath(it.to, lang) ?? it.to) as any} onClick={() => setOpen(false)} className="py-1.5 hover:text-gold">
                          {it.label}
                        </Link>
                      </Fragment>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
