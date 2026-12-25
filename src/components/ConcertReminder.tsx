import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { X } from "lucide-react";
import { useI18n, tr, type Lang } from "@/i18n";
import { concertPath, localNow, placeLine } from "@/lib/concerts";
import { concertsToRemember, type ReminderItem } from "@/lib/concerts.functions";

// A concert poster that swings out from the side of the front page on days
// with a concert or the day before, hangs there for a while and slides back behind a small tab.
// Styles: .gig-* in styles.css.

const HANGER = import.meta.env.VITE_HANGER ?? "gig-neck";
const APPEAR_AFTER_MS = 1500;
const HANG_MS = 30_000;
const MAX_SHOWN = 3;
const EVENING_FROM = "17:00";
const STORAGE_KEY = "slowblues-concert-reminder";

type Stored = { date: string; closed: boolean };

function readStored(): Stored | null {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as Stored | null;
  } catch {
    return null;
  }
}

function store(closed: boolean) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ date: localNow().date, closed } satisfies Stored),
    );
  } catch {
    // Without storage the poster simply comes back on the next visit.
  }
}

function dayLabel(c: ReminderItem, lang: Lang): string {
  if (c.day === "tomorrow")
    return tr(lang, { no: "I morgen", en: "Tomorrow", sv: "I morgon", de: "Morgen", pl: "Jutro" });
  return tr(lang, { no: "I dag", en: "Today", sv: "I dag", de: "Heute", pl: "Dzisiaj" });
}

function reminderHeading(concerts: ReminderItem[], lang: Lang): string {
  const what =
    concerts.length > 1
      ? "concerts"
      : concerts[0].event_type === "festival"
        ? "festival"
        : "concert";
  const noun = {
    concert: { no: "konserten", en: "concert", sv: "konserten", de: "das Konzert", pl: "koncertu" },
    concerts: {
      no: "konsertene",
      en: "concerts",
      sv: "konserterna",
      de: "die Konzerte",
      pl: "koncertów",
    },
    festival: {
      no: "festivalen",
      en: "festival",
      sv: "festivalen",
      de: "das Festival",
      pl: "festiwalu",
    },
  }[what][lang];

  // Both days on the poster: each concert carries its own day instead.
  if (new Set(concerts.map((c) => c.day)).size > 1) {
    return tr(lang, {
      no: `Husk ${noun}`,
      en: `Don't miss the ${noun}`,
      sv: `Glöm inte ${noun}`,
      de: `Nicht verpassen: ${noun}`,
      pl: `Nie przegap ${noun}`,
    });
  }
  const when =
    concerts[0].day === "tomorrow"
      ? "tomorrow"
      : concerts.every((c) => (c.start_time ?? "") >= EVENING_FROM)
        ? "tonight"
        : "today";
  const time = {
    today: { no: "i dag", en: "today's", sv: "i dag", de: "heute", pl: "dzisiaj" },
    tonight: {
      no: "i kveld",
      en: "tonight's",
      sv: "i kväll",
      de: "heute Abend",
      pl: "dziś wieczorem",
    },
    tomorrow: { no: "i morgen", en: "tomorrow's", sv: "i morgon", de: "morgen", pl: "jutro" },
  }[when][lang];
  return tr(lang, {
    no: `Husk ${noun} ${time}`,
    en: `Don't miss ${time} ${noun}`,
    sv: `Glöm inte ${noun} ${time}`,
    de: `Nicht verpassen: ${noun} ${time}`,
    pl: `Nie przegap ${noun} ${time}`,
  });
}

