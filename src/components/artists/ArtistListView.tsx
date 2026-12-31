import { Link } from "@tanstack/react-router";
import { ArtistCard } from "@/components/artists/ArtistCard";
import { CountryLinks } from "@/components/artists/CountryLinks";
import { useArtists, type ArtistRecord } from "@/lib/artists";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import {
  artistsListPath,
  SUPPORTED_LOCALES, localeLabel, type ArtistLocale,
} from "@/lib/locale";
import { localizeEra, localizeGenres, localizePlace, localizeRegion } from "@/lib/artistTerms";

const T = {
  no: { search: "Søk artister…", all: "Alle", region: "Region", country: "Land", genre: "Sjanger", era: "Epoke", language: "Språk", showing: "av", artists: "artister", noMatch: "Ingen artister matcher filteret.", clear: "Nullstill" },
  en: { search: "Search artists…", all: "All", region: "Region", country: "Country", genre: "Genre", era: "Era", language: "Language", showing: "of", artists: "artists", noMatch: "No artists match your filter.", clear: "Clear" },
  sv: { search: "Sök artister…", all: "Alla", region: "Region", country: "Land", genre: "Genre", era: "Era", language: "Språk", showing: "av", artists: "artister", noMatch: "Inga artister matchar filtret.", clear: "Rensa" },
  de: { search: "Künstler suchen…", all: "Alle", region: "Region", country: "Land", genre: "Genre", era: "Epoche", language: "Sprache", showing: "von", artists: "Künstlern", noMatch: "Keine Künstler entsprechen dem Filter.", clear: "Zurücksetzen" },
  pl: { search: "Szukaj artystów…", all: "Wszyscy", region: "Region", country: "Kraj", genre: "Gatunek", era: "Epoka", language: "Język", showing: "z", artists: "artystów", noMatch: "Żaden artysta nie pasuje do filtra.", clear: "Wyczyść" },
} as const;

