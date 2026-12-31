import { Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import { ArtistCard } from "@/components/artists/ArtistCard";
import { CountryLinks } from "@/components/artists/CountryLinks";
import { PROFILE_LABELS } from "@/components/artists/profileLabels";
import { ARTIST_COUNTRIES, countryPath, type ArtistCountry } from "@/data/artistCountries";
import { ARTIST_COUNTRY_TEXTS } from "@/data/artistCountryTexts";
import { IMG } from "@/data/images";
import { artistListCopy, buildArtistItemList } from "@/lib/artistCopy";
import { resolveArtistImage } from "@/lib/artistImageMap";
import { fetchArtistsByCountry, type ArtistRecord } from "@/lib/artists";
import { artistDetailPath, artistsListPath, localizedPath, type ArtistLocale } from "@/lib/locale";
import { breadcrumbs, localizedHead } from "@/lib/pageSeo";

const SITE = "https://www.slow-blues.com";

type CountryData = { page: ArtistCountry; artists: ArtistRecord[] };

export async function loadArtistCountry(slug: string): Promise<CountryData> {
  const page = ARTIST_COUNTRIES.find((c) => c.slug === slug);
  if (!page) throw notFound();
  const artists = await fetchArtistsByCountry({ data: { country: page.country } });
  return { page, artists: artists as unknown as ArtistRecord[] };
}

const leadImage = ({ page, artists }: CountryData) => resolveArtistImage(artists.find((a) => a.slug === page.lead)?.img) ?? IMG.bbKing;

const fill = (text: string, n: number) => text.replace("{n}", String(n));

export function artistCountryHead(data: CountryData, locale: ArtistLocale) {
  const { page, artists } = data;
  const path = countryPath(page.slug);
  const title = page.title[locale];
  const trail = breadcrumbs(
    locale,
    { name: artistListCopy(locale, 0).title, path: artistsListPath(locale) },
    { name: title, path: localizedPath(path, locale)! },
  );
  const list = buildArtistItemList(SITE, artists, (slug) => artistDetailPath(locale, slug), title);
  return {
    ...localizedHead({
      path,
      locale,
      title: `${title} | SlowBlues`,
      description: fill(ARTIST_COUNTRY_TEXTS[page.slug][locale].description, artists.length),
      image: new URL(leadImage(data), SITE).href,
    }),
    scripts: [trail, list].map((d) => ({ type: "application/ld+json", children: JSON.stringify(d) })),
  };
}

export function ArtistCountryPage({ data, locale }: { data: CountryData; locale: ArtistLocale }) {
  const { page, artists } = data;
  const copy = artistListCopy(locale, artists.length);
  return (
    <PageShell>
      <PageHero
        eyebrow={copy.title}
        title={page.title[locale]}
        lead={fill(ARTIST_COUNTRY_TEXTS[page.slug][locale].intro, artists.length)}
        img={leadImage(data)}
      />
      <section className="max-w-7xl mx-auto px-6 py-12">
        <Link to={artistsListPath(locale)} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-gold mb-6">
          <ArrowLeft className="size-4" /> {PROFILE_LABELS[locale].back}
        </Link>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {artists.map((a) => <ArtistCard key={a.slug} artist={a} locale={locale} />)}
        </div>
        <CountryLinks locale={locale} current={page.slug} />
      </section>
    </PageShell>
  );
}
