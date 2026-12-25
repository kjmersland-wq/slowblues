import { createFileRoute } from "@tanstack/react-router";
import { ConcertListings } from "@/components/ConcertListings";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MerchCta } from "@/components/MerchCta";
import { useI18n, tr } from "@/i18n";
import { useReadersTitle } from "@/i18n/useReadersTitle";
import { concertPath } from "@/lib/concerts";
import { listUpcomingConcerts } from "@/lib/concerts.functions";

export const Route = createFileRoute("/concerts/")({
  loader: () => listUpcomingConcerts(),
  head: ({ loaderData }) => {
    const concerts = loaderData?.concerts ?? [];
    return {
      meta: [
        { title: "Concerts & Festivals — Live Blues | SlowBlues" },
        { name: "description", content: "Upcoming blues concerts, tours and festivals from clubs, theatres and festival fields around the world — curated by SlowBlues." },
        { property: "og:title", content: "Concerts & Festivals — Live Blues | SlowBlues" },
        { property: "og:description", content: "Upcoming blues concerts, tours and festivals — curated by SlowBlues." },
        { property: "og:url", content: "https://www.slow-blues.com/concerts" },
      ],
      links: [{ rel: "canonical", href: "https://www.slow-blues.com/concerts" }],
      scripts: concerts.length === 0 ? [] : [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Upcoming blues concerts and festivals",
          url: "https://www.slow-blues.com/concerts",
          numberOfItems: concerts.length,
          itemListElement: concerts.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Event",
              name: c.title,
              url: `https://www.slow-blues.com${concertPath(c, "en")}`,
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
  },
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
  component: ConcertsList,
});

function ConcertsList() {
  const { concerts } = Route.useLoaderData();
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
        <p className="text-foreground/70 mb-10">
          {tr(lang, {
            no: "Live blues og bluesjammer på klubber, puber, konserthus og festivaler.",
            en: "Live blues and blues jams at clubs, pubs, concert halls and festivals.",
            sv: "Levande blues och bluesjam på klubbar, pubar, konserthus och festivaler.",
            de: "Live-Blues und Bluesjams in Clubs, Kneipen, Konzerthäusern und auf Festivals.",
            pl: "Blues na żywo i jam session w klubach, pubach, salach koncertowych i na festiwalach.",
          })}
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
