import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { resolveArtistImage } from "@/lib/artistImageMap";
import { breadcrumbs, pageName } from "@/lib/pageSeo";
import { firstFittingTitle, fitDescription, fitTitle } from "@/lib/seoText";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getDB } from "@/integrations/d1/client";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MerchCta } from "@/components/MerchCta";
import { ConcertTickets } from "@/components/ConcertListings";
import { ArrowLeft, Calendar, Clock, Play } from "lucide-react";
import { useI18n, tr } from "@/i18n";
import { ConcertIconSheet } from "@/components/ConcertIcons";
import { ConcertPlace } from "@/components/ConcertPlace";
import { formatConcertDate, formatConcertDays, isPast, jamLabel, venueAddress, type ConcertRow } from "@/lib/concerts";
import { withListing } from "@/lib/concertListings.server";
import { artistDetailPath, localizedPath } from "@/lib/locale";

type Concert = ConcertRow & {
  /** The artist's photo from the profile, for link previews and search when the concert has no picture. */
  artist_img?: string | null;
  youtube_video_id?: string | null;
  description_en?: string | null;
  seo_title_en?: string | null;
  seo_description_en?: string | null;
};

const getConcert = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ slug: z.string().min(1).max(200) }).parse(d))
  .handler(async ({ data }) => {
    const db = getDB();
    const row = await db
      .prepare("SELECT * FROM concerts WHERE slug = ? AND status = 'published'")
      .bind(data.slug)
      .first<Concert>();
    const concert = withListing(data.slug, row ?? null) as Concert | null;
    if (!concert?.artist_slug || concert.cover_image) return concert;
    const artist = await db.prepare("SELECT img FROM artists WHERE slug = ?").bind(concert.artist_slug).first<{ img: string | null }>();
    return { ...concert, artist_img: artist?.img ?? null };
  });

export const Route = createFileRoute("/concerts/$slug")({
  loader: async ({ params }) => {
    const concert = await getConcert({ data: { slug: params.slug } });
    if (!concert) throw notFound();
    return { concert };
  },
  head: ({ params, loaderData }) => {
    const c = loaderData?.concert;
    const canonical = `https://www.slow-blues.com/concerts/${params.slug}`;
    if (!c) return { meta: [{ title: "Concert — SlowBlues" }], links: [{ rel: "canonical", href: canonical }] };
    const dateLabel = c.event_date
      ? formatConcertDate(c.event_date, "en", { day: "numeric", month: "short", year: "numeric" })
      : null;
    const name = c.artist_name ?? c.title;
    const withPlace = (who: string) => (c.city && dateLabel ? `${who} in ${c.city} (${dateLabel})` : who);
    // "Blues Caravan 2027: A, B & C" is cut to "Blues Caravan 2027" when the whole bill is too long for Google.
    const headliner = name.split(/\s+(?:feat\.|ft\.|\+|&)\s+|:\s+|,\s+/)[0];
    const fallbackTitle = firstFittingTitle(
      `${withPlace(c.city && dateLabel ? name : c.title)} | SlowBlues`,
      withPlace(c.city && dateLabel ? name : c.title),
      withPlace(headliner.length >= 6 && headliner !== name ? `${headliner} & more` : name),
    );
    const title = c.seo_title_en ? fitTitle(c.seo_title_en) : fallbackTitle;
    const longDate = c.event_date
      ? formatConcertDate(c.event_date, "en", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
      : null;
    const place = [c.venue, c.city, c.country].filter((p, i, all) => p && all.indexOf(p) === i).join(", ");
    const written = c.seo_description_en ?? c.description_en;
    // The same band often plays the same club several nights, so the day is always part of the text.
    const desc = fitDescription(
      written
        ? longDate && !written.includes(String(Number(c.event_date!.slice(8, 10))))
          ? `${longDate}: ${written}`
          : written
        : `${c.event_type === "jam" ? `Blues jam: ${name}` : `${name} live`}${place ? ` at ${place}` : ""}${longDate ? `, ${longDate}` : ""}${c.start_time ? ` at ${c.start_time}` : ""}. Address, map and tickets on SlowBlues.`,
    );
    const photo = c.cover_image ?? resolveArtistImage(c.artist_img);
    const image = photo?.startsWith("/") ? `https://www.slow-blues.com${photo}` : photo;
    // Event schema -- only asserted when we actually have a date and venue/
    // city, since schema.org Event requires startDate/location to validate.
    const eventJsonLd =
      c.event_date && (c.venue || c.city)
        ? {
            "@context": "https://schema.org",
            "@type": "Event",
            name: c.title,
            startDate: c.start_time ? `${c.event_date}T${c.start_time}` : c.event_date,
            ...(c.end_date ? { endDate: c.end_date } : {}),
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            eventStatus: "https://schema.org/EventScheduled",
            url: canonical,
            ...(image ? { image: [image] } : {}),
            description: desc,
            location: {
              "@type": "Place",
              name: c.venue ?? c.city ?? undefined,
              address: {
                "@type": "PostalAddress",
                ...(venueAddress(c) ? { streetAddress: venueAddress(c) } : {}),
                ...(c.city ? { addressLocality: c.city } : {}),
                ...(c.country ? { addressCountry: c.country } : {}),
              },
            },
            ...(c.artist_name
              ? { performer: { "@type": "MusicGroup", name: c.artist_name } }
              : {}),
            ...(c.organiser ? { organizer: { "@type": "Organization", name: c.organiser } } : {}),
            // Tickets are only on sale until the show is over.
            ...(c.ticket_url && !isPast(c)
              ? {
                  offers: {
                    "@type": "Offer",
                    url: c.ticket_url,
                    availability: `https://schema.org/${c.ticket_status === "sold_out" ? "SoldOut" : "InStock"}`,
                  },
                }
              : {}),
          }
        : null;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: canonical },
        ...(image ? [{ property: "og:image", content: image }] : []),
      ],
      links: [{ rel: "canonical", href: canonical }],
      scripts: [
        ...(eventJsonLd ? [eventJsonLd] : []),
        breadcrumbs("en", { name: pageName("/concerts", "en"), path: "/concerts" }, { name: c.title, path: `/concerts/${params.slug}` }),
      ].map((data) => ({ type: "application/ld+json", children: JSON.stringify(data) })),
    };
  },
  errorComponent: ({ error }) => {
    if (typeof console !== "undefined") console.error("concert detail load failed", error);
    const { lang } = useI18n();
    return (
      <div className="min-h-screen flex items-center justify-center text-foreground/70">
        {tr(lang, {
          no: "Denne konserten er midlertidig utilgjengelig — prøv igjen senere.",
          en: "This concert is temporarily unavailable — please try again later.",
          sv: "Den här konserten är tillfälligt otillgänglig — försök igen senare.",
          de: "Dieses Konzert ist vorübergehend nicht verfügbar — bitte versuchen Sie es später erneut.",
          pl: "Ten koncert jest tymczasowo niedostępny — spróbuj ponownie później.",
        })}
      </div>
    );
  },
  notFoundComponent: () => {
    const { lang } = useI18n();
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-foreground/70">
        <p>{tr(lang, { no: "Fant ikke konserten.", en: "Concert not found.", sv: "Konserten hittades inte.", de: "Konzert nicht gefunden.", pl: "Nie znaleziono koncertu." })}</p>
        <Link to="/" className="text-gold underline">{tr(lang, { no: "Tilbake til forsiden", en: "Back home", sv: "Tillbaka till startsidan", de: "Zurück zur Startseite", pl: "Powrót do strony głównej" })}</Link>
      </div>
    );
  },
  component: ConcertPage,
});

