import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock, Ticket } from "lucide-react";
import { ConcertPlace } from "@/components/ConcertPlace";
import { SafeImage } from "@/components/SafeImage";
import { useI18n, tr, type Lang } from "@/i18n";
import { resolveArtistImage } from "@/lib/artistImageMap";
import {
  concertPath,
  countryLabel,
  formatConcertDate,
  formatConcertDays,
  jamLabel,
  localNow,
} from "@/lib/concerts";
import type { ConcertListItem } from "@/lib/concerts.functions";
import { artistDetailPath } from "@/lib/locale";

const UNDATED = "undated";

function groupByMonth(concerts: ConcertListItem[]): [string, ConcertListItem[]][] {
  const months = new Map<string, ConcertListItem[]>();
  for (const c of concerts) {
    const key = c.event_date?.slice(0, 7) ?? UNDATED;
    months.set(key, [...(months.get(key) ?? []), c]);
  }
  return [...months];
}

/** Upcoming concerts by month, with a filter for each country that has any. */
export function ConcertListings({ concerts }: { concerts: ConcertListItem[] }) {
  const { lang } = useI18n();
  const [country, setCountry] = useState<string | null>(null);
  const countries = [
    ...new Set(concerts.map((c) => c.country).filter((c): c is string => !!c)),
  ].sort((a, b) => countryLabel(a, lang).localeCompare(countryLabel(b, lang), lang));
  const shown = country ? concerts.filter((c) => c.country === country) : concerts;

  const chip = (value: string | null, label: string, count: number) => (
    <button
      key={value ?? "all"}
      type="button"
      aria-pressed={country === value}
      onClick={() => setCountry(value)}
      className={`px-4 py-2 rounded-full border text-sm transition ${
        country === value
          ? "bg-gold text-background border-gold font-medium"
          : "border-border text-foreground/80 hover:border-gold/60 hover:text-gold"
      }`}
    >
      {label}{" "}
      <span className={country === value ? "opacity-70" : "text-foreground/50"}>{count}</span>
    </button>
  );

  return (
    <>
      {countries.length > 1 && (
        <div
          role="group"
          aria-label={tr(lang, {
            no: "Velg land",
            en: "Choose country",
            sv: "Välj land",
            de: "Land wählen",
            pl: "Wybierz kraj",
          })}
          className="flex flex-wrap gap-2 mb-10"
        >
          {chip(
            null,
            tr(lang, { no: "Alle", en: "All", sv: "Alla", de: "Alle", pl: "Wszystkie" }),
            concerts.length,
          )}
          {countries.map((c) =>
            chip(c, countryLabel(c, lang), concerts.filter((x) => x.country === c).length),
          )}
        </div>
      )}
      {groupByMonth(shown).map(([month, items]) => (
        <section key={month} className="mb-12">
          <h2 className="font-display text-2xl text-gold border-b border-gold/25 pb-2 mb-2 first-letter:uppercase">
            {month === UNDATED
              ? tr(lang, {
                  no: "Dato kommer",
                  en: "Date to be announced",
                  sv: "Datum kommer",
                  de: "Termin folgt",
                  pl: "Data wkrótce",
                })
              : formatConcertDate(`${month}-01`, lang, { month: "long", year: "numeric" })}
          </h2>
          <ul>
            {items.map((c) => (
              <ConcertRowItem key={c.slug} c={c} lang={lang} />
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

function ConcertRowItem({ c, lang }: { c: ConcertListItem; lang: Lang }) {
  const date = c.event_date;
  const now = localNow(c.country).date;
  const today = !!date && date <= now && (c.end_date ?? date) >= now;
  const photo = c.artist_slug ? resolveArtistImage(c.artist_img, "card") : null;
  const name = c.artist_name ?? c.title;

  return (
    <li className="grid grid-cols-[3.5rem_1fr] md:grid-cols-[4.5rem_1fr_auto] gap-x-4 md:gap-x-6 gap-y-3 items-center py-4 border-b border-border/60">
      <div
        className={`text-center rounded-md py-2 border ${today ? "border-gold bg-gold/10" : "border-border bg-card/60"}`}
      >
        {date && (
          <time dateTime={date.slice(0, 10)}>
            <span className="block text-[11px] uppercase text-foreground/60">
              {formatConcertDate(date, lang, { weekday: "short" })}
            </span>
            <span className="block font-display text-2xl leading-none my-0.5">
              {Number(date.slice(8, 10))}
            </span>
            <span className="block text-[11px] uppercase text-gold">
              {formatConcertDate(date, lang, { month: "short" })}
            </span>
          </time>
        )}
      </div>

      <div className="flex items-center gap-4 min-w-0">
        {photo && (
          <Link
            to={artistDetailPath(lang, c.artist_slug!) as any}
            tabIndex={-1}
            aria-hidden="true"
            className="hidden sm:block shrink-0 order-last ml-auto"
          >
            <SafeImage
              src={photo}
              alt=""
              thumb
              loading="lazy"
              className="size-14 rounded-full object-cover object-top border border-gold/40"
            />
          </Link>
        )}
        <div className="min-w-0">
          {c.event_type === "jam" && (
            <p className="text-[10px] font-mono uppercase tracking-widest text-gold mb-0.5">
              {jamLabel(lang)}
            </p>
          )}
          {c.event_type === "festival" && (
            <p className="text-[10px] font-mono uppercase tracking-widest text-gold mb-0.5">
              {tr(lang, {
                no: "Festival",
                en: "Festival",
                sv: "Festival",
                de: "Festival",
                pl: "Festiwal",
              })}
              {c.end_date && c.end_date !== c.event_date && (
                <span className="normal-case tracking-normal text-foreground/70">
                  {" "}
                  · {formatConcertDays(c, lang)}
                </span>
              )}
            </p>
          )}
          <h3 className="font-display text-xl leading-snug">
            <Link to={concertPath(c, lang) as any} className="hover:text-gold transition">
              {name}
            </Link>
          </h3>
          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-foreground/70">
            <ConcertPlace c={c} lang={lang} />
            {c.start_time && (
              <span className="inline-flex items-start gap-1.5">
                <Clock className="size-3.5 mt-0.5 text-gold shrink-0" aria-hidden="true" />
                {c.start_time}
              </span>
            )}
          </div>
          {c.artist_slug && (
            <Link
              to={artistDetailPath(lang, c.artist_slug) as any}
              className="mt-1.5 inline-block text-sm text-gold underline underline-offset-4 decoration-gold/50 hover:decoration-gold"
            >
              {tr(lang, {
                no: "Les om artisten",
                en: "Read about the artist",
                sv: "Läs om artisten",
                de: "Mehr über den Künstler",
                pl: "Przeczytaj o artyście",
              })}
            </Link>
          )}
        </div>
      </div>

      <div className="col-start-2 md:col-start-3 md:justify-self-end">
        <ConcertTickets c={c} lang={lang} />
      </div>
    </li>
  );
}

/** Ticket button, or an honest word on why there is none. */
export function ConcertTickets({
  c,
  lang,
}: {
  c: Pick<ConcertListItem, "ticket_url" | "ticket_status" | "source_url" | "event_type">;
  lang: Lang;
}) {
  const button =
    "inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition";
  const note =
    c.ticket_status === "sold_out"
      ? tr(lang, {
          no: "Utsolgt",
          en: "Sold out",
          sv: "Utsålt",
          de: "Ausverkauft",
          pl: "Wyprzedane",
        })
      : c.ticket_status === "free"
        ? tr(lang, {
            no: "Gratis inngang",
            en: "Free entry",
            sv: "Fri entré",
            de: "Eintritt frei",
            pl: "Wstęp wolny",
          })
        : c.ticket_status === "door"
          ? tr(lang, {
              no: "Billetter i døra",
              en: "Tickets at the door",
              sv: "Biljetter i dörren",
              de: "Abendkasse",
              pl: "Bilety przy wejściu",
            })
          : null;
  const sells = c.ticket_url && c.ticket_status !== "sold_out";

  return (
    <div className="flex flex-wrap items-center gap-3">
      {note && <span className="text-sm text-foreground/70">{note}</span>}
      {sells ? (
        <a
          href={c.ticket_url!}
          target="_blank"
          rel="noopener noreferrer"
          className={`${button} bg-gold text-background hover:opacity-90`}
        >
          <Ticket className="size-4" aria-hidden="true" />
          {tr(lang, {
            no: "Billetter",
            en: "Tickets",
            sv: "Biljetter",
            de: "Tickets",
            pl: "Bilety",
          })}
        </a>
      ) : (
        c.source_url && (
          <a
            href={c.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${button} border border-gold/40 text-gold hover:border-gold`}
          >
            {c.event_type === "festival"
              ? tr(lang, {
                  no: "Festivalens side",
                  en: "Festival site",
                  sv: "Festivalens sida",
                  de: "Zum Festival",
                  pl: "Strona festiwalu",
                })
              : tr(lang, {
                  no: "Mer info",
                  en: "More info",
                  sv: "Mer info",
                  de: "Mehr Infos",
                  pl: "Więcej informacji",
                })}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        )
      )}
    </div>
  );
}
