import { createFileRoute } from "@tanstack/react-router";
import { ConcertListings } from "@/components/ConcertListings";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MerchCta } from "@/components/MerchCta";
import { useI18n, tr } from "@/i18n";
import { useReadersTitle } from "@/i18n/useReadersTitle";
import { concertPath } from "@/lib/concerts";
import { localizedPath, type ArtistLocale } from "@/lib/locale";
import { PAGE_SEO, pageHead } from "@/lib/pageSeo";
import { listUpcomingConcerts } from "@/lib/concerts.functions";

type Concerts = Awaited<ReturnType<typeof listUpcomingConcerts>>["concerts"];

export function concertsHead(locale: ArtistLocale, concerts: Concerts) {
  return {
    ...pageHead("/concerts", locale),
    scripts: concerts.length === 0 ? [] : [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: PAGE_SEO["/concerts"].text[locale].title,
        url: `https://www.slow-blues.com${localizedPath("/concerts", locale)}`,
        numberOfItems: concerts.length,
        itemListElement: concerts.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Event",
            name: c.title,
            url: `https://www.slow-blues.com${concertPath(c, locale)}`,
            ...(c.event_date ? { startDate: c.start_time ? `${c.event_date}T${c.start_time}` : c.event_date } : {}),
            ...(c.end_date ? { endDate: c.end_date } : {}),
            ...(c.venue || c.city
              ? {
                  location: {
                    "@type": "Place",
                    name: c.venue ?? c.city ?? "",
                    ...(c.city || c.country
                      ? { address: [c.city, c.country].filter(Boolean).join(", ") }
                      : {}),
                  },
                }
              : {}),
            ...(c.artist_name
              ? { performer: { "@type": "MusicGroup", name: c.artist_name } }
              : {}),
          },
        })),
      }),
    }],
  };
}

export const Route = createFileRoute("/concerts/")({
  loader: () => listUpcomingConcerts(),
  head: ({ loaderData }) => concertsHead("en", loaderData?.concerts ?? []),
  errorComponent: ({ error }) => {
    if (typeof console !== "undefined") console.error("concerts list load failed", error);
    const { lang } = useI18n();
    return (
      <div className="p-10 text-foreground/70">
        {tr(lang, {
          no: "Konserter er midlertidig utilgjengelige — prøv igjen senere.",
          en: "Concerts are temporarily unavailable — please try again later.",
          sv: "Konserter är tillfälligt otillgängliga — försök igen senare.",
          de: "Konzerte sind vorübergehend nicht verfügbar — bitte versuchen Sie es später erneut.",
          pl: "Koncerty są tymczasowo niedostępne — spróbuj ponownie później.",
        })}
      </div>
    );
  },
  notFoundComponent: () => {
    const { lang } = useI18n();
    return <div className="p-10">{tr(lang, { no: "Ingen konserter ennå.", en: "No concerts yet.", sv: "Inga konserter än.", de: "Noch keine Konzerte.", pl: "Jeszcze brak koncertów." })}</div>;
  },
  component: () => <ConcertsList concerts={Route.useLoaderData().concerts} />,
});

export function ConcertsList({ concerts }: { concerts: Concerts }) {
  const { lang } = useI18n();
  const heading = tr(lang, { no: "Konserter & festivaler", en: "Concerts & Festivals", sv: "Konserter & festivaler", de: "Konzerte & Festivals", pl: "Koncerty i festiwale" });
  useReadersTitle(heading);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="font-display text-4xl md:text-5xl mb-3 gold-gradient-text">
          {heading}
        </h1>
        <p className="text-foreground/70 mb-5">
          {tr(lang, {
            no: "Live blues og bluesjammer på klubber, puber, konserthus og festivaler.",
            en: "Live blues and blues jams at clubs, pubs, concert halls and festivals.",
            sv: "Levande blues och bluesjam på klubbar, pubar, konserthus och festivaler.",
            de: "Live-Blues und Bluesjams in Clubs, Kneipen, Konzerthäusern und auf Festivals.",
            pl: "Blues na żywo i jam session w klubach, pubach, salach koncertowych i na festiwalach.",
          })}
        </p>
        <p className="mb-10">
          <a href={localizedPath("/concerts/submit", lang)!} className="inline-block px-4 py-2 rounded-md border border-gold/60 text-gold text-sm hover:bg-gold/10">
            {tr(lang, { no: "Send inn en konsert", en: "Submit a concert", sv: "Skicka in en konsert", de: "Konzert eintragen", pl: "Zgłoś koncert" })}
          </a>
        </p>

        {concerts.length === 0 ? (
          <p className="text-foreground/60">
            {tr(lang, {
              no: "Ingen konserter publisert ennå. Sjekk innom snart.",
              en: "No concerts published yet. Check back soon.",
              sv: "Inga konserter publicerade än. Titta förbi snart igen.",
              de: "Noch keine Konzerte veröffentlicht. Schauen Sie bald wieder vorbei.",
              pl: "Nie opublikowano jeszcze żadnych koncertów. Zajrzyj wkrótce ponownie.",
            })}
          </p>
        ) : (
          <>
            <ConcertListings concerts={concerts} />
            <p className="text-xs text-foreground/50">
              {tr(lang, { no: "Adresser", en: "Addresses", sv: "Adresser", de: "Adressen", pl: "Adresy" })}:{" "}
              <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                © OpenStreetMap
              </a>
            </p>
          </>
        )}
      </main>
      <MerchCta />
      <SiteFooter />
    </div>
  );
}