function ConcertPage() {
  const { concert: c } = Route.useLoaderData();
  const { lang } = useI18n();
  const dateStr = formatConcertDays(c, lang);
  const past = isPast(c);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <article className="max-w-4xl mx-auto px-6 py-16">
        <div className="mb-3 text-xs font-mono uppercase tracking-widest text-gold">
          {c.event_type === "festival"
            ? tr(lang, { no: "Festival", en: "Festival", sv: "Festival", de: "Festival", pl: "Festiwal" })
            : c.event_type === "jam"
              ? jamLabel(lang)
            : c.event_type === "tour"
              ? tr(lang, { no: "Turné", en: "Tour", sv: "Turné", de: "Tournee", pl: "Trasa koncertowa" })
              : tr(lang, { no: "Konsert", en: "Concert", sv: "Konsert", de: "Konzert", pl: "Koncert" })}
        </div>
        <ConcertIconSheet />
        <h1 className="font-display text-4xl md:text-5xl mb-4">{c.title}</h1>
        {c.artist_name && (
          <p className="text-lg text-foreground/80 mb-6">
            {c.artist_slug ? (
              <Link to={artistDetailPath(lang, c.artist_slug) as any} className="text-gold underline underline-offset-4 decoration-gold/50 hover:decoration-gold">
                {c.artist_name}
              </Link>
            ) : c.artist_name}
          </p>
        )}

        {c.cover_image && (
          <img src={c.cover_image} alt={c.title} className="w-full rounded-lg border border-border mb-8" loading="eager" />
        )}

        <div className="grid sm:grid-cols-2 gap-4 mb-8 text-sm">
          {dateStr && (
            <div className="flex items-center gap-2 text-foreground/80">
              <Calendar className="size-4 text-gold" />
              <span>{dateStr}</span>
            </div>
          )}
          {(c.venue || c.city) && (
            <div className="text-foreground/80">
              <ConcertPlace c={c} lang={lang} />
            </div>
          )}
          {c.start_time && (
            <div className="flex items-center gap-2 text-foreground/80">
              <Clock className="size-4 text-gold" />
              <span>{c.start_time}</span>
            </div>
          )}
        </div>

        {c.description_en && (
          <div className="prose prose-invert max-w-none whitespace-pre-line text-foreground/85 leading-relaxed">
            {c.description_en}
          </div>
        )}

        <div className="mt-10 flex flex-wrap gap-3">
          {past ? (
            <p className="text-foreground/70">
              {tr(lang, {
                no: "Denne konserten er spilt.",
                en: "This concert has been played.",
                sv: "Den här konserten är spelad.",
                de: "Dieses Konzert ist vorbei.",
                pl: "Ten koncert już się odbył.",
              })}
            </p>
          ) : (
            <ConcertTickets c={c} lang={lang} />
          )}
          {c.youtube_video_id && (
            <a href={`https://www.youtube.com/watch?v=${c.youtube_video_id}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-border hover:border-gold/60">
              <Play className="size-4" /> {tr(lang, { no: "Se på YouTube", en: "Watch on YouTube", sv: "Se på YouTube", de: "Auf YouTube ansehen", pl: "Obejrzyj na YouTube" })}
            </a>
          )}
        </div>

        {c.youtube_video_id && (
          <div className="mt-10 aspect-video rounded-lg overflow-hidden border border-border">
            <YouTubeEmbed videoId={c.youtube_video_id} title={c.title} className="!rounded-none !border-0" />
          </div>
        )}
        <Link to={localizedPath("/concerts", lang) as any} className="mt-12 inline-flex items-center gap-2 text-gold hover:underline underline-offset-4">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {tr(lang, { no: "Alle konserter", en: "All concerts", sv: "Alla konserter", de: "Alle Konzerte", pl: "Wszystkie koncerty" })}
        </Link>
      </article>
      <MerchCta />
      <SiteFooter />
    </div>
  );
}
