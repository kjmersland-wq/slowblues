import { Link } from "@tanstack/react-router";
import { ARTIST_COUNTRIES, countryPath } from "@/data/artistCountries";
import { localizedPath, type ArtistLocale } from "@/lib/locale";
import { tr } from "@/i18n";

/** Links to the country pages, without the one that is open. */
export function CountryLinks({ locale, current }: { locale: ArtistLocale; current?: string }) {
  return (
    <nav className="mt-16" aria-labelledby="artist-countries">
      <h2 id="artist-countries" className="font-display text-2xl mb-4">
        {tr(locale, { no: "Artister etter land", en: "Artists by country", sv: "Artister efter land", de: "Künstler nach Land", pl: "Artyści według kraju" })}
      </h2>
      <ul className="flex flex-wrap gap-2 text-sm">
        {ARTIST_COUNTRIES.filter((c) => c.slug !== current).map((c) => (
          <li key={c.slug}>
            <Link to={localizedPath(countryPath(c.slug), locale) as any} className="inline-block px-3 py-1.5 rounded-full border border-border hover:border-gold hover:text-gold transition">{c.title[locale]}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