export function ConcertReminder() {
  const { lang } = useI18n();
  const { data } = useQuery({
    queryKey: ["concerts-to-remember", lang],
    queryFn: () => concertsToRemember({ data: { lang } }),
    staleTime: 10 * 60 * 1000,
  });
  const concerts = data?.concerts ?? [];
  const hasConcerts = concerts.length > 0;

  // "waiting" until we know whether this visitor has seen it today.
  const [state, setState] = useState<"waiting" | "out" | "tab" | "closed">("waiting");
  const [held, setHeld] = useState(false);
  const remaining = useRef(HANG_MS);
  const closeButton = useRef<HTMLButtonElement>(null);
  const openedByHand = useRef(false);

  useEffect(() => {
    if (!hasConcerts || state !== "waiting") return;
    const stored = readStored();
    if (stored?.date === localNow().date) {
      setState(stored.closed ? "closed" : "tab");
      return;
    }
    const timer = setTimeout(() => {
      store(false);
      setState("out");
    }, APPEAR_AFTER_MS);
    return () => clearTimeout(timer);
  }, [hasConcerts, state]);

  // The clock stands still while someone is pointing at, touching or tabbing through the poster.
  useEffect(() => {
    if (state !== "out" || held) return;
    const started = performance.now();
    const timer = setTimeout(() => setState("tab"), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (performance.now() - started));
    };
  }, [state, held]);

  useEffect(() => {
    if (state === "out" && openedByHand.current) closeButton.current?.focus();
  }, [state]);

  if (!hasConcerts || state === "closed") return null;

  const days = new Set(concerts.map((c) => c.day));
  const heading = reminderHeading(concerts, lang);
  const rest = concerts.length - MAX_SHOWN;

  return (
    <>
      <aside
        className={`gig ${HANGER}${state === "out" ? "" : " is-away"}`}
        aria-label={heading}
        aria-hidden={state !== "out"}
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={(e) => {
          // A finger "leaves" as soon as it lifts; give the reader the full time again.
          if (e.pointerType !== "mouse") remaining.current = HANG_MS;
          setHeld(false);
        }}
        onFocus={(e) => {
          if (e.target.matches(":focus-visible")) setHeld(true);
        }}
        onBlur={() => setHeld(false)}
      >
        <div className="gig-hanger" />
        <div className="gig-sheet">
          <div className="gig-lines" />
          <button
            ref={closeButton}
            type="button"
            className="gig-close"
            aria-label={tr(lang, {
              no: "Lukk",
              en: "Close",
              sv: "Stäng",
              de: "Schließen",
              pl: "Zamknij",
            })}
            onClick={() => {
              store(true);
              setState("closed");
            }}
          >
            <X className="size-4" strokeWidth={3} aria-hidden="true" />
          </button>
          <div className="poster poster-worn-1">
            <p className="gig-heading">{heading}</p>
            <div>
              {concerts.slice(0, MAX_SHOWN).map((c) => (
                <section key={c.slug} className="gig-show">
                  {days.size > 1 && <p className="gig-day">{dayLabel(c, lang)}</p>}
                  <Link to={concertPath(c, lang) as any} className="gig-name">
                    {c.artist_name ?? c.title}
                  </Link>
                  <p className="gig-place">
                    {[placeLine(c, lang), c.start_time].filter(Boolean).join(", ")}
                  </p>
                  {c.ticket_status === "sold_out" ? (
                    <p className="gig-place gig-sold">
                      {tr(lang, {
                        no: "Utsolgt",
                        en: "Sold out",
                        sv: "Utsålt",
                        de: "Ausverkauft",
                        pl: "Wyprzedane",
                      })}
                    </p>
                  ) : (
                    c.ticket_url && (
                      <a
                        href={c.ticket_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gig-ticket"
                      >
                        {tr(lang, {
                          no: "Billetter",
                          en: "Tickets",
                          sv: "Biljetter",
                          de: "Tickets",
                          pl: "Bilety",
                        })}
                      </a>
                    )
                  )}
                </section>
              ))}
            </div>
            {rest > 0 && (
              <Link to="/concerts" className="gig-more">
                {tr(lang, {
                  no: `Og ${rest} til`,
                  en: `And ${rest} more`,
                  sv: `Och ${rest} till`,
                  de: `Und ${rest} weitere`,
                  pl: `I jeszcze ${rest}`,
                })}
              </Link>
            )}
          </div>
        </div>
      </aside>
      {state === "tab" && (
        <button
          type="button"
          className="gig-tab"
          onClick={() => {
            openedByHand.current = true;
            remaining.current = HANG_MS;
            setHeld(false);
            setState("out");
          }}
        >
          {days.has("today")
            ? tr(lang, {
                no: "Live i dag",
                en: "Live today",
                sv: "Live i dag",
                de: "Heute live",
                pl: "Dziś na żywo",
              })
            : tr(lang, {
                no: "Live i morgen",
                en: "Live tomorrow",
                sv: "Live i morgon",
                de: "Morgen live",
                pl: "Jutro na żywo",
              })}
        </button>
      )}
    </>
  );
}