export function ArtistListView({ locale, initial }: { locale: ArtistLocale; initial?: ArtistRecord[] | null }) {
  const t = T[locale];
  const { data, loading, error } = useArtists(initial);
  const [region, setRegion] = useState("all");
  const [country, setCountry] = useState("all");
  const [genre, setGenre] = useState("all");
  const [era, setEra] = useState("all");
  const [q, setQ] = useState("");

  // The filters work on the translated terms, so "Akustisk Rock" and "Acoustic Rock" are one choice.
  const artists = useMemo(
    () =>
      (data ?? []).map((artist) => ({
        artist,
        region: artist.region ? localizeRegion(artist.region, locale) : null,
        country: artist.country ? localizePlace(artist.country, locale) : null,
        era: artist.era ? localizeEra(artist.era, locale) : null,
        genres: localizeGenres(artist.styles ?? [], locale),
      })),
    [data, locale],
  );

  const facets = useMemo(() => {
    const byName = new Intl.Collator(locale).compare;
    const regions = new Set<string>(), countries = new Set<string>(), genres = new Set<string>(), eras = new Set<string>();
    for (const a of artists) {
      if (a.region) regions.add(a.region);
      if (a.country) countries.add(a.country);
      a.genres.forEach((s) => genres.add(s));
      if (a.era) eras.add(a.era);
    }
    return {
      regions: [...regions].sort(byName),
      countries: [...countries].sort(byName),
      genres: [...genres].sort(byName),
      eras: [...eras].sort(byName),
    };
  }, [artists, locale]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return artists.filter(({ artist: a, ...facet }) => {
      if (region !== "all" && facet.region !== region) return false;
      if (country !== "all" && facet.country !== country) return false;
      if (era !== "all" && facet.era !== era) return false;
      if (genre !== "all" && !facet.genres.includes(genre)) return false;
      if (!term) return true;
      return (
        a.name.toLowerCase().includes(term) ||
        (a.search_terms ?? []).some((s) => s.toLowerCase().includes(term)) ||
        (a.birth_place ?? "").toLowerCase().includes(term) ||
        (a.country ?? "").toLowerCase().includes(term) ||
        (a.region ?? "").toLowerCase().includes(term) ||
        (a.styles ?? []).some((s) => s.toLowerCase().includes(term)) ||
        [facet.region, facet.country, ...facet.genres].some((s) => s?.toLowerCase().includes(term)) ||
        (a.instruments_simple ?? []).some((s) => s.toLowerCase().includes(term))
      );
    });
  }, [artists, region, country, era, genre, q]);

  const hasFilter = region !== "all" || country !== "all" || era !== "all" || genre !== "all" || q.length > 0;

  const browseHeading =
    locale === "no" ? "Bla gjennom artister"
    : locale === "sv" ? "Bläddra bland artister"
    : locale === "de" ? "Künstler durchsuchen"
    : locale === "pl" ? "Przeglądaj artystów"
    : "Browse Artists";

  return (
    <section className="max-w-7xl mx-auto px-6 py-12" aria-labelledby="artists-browse-heading">
      <h2 id="artists-browse-heading" className="sr-only">{browseHeading}</h2>
      {/* Language switcher */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="text-xs tracking-[0.25em] uppercase text-muted-foreground mr-2">{t.language}:</span>
        {SUPPORTED_LOCALES.map((l) => (
          <Link key={l} to={artistsListPath(l)} className={`px-3 py-1 rounded-full text-xs border transition ${l === locale ? "bg-gold text-primary-foreground border-gold" : "border-border text-muted-foreground hover:text-gold hover:border-gold/50"}`}>
            {localeLabel(l)}
          </Link>
        ))}
      </div>

      {/* Filters */}
      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
        <label className="flex items-center gap-2 bg-card border border-border rounded-md px-3 py-2 lg:col-span-2">
          <Search className="size-4 text-muted-foreground shrink-0" />
          <span className="sr-only">{t.search}</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.search}
            aria-label={t.search}
            className="bg-transparent outline-none text-sm w-full"
          />
        </label>
        <FacetSelect label={t.region} value={region} onChange={setRegion} options={facets.regions} all={t.all} />
        <FacetSelect label={t.country} value={country} onChange={setCountry} options={facets.countries} all={t.all} />
        <FacetSelect label={t.era} value={era} onChange={setEra} options={facets.eras} all={t.all} />
      </div>
      <div className="flex flex-wrap items-center gap-2 mb-8">
        <FacetChips value={genre} onChange={setGenre} options={facets.genres.slice(0, 24)} all={t.all} />
        {hasFilter && (
          <button onClick={() => { setRegion("all"); setCountry("all"); setEra("all"); setGenre("all"); setQ(""); }} className="ml-auto inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-gold">
            <X className="size-3" /> {t.clear}
          </button>
        )}
      </div>

      {error && <p className="text-center text-destructive py-8">{error}</p>}
      {loading && !data && <p className="text-center text-muted-foreground py-16">…</p>}
      {data && <p className="text-xs text-muted-foreground mb-4">{filtered.length} {t.showing} {data.length} {t.artists}</p>}

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {filtered.map(({ artist: a }) => <ArtistCard key={a.slug} artist={a} locale={locale} />)}
      </div>

      {!loading && filtered.length === 0 && <p className="text-center text-muted-foreground py-16">{t.noMatch}</p>}

      <CountryLinks locale={locale} />
    </section>
  );
}

function FacetSelect({ label, value, onChange, options, all }: { label: string; value: string; onChange: (v: string) => void; options: string[]; all: string }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="bg-card border border-border rounded-md px-3 py-2 text-sm outline-none focus:border-gold/60">
        <option value="all">{all}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

function FacetChips({ value, onChange, options, all }: { value: string; onChange: (v: string) => void; options: string[]; all: string }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <button onClick={() => onChange("all")} className={`px-2.5 py-1 rounded-full text-xs border transition ${value === "all" ? "bg-gold text-primary-foreground border-gold" : "border-border text-muted-foreground hover:text-gold hover:border-gold/50"}`}>{all}</button>
      {options.map((o) => (
        <button key={o} onClick={() => onChange(o)} className={`px-2.5 py-1 rounded-full text-xs border transition ${value === o ? "bg-gold text-primary-foreground border-gold" : "border-border text-muted-foreground hover:text-gold hover:border-gold/50"}`}>{o}</button>
      ))}
    </div>
  );
}
