import { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ExternalLink, Globe } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { ArtistBiography, ChapterTitle } from "@/components/artists/ArtistBiography";
import { ARTIST_GEAR_HEADING, ArtistGear } from "@/components/artists/ArtistGear";
import { ArtistHero } from "@/components/artists/ArtistHero";
import { ArtistInitialsPlaceholder } from "@/components/artists/ArtistInitialsPlaceholder";
import { ArtistTabs } from "@/components/artists/ArtistTabs";
import { ArtistYouTube, VideoModal } from "@/components/artists/ArtistYouTube";
import { DiscographyTable } from "@/components/artists/DiscographyTable";
import { NameLink } from "@/components/artists/NameLink";
import { SongLink } from "@/components/artists/SongLink";
import { SongList } from "@/components/artists/SongList";
import { PROFILE_LABELS, type ProfileLabels } from "@/components/artists/profileLabels";
import { ARTIST_COUNTRIES, countryPath } from "@/data/artistCountries";
import { similarGear } from "@/data/similarGear";
import { artistGearLinks } from "@/lib/artistGear";
import { resolveArtistImage } from "@/lib/artistImageMap";
import {
  biographyBlocks, buildIntro, collectSources, formatActiveYears, instrumentNames, keySongs, labelNames, originText, parseLifeEvent,
  splitMilestones, startSongs, stripSources, stripSourcesDeep, subtitleParts, type KeySong,
} from "@/lib/artistProfile";
import type { ArtistLink } from "@/lib/artistHead.functions";
import { moodTags, techniqueTags } from "@/lib/artistMood";
import { isGroup } from "@/lib/artistJsonLd";
import { bioChapters, isPullQuote } from "@/lib/bioChapters";
import { localizeCredit, localizeGenres, localizeInstrumentCategory, localizePlace, noteFitsLocale } from "@/lib/artistTerms";
import {
  useArtist, pickLang, pickLangArray, pickLangJsonb,
  type ArtistRecord, type Lang, type FamilyEntry, type InstrumentEntry, type CollaboratorEntry, type DiscographyEntry, type AwardEntry, type PressQuote,
} from "@/lib/artists";
import { fetchConcertReviewsByArtistSlug, type ConcertReview } from "@/lib/concertReviews.functions";
import { albumTitles } from "@/lib/affiliate";
import { artistDetailPath, artistsListPath, localizedPath, SUPPORTED_LOCALES, type ArtistLocale } from "@/lib/locale";
import { normName } from "@/lib/nameIndex";

const CHIP = "rounded-full border border-border bg-card/60 px-2.5 py-0.5 text-foreground/90";
const CHIP_LINK = "border-gold/30 text-gold transition hover:border-gold hover:bg-gold/10";
const PAGER = "group min-w-0 break-words rounded-xl border border-border bg-card/40 p-4 transition hover:border-gold/60";

/** Section ids double as the anchors of the tab bar. */
const SECTION = { overview: "oversikt", biography: "biografi", discography: "diskografi", gear: "utstyr-historier", listen: "se-lytt", related: "relaterte" } as const;

// Every text on the page in the page language, with the "(Kilde: …)" notes taken out and
// gathered for the source list at the bottom.
function readProfile(a: ArtistRecord, locale: ArtistLocale) {
  const lang = locale as Lang;
  const cited = new Set<string>();
  const cite = (name: string) => cited.add(name);
  const text = (field: "biography" | "short" | "influence") => {
    const v = pickLang(a, lang, field);
    // Some biographies were saved with the characters "\n" instead of a line break.
    return v ? stripSources(v.replace(/\\n/g, "\n"), cite) : null;
  };
  const list = <T,>(field: Parameters<typeof pickLangJsonb>[2]) => stripSourcesDeep(pickLangJsonb<T>(a, lang, field), cite);
  // A few rows hold a plain sentence where an object is expected.
  const objects = <T,>(rows: T[], fromText: (s: string) => T) => rows.filter(Boolean).map((r) => (typeof r === "string" ? fromText(r) : r));

  const short = text("short");
  const biography = text("biography");
  const influence = text("influence");
  const discography = list<DiscographyEntry>("discography");
  const instruments = objects(list<InstrumentEntry>("instruments"), (name) => ({ category: "", name }));
  const rawSongs = ((a as unknown as Record<string, unknown>)[`signature_songs_${lang}`] ?? []) as unknown;
  const songs = keySongs(a, stripSourcesDeep(Array.isArray(rawSongs) ? rawSongs : [], cite), discography);

  const englishNotes = new Set(locale === "en" ? [] : stripSourcesDeep(pickLangJsonb<CollaboratorEntry>(a, "en", "collaborators"), cite)
    .map((c) => c?.note).filter((note) => note && note.split(" ").length > 2));
  // The booking note is stored per language in note_i18n; older rows only have the single `note`.
  const translatedBookingNote = a.booking_info.note_i18n?.[locale];
  const bookingNote = a.booking_info.note ? stripSources(a.booking_info.note, cite) : "";

  // Some rows store these as { note, source } objects instead of plain strings.
  const formative = list<string | { note?: string }>("formative")
    .map((entry) => (typeof entry === "string" ? entry : entry?.note ?? ""))
    .filter(Boolean);

  return {
    // An untranslated note is kept in every language when it holds contact details, otherwise where it can be read.
    bookingNote: translatedBookingNote ?? (noteFitsLocale(bookingNote, locale) || /@|\d{3} ?\d{3}/.test(bookingNote) ? bookingNote : ""),
    biography: biographyBlocks(biography ?? ""),
    influence: biographyBlocks(influence ?? ""),
    intro: buildIntro(a.name, short, influence, biography),
    discography,
    albums: albumTitles(Object.fromEntries(SUPPORTED_LOCALES.map((l) => [l, pickLangJsonb<DiscographyEntry>(a, l, "discography")])), locale),
    instruments,
    songs,
    ...splitMilestones(formative, locale),
    influences: stripSourcesDeep(pickLangArray(a, lang, "influences"), cite),
    family: objects(list<FamilyEntry>("family"), (note) => ({ relation: "", name: "", note })),
    // Some notes on collaborators were never translated; the name is shown without them.
    collaborators: objects(list<CollaboratorEntry>("collaborators"), (note) => ({ name: "", note })).map((c) =>
      c.note && englishNotes.has(c.note) ? { ...c, note: undefined } : c),
    anecdotes: list<string>("anecdotes"),
    awards: list<AwardEntry>("awards"),
    pressQuotes: objects<PressQuote>(list<PressQuote>("press_quotes"), (quote) => ({ quote: quote.replace(/^["“«]/, "").replace(/["”»](?=\s*\(|$)/, ""), author: "" })),
    // Video notes are stored in one language only, so they are shown where they can be read.
    videos: stripSourcesDeep(a.videos, cite).map((v) => (v.note && !noteFitsLocale(v.note, locale) ? { ...v, note: undefined } : v)),
    sources: collectSources(a, cited),
  };
}

// Names that a free-text YouTube search confuses with something else. These profiles only show their stored videos.
const NO_YOUTUBE_SEARCH = new Set([
  "oz-and-the-wizards", // brings up "The Wizard of Oz" theatre shows
]);

export function ArtistDetailView({ slug, locale, initial, related = [], nameLinks, inspired = [], prev, next }: {
  slug: string;
  locale: ArtistLocale;
  initial?: ArtistRecord | null;
  related?: ArtistRecord[];
  /** normalised name -> slug, for the names on this profile that have a profile of their own */
  nameLinks?: Record<string, string>;
  /** artists here who name this one as an influence */
  inspired?: ArtistLink[];
  prev?: ArtistLink | null;
  next?: ArtistLink | null;
}) {
  const lang = locale as Lang;
  const t: ProfileLabels = PROFILE_LABELS[locale];
  const { data: a, loading, error } = useArtist(slug, initial);
  const nameIndex = useMemo(() => new Map(Object.entries(nameLinks ?? {})), [nameLinks]);
  const profile = useMemo(() => (a ? readProfile(a, locale) : null), [a, locale]);
  const [concertReviews, setConcertReviews] = useState<ConcertReview[]>([]);
  const [playing, setPlaying] = useState<KeySong | null>(null);
  const [emptySearchFor, setEmptySearchFor] = useState<string | null>(null);
  const onEmptySearch = useCallback(() => setEmptySearchFor(slug), [slug]);

  useEffect(() => {
    let cancelled = false;
    fetchConcertReviewsByArtistSlug({ data: { slug } })
      .then((rows) => { if (!cancelled) setConcertReviews(rows); })
      .catch(() => { if (!cancelled) setConcertReviews([]); });
    return () => { cancelled = true; };
  }, [slug]);

  useEffect(() => {
    if (!playing) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setPlaying(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [playing]);

  if (loading) return <div className="max-w-3xl mx-auto px-6 py-32 text-center text-muted-foreground">{t.loading}</div>;
  if (error) return (
    <div className="max-w-2xl mx-auto px-6 py-32 text-center">
      <p className="text-destructive mb-4">{t.error}: {error}</p>
      <Link to={artistsListPath(locale)} className="text-gold hover:underline">← {t.back}</Link>
    </div>
  );
  if (!a || !profile) return (
    <div className="max-w-2xl mx-auto px-6 py-32 text-center">
      <h1 className="font-display text-4xl mb-4">{t.notFound}</h1>
      <Link to={artistsListPath(locale)} className="text-gold hover:underline">← {t.back}</Link>
    </div>
  );

  const { songs, milestones, discography, albums, instruments, influences, family, collaborators, anecdotes, awards, pressQuotes, videos, sources } = profile;
  const { links: gearLinks, documented: gearDocumented } = artistGearLinks(a, locale);
  const notActive = isNotActive(a);
  const gallery = a.gallery_images.map((p) => resolveArtistImage(p)).filter(Boolean) as string[];
  const youtubeIds = Array.from(new Set([...a.youtube_video_ids, ...videos.map((v) => v.youtube_id)])).filter(Boolean);
  const hasLinks = !!a.website_url || Object.keys(a.social_links).length > 0 || a.external_links.length > 0;

  const countryPage = ARTIST_COUNTRIES.find((c) => c.country === a.country);
  const facts = [
    { label: t.origin, value: originText(a, locale) },
    { label: t.genre, value: localizeGenres(a.styles, locale).join(" · ") },
    { label: t.instrumentsShort, value: instrumentNames(a, instruments, locale).join(", ") },
    { label: t.labelsShort, value: labelNames(a, discography, locale).join(", ") },
  ].filter((f) => f.value);

  // Auto-fetched YouTube videos: only a fallback for artists with little stored content.
  // Each live search costs YouTube API quota (100 units), so artists that already have
  // stored videos/songs never trigger it.
  const searchesYouTube = !NO_YOUTUBE_SEARCH.has(slug) && a.videos.length + a.key_recordings.length < 3 && emptySearchFor !== slug;
  const storedMedia = videos.length > 0 || youtubeIds.length > 0 || a.key_recordings.length > 0 || gallery.length > 0;

  const chapters = bioChapters(profile.biography, a, locale);
  const pullQuote = chapters.length > 2 ? pressQuotes.find((q) => q.author && isPullQuote(q.quote)) : undefined;
  const otherQuotes = pressQuotes.filter((q) => q !== pullQuote);
  const life = lifeFacts(a, locale, t);
  const show = {
    [SECTION.overview]: true,
    [SECTION.biography]: profile.biography.length > 0 || profile.influence.length > 0,
    [SECTION.discography]: discography.length > 0 || songs.length > 5,
    [SECTION.gear]: instruments.length > 0 || gearLinks.length > 0 || similarGear(slug).length > 0 || anecdotes.length > 0 || collaborators.length > 0,
    [SECTION.listen]: storedMedia || searchesYouTube,
    [SECTION.related]: related.length > 0,
  };
  const tabs = [
    { id: SECTION.overview, label: t.overview },
    { id: SECTION.biography, label: t.biography },
    { id: SECTION.discography, label: t.discography, count: discography.length },
    { id: SECTION.gear, label: t.gear },
    { id: SECTION.listen, label: t.videos, count: new Set([...youtubeIds, ...a.key_recordings.map((r) => r.youtube_id)]).size },
    { id: SECTION.related, label: t.related, count: related.length },
  ].filter((tab) => show[tab.id]);

  const mood = moodTags(a.styles, locale);
  const technique = techniqueTags(a, locale);
  const essential = songs.slice(0, 5);
  const overviewCards = Number(essential.length > 0) + Number(milestones.length > 0);

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-7">
        <Link to={artistsListPath(locale)} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-gold mb-4">
          <ArrowLeft className="size-4" /> {t.back}
        </Link>
        <ArtistHero
          name={a.name}
          slug={slug}
          locale={locale}
          t={t}
          image={resolveArtistImage(a.img) ?? null}
          group={!a.born || isGroup(a)}
          imageCredit={a.image_credit && !/ai-generated/i.test(a.image_credit) ? localizeCredit(a.image_credit, locale) : a.image_credit}
          subtitle={subtitleParts(a, locale)}
          facts={facts}
          songs={startSongs(songs)}
          onPlay={setPlaying}
        />
      </div>

      <ArtistTabs key={slug} tabs={tabs} label={t.sections} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-7 pb-20 space-y-16">
        <Section id={SECTION.overview} title={t.overview}>
          <div className={`grid gap-6 items-start ${overviewCards === 2 ? "lg:grid-cols-[1.5fr_1fr_1fr]" : overviewCards === 1 ? "lg:grid-cols-[2fr_1fr]" : ""}`}>
            <div className="max-w-2xl space-y-4 text-[17px] leading-relaxed text-foreground/90">
              {profile.intro.map((p) => <p key={p}>{p}</p>)}
              <dl className="space-y-3 border-t border-border pt-4 text-sm">
                <TagRow label={t.influencedBy}>
                  {influences.map((name) => {
                    const known = nameIndex.get(normName(name));
                    return known ? (
                      <Link key={name} to={artistDetailPath(locale, known)} className={`${CHIP} ${CHIP_LINK}`}>{name}</Link>
                    ) : (
                      <span key={name} className={CHIP}>{name}</span>
                    );
                  })}
                </TagRow>
                <TagRow label={t.inspired}>
                  {inspired.slice(0, 8).map((o) => (
                    <Link key={o.slug} to={artistDetailPath(locale, o.slug)} className={`${CHIP} ${CHIP_LINK}`}>{o.name}</Link>
                  ))}
                </TagRow>
                <TagRow label={t.mood}>
                  {mood.map((m) =>
                    m.style ? (
                      <Link key={m.label} to="/styles" hash={m.style} className={`${CHIP} ${CHIP_LINK}`}>{m.label}</Link>
                    ) : (
                      <span key={m.label} className={CHIP}>{m.label}</span>
                    ),
                  )}
                </TagRow>
                <TagRow label={t.technique}>{technique.length > 0 ? [<span key="technique">{technique.join(" · ")}</span>] : []}</TagRow>
              </dl>
            </div>
            {essential.length > 0 && (
              <Panel title={t.essential}>
                <ol className="space-y-2.5">
                  {essential.map((s, i) => (
                    <li key={`${s.title}-${i}`} className="flex gap-2.5">
                      <span className="w-4 shrink-0 text-right text-muted-foreground">{i + 1}.</span>
                      <span className="min-w-0">
                        <SongLink song={s} artistName={a.name} t={t} onPlay={setPlaying} className="hover:text-gold hover:underline underline-offset-4" />
                        {s.year && <span className="text-muted-foreground"> ({s.year})</span>}
                      </span>
                    </li>
                  ))}
                </ol>
              </Panel>
            )}
            {milestones.length > 0 && (
              <Panel title={t.milestones}>
                <ol className="ml-1 space-y-3 border-l border-border">
                  {milestones.map((m, i) => (
                    <li key={i} className="relative pl-5">
                      <span aria-hidden="true" className="absolute -left-[4.5px] top-1.5 size-2 rounded-full bg-gold" />
                      <div className="font-semibold">{m.when}</div>
                      <div className="text-sm leading-snug text-muted-foreground">{m.text}</div>
                    </li>
                  ))}
                </ol>
              </Panel>
            )}
          </div>
        </Section>

        {show[SECTION.biography] && (
          <Section id={SECTION.biography} title={t.biography}>
            <ArtistBiography
              chapters={chapters}
              facts={life}
              // The stored details are English prose, so only the English page quotes them.
              factsNote={parseLifeEvent(a.born, locale)?.uncertain ? `${t.uncertainBirth}${locale === "en" ? ` ${t.born}: ${a.born}` : ""}` : undefined}
              quote={pullQuote}
              more={[
                { id: "biografi-arv", label: t.legacy, show: profile.influence.length > 0 },
                { id: "biografi-opplevelser", label: t.formative, show: profile.rest.length > 0 },
                { id: "biografi-familie", label: t.family, show: family.length > 0 },
                { id: "biografi-priser", label: t.awards, show: awards.length > 0 },
              ].filter((m) => m.show)}
              t={t}
            >
              {profile.influence.length > 0 && (
                <div id="biografi-arv" className={`scroll-mt-36 ${chapters.length > 0 ? "mt-12" : ""}`}>
                  <ChapterTitle>{t.legacy}</ChapterTitle>
                  <Prose blocks={profile.influence} />
                </div>
              )}
            </ArtistBiography>

            {profile.rest.length > 0 && (
              <SubSection id="biografi-opplevelser" title={t.formative}>
                <ul className="max-w-3xl space-y-2.5">
                  {profile.rest.map((f, i) => (
                    <li key={i} className="flex gap-3 leading-relaxed text-foreground/85"><span className="text-gold">•</span><span>{f}</span></li>
                  ))}
                </ul>
              </SubSection>
            )}

            {family.length > 0 && (
              <SubSection id="biografi-familie" title={t.family}>
                <div className="grid md:grid-cols-2 gap-4">
                  {family.map((f, i) => (
                    <Tile key={i}>
                      {f.relation && <div className="text-xs text-muted-foreground mb-1">{f.relation}</div>}
                      {f.name && <div className="font-medium"><NameLink name={f.name} index={nameIndex} locale={locale} /></div>}
                      {f.note && <p className="mt-1 text-sm text-muted-foreground">{f.note}</p>}
                    </Tile>
                  ))}
                </div>
              </SubSection>
            )}

            {awards.length > 0 && (
              <SubSection id="biografi-priser" title={t.awards}>
                <ul className="grid md:grid-cols-2 gap-x-8">
                  {awards.map((w, i) => (
                    <li key={i} className="flex gap-4 border-b border-border/60 py-2.5">
                      <span className="w-12 shrink-0 font-mono text-gold">{w.year}</span>
                      <span>
                        {w.title}
                        {w.category && <span className="block text-sm text-muted-foreground">{w.category}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </SubSection>
            )}

            {/* Press quotes & critic statements */}
            {otherQuotes.length > 0 && (
              <SubSection title={t.press}>
            <div className="grid md:grid-cols-2 gap-5">
              {otherQuotes.map((q, i) => (
                <figure key={i} className="border border-gold/20 rounded-lg p-5 bg-gold/5">
                  <blockquote className="text-foreground/90 italic leading-relaxed mb-3">"{q.quote}"</blockquote>
                  <figcaption className="text-sm text-muted-foreground">
                    <span className="text-gold font-medium">{q.author}</span>
                    {q.role && <span> · {q.role}</span>}
                    {q.year && <span> · {q.year}</span>}
                    {q.source_url && (
                      <>
                        {" — "}
                        <a href={q.source_url} target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-soft underline underline-offset-4">
                          {q.source_title ?? t.source}
                        </a>
                      </>
                    )}
                    {!q.source_url && q.source_title && <span> — {q.source_title}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
              </SubSection>
            )}

            {/* Concert & festival reviews */}
            {concertReviews.length > 0 && (
              <SubSection title={t.concertReviews}>
            <div className="grid md:grid-cols-2 gap-5">
              {concertReviews.map((r) => {
                const shownQuote = r.quote_text_i18n?.[lang] || r.quote_text;
                const isTranslated = r.quote_language && r.quote_language !== lang && !!r.quote_text_i18n?.[lang];
                return (
                <figure key={r.id} className="border border-gold/20 rounded-lg p-5 bg-gold/5">
                  <blockquote className="text-foreground/90 italic leading-relaxed mb-3">
                    "{shownQuote}"
                    {isTranslated && (
                      <span className="ml-2 text-[10px] uppercase text-gold/70 not-italic">({t.translatedFrom} {r.quote_language})</span>
                    )}
                  </blockquote>
                  <figcaption className="text-sm text-muted-foreground">
                    <span className="text-gold font-medium">{r.event_name}</span>
                    {(r.venue || r.city) && <span> · {[r.venue, r.city].filter(Boolean).join(", ")}</span>}
                    {(r.event_date || r.event_year) && <span> · {r.event_date ?? r.event_year}</span>}
                    <br />
                    {r.review_author && <span>{r.review_author}</span>}
                    {r.source_url ? (
                      <>
                        {" — "}
                        <a href={r.source_url} target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-soft underline underline-offset-4">
                          {r.publication_name ?? t.source}
                        </a>
                      </>
                    ) : (
                      r.publication_name && <span> — {r.publication_name}</span>
                    )}
                  </figcaption>
                </figure>
                );
              })}
            </div>
              </SubSection>
            )}
          </Section>
        )}

        {show[SECTION.discography] && (
          <Section id={SECTION.discography} title={t.discography}>
            {discography.length > 0 && <DiscographyTable rows={discography} albums={albums} artistName={a.name} locale={locale} t={t} nameIndex={nameIndex} />}
            {/* The overview lists the first five; the full list is only needed when there are more */}
            {(songs.length > 5 || songs.some((s) => s.note)) && (
              <SubSection title={t.songs}>
                <ol className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {songs.map((s, i) => (
                    <li key={i} className="rounded-lg border border-border bg-card/40 px-4 py-3">
                      <SongLink song={s} artistName={a.name} t={t} onPlay={setPlaying} className="hover:text-gold hover:underline underline-offset-4" />
                      {s.year && <span className="text-muted-foreground"> ({s.year})</span>}
                      {s.note && <span className="block text-sm text-muted-foreground">{s.note}</span>}
                    </li>
                  ))}
                </ol>
              </SubSection>
            )}
          </Section>
        )}

        {show[SECTION.gear] && (
          <Section id={SECTION.gear} title={t.gear}>
            {instruments.length > 0 && (
              <SubSection id="instrumenter" title={t.instruments}>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {groupInstruments(instruments, locale, t.catOther).map(([category, items]) => (
                    <Tile key={category}>
                      <h4 className="mb-3 text-gold">{category}</h4>
                      <div className="space-y-3">
                        {items.map((it, i) => (
                          <div key={i}>
                            <div className="font-medium">{it.name}</div>
                            {it.years && <div className="text-xs text-muted-foreground">{it.years}</div>}
                            {it.note && <p className="mt-1 text-sm text-muted-foreground">{it.note}</p>}
                          </div>
                        ))}
                      </div>
                    </Tile>
                  ))}
                </div>
              </SubSection>
            )}

            {(gearLinks.length > 0 || similarGear(slug).length > 0) && (
              <SubSection title={ARTIST_GEAR_HEADING[locale]}>
                <ArtistGear slug={slug} links={gearLinks} documented={gearDocumented} locale={locale} similarLabel={t.similarToday} />
              </SubSection>
            )}

            {anecdotes.length > 0 && (
              <SubSection title={t.anecdotes}>
                <div className="grid md:grid-cols-2 gap-4">
                  {anecdotes.map((q, i) => (
                    <Tile key={i}><p className="leading-relaxed text-foreground/85">{q}</p></Tile>
                  ))}
                </div>
              </SubSection>
            )}

            {collaborators.length > 0 && (
              <SubSection title={t.collaborators}>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {collaborators.map((c, i) => (
                    <Tile key={i}>
                      {c.name && <div className="font-medium"><NameLink name={c.name} index={nameIndex} locale={locale} /></div>}
                      {c.years && <div className="text-xs text-muted-foreground">{c.years}</div>}
                      {c.note && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.note}</p>}
                    </Tile>
                  ))}
                </div>
              </SubSection>
            )}
          </Section>
        )}

        {show[SECTION.listen] && (
          <Section id={SECTION.listen} title={t.videos}>
            {/* Curated videos (editor-picked featured/more) */}
            {youtubeIds.length > 0 && (
              <div id="videoer" className="scroll-mt-32">
                <VideoGrid videos={videos} fallbackIds={youtubeIds} featuredLabel={t.featured} watchOnYoutubePrefix={t.watchOnYoutubePrefix} watchVideoGeneric={t.watchVideoGeneric} />
              </div>
            )}

            {/* Songs: stored, pre-verified single tracks (no API calls) */}
            {a.key_recordings.length > 0 && (
              <SubSection id="sanger" title={t.playSongs}><SongList songs={a.key_recordings} watchLabel={t.watchVideoGeneric} /></SubSection>
            )}

            {searchesYouTube && <div className="mt-8 first:mt-0"><ArtistYouTube artistName={a.name} locale={locale} onEmpty={onEmptySearch} /></div>}

            {gallery.length > 0 && (
              <SubSection title={t.gallery}>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {gallery.map((src, i) => (
                    <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-border bg-card/60">
                      <SafeImage src={src} alt="" thumb className="absolute inset-0 size-full object-cover blur-xl scale-110 opacity-40" loading="lazy" />
                      <SafeImage src={src} alt={`${a.name} ${i + 1}`} thumb loading="lazy" className="relative size-full object-contain transition duration-500" />
                    </div>
                  ))}
                </div>
              </SubSection>
            )}
          </Section>
        )}

        {show[SECTION.related] && (
          <Section id={SECTION.related} title={t.related}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {related.map((r) => <RelatedCard key={r.slug} a={r} locale={locale} />)}
            </div>
            {countryPage && (
              <Link to={localizedPath(countryPath(countryPage.slug), locale) as any} className="mt-5 inline-flex items-center gap-1.5 text-sm text-gold hover:underline">
                {countryPage.title[locale]} <ArrowRight className="size-4" />
              </Link>
            )}
          </Section>
        )}

        {hasLinks && (
          <Section title={t.links}>
            <div className="flex flex-wrap gap-3">
              {a.website_url && (
                <a href={a.website_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gold text-primary-foreground font-medium hover:brightness-110 transition text-sm">
                  <Globe className="size-3.5" /> {t.officialWebsite}
                </a>
              )}
              {Object.entries(a.social_links ?? {})
                .filter(([k, v]) => k.toLowerCase() !== "spotify" && typeof v === "string" && v.length > 0)
                .map(([k, v]) => (
                  <a key={k} href={v as string} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gold/40 bg-gold/5 text-gold hover:bg-gold/15 transition text-sm">
                    <ExternalLink className="size-3.5" /> {k}
                  </a>
                ))}
              {a.external_links.map((l, i) => (
                <a key={i} href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card/40 hover:border-gold/50 hover:text-gold transition text-sm">
                  <ExternalLink className="size-3.5" /> {l.label ?? new URL(l.url).hostname.replace(/^www\./, "")}
                </a>
              ))}
            </div>
          </Section>
        )}

        {/* Booking / contact — shown on every LIVING artist's profile page, with
            an invitation to submit or correct booking details via the contact
            form, even before any booking_info has been researched. Hidden for
            deceased artists: an agent/email/phone block (and "update your
            booking details" prompt) doesn't apply once there's no one left to
            book. */}
        {!a.died && !notActive && (
          <Section title={t.booking}>
            <div className="max-w-3xl">
          {a.booking_info && Object.keys(a.booking_info).length > 0 && (
            <div className="grid sm:grid-cols-2 gap-4 text-sm mb-4">
              <BookingField label={t.bookingAgency} value={a.booking_info.booking_agency} notAvailableLabel={t.notPubliclyAvailable} />
              <BookingField label={t.bookingAgent} value={a.booking_info.agent_name} notAvailableLabel={t.notPubliclyAvailable} />
              <BookingField label={t.bookingEmail} value={a.booking_info.booking_email} href={a.booking_info.booking_email ? `mailto:${a.booking_info.booking_email}` : undefined} notAvailableLabel={t.notPubliclyAvailable} />
              <BookingField label={t.bookingPhone} value={a.booking_info.booking_phone} href={a.booking_info.booking_phone ? `tel:${a.booking_info.booking_phone}` : undefined} notAvailableLabel={t.notPubliclyAvailable} />
              <BookingField label={t.bookingUrl} value={a.booking_info.booking_url} href={a.booking_info.booking_url ?? undefined} notAvailableLabel={t.notPubliclyAvailable} />
            </div>
          )}
          {profile.bookingNote && <p className="text-xs text-muted-foreground mb-3 italic">{profile.bookingNote}</p>}
          {a.booking_info?.source_url && (
            <a href={a.booking_info.source_url} target="_blank" rel="noopener noreferrer" className="text-xs text-gold hover:underline mb-3 inline-block">{t.source}</a>
          )}
          <p className="text-sm text-muted-foreground leading-relaxed border-t border-border pt-3 mt-1">
            {t.bookingUpdateNote}{" "}
            <Link to="/contact" className="text-gold hover:underline">{t.contactLink}</Link>
          </p>
            </div>
          </Section>
        )}

        {sources.length > 0 && (
          <Section id="kilder" title={t.articles}>
            <ul className="grid gap-x-8 gap-y-2 text-sm md:grid-cols-2">
              {sources.map((s, i) => (
                <li key={i} className="min-w-0 break-words text-muted-foreground">
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline underline-offset-4">{s.label}</a>
                  ) : (
                    s.label
                  )}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {prev && next && (
          <nav aria-label={t.browse} className="grid grid-cols-2 gap-3 border-t border-border pt-6 sm:gap-6">
            <Link to={artistDetailPath(locale, prev.slug)} rel="prev" className={PAGER}>
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground"><ArrowLeft className="size-4" /> {t.prev}</span>
              <span className="mt-1 block font-display text-lg group-hover:text-gold">{prev.name}</span>
            </Link>
            <Link to={artistDetailPath(locale, next.slug)} rel="next" className={`${PAGER} text-right`}>
              <span className="flex items-center justify-end gap-1.5 text-sm text-muted-foreground">{t.next} <ArrowRight className="size-4" /></span>
              <span className="mt-1 block font-display text-lg group-hover:text-gold">{next.name}</span>
            </Link>
          </nav>
        )}
      </div>

      {playing?.youtubeId && (
        <VideoModal videoId={playing.youtubeId} title={playing.title} subtitle={a.name} locale={locale} onClose={() => setPlaying(null)} />
      )}
    </>
  );
}

/** Birth, death and alias, which the fact box leaves out. */
function lifeFacts(a: ArtistRecord, locale: ArtistLocale, t: ProfileLabels) {
  const event = (text: string | null) => {
    const e = parseLifeEvent(text, locale);
    return e ? [e.date, e.place].filter(Boolean).join(", ") + (e.who ? ` (${e.who})` : "") : "";
  };
  return [
    { label: t.born, value: event(a.born) },
    { label: t.died, value: event(a.died) },
    { label: t.active, value: a.born ? formatActiveYears(a.active_years, locale) : "" },
    { label: t.aka, value: a.alt_name && normName(a.alt_name) !== normName(a.birth_name ?? "") ? a.alt_name : "" },
  ].filter((f) => f.value);
}

function groupInstruments(instruments: InstrumentEntry[], locale: ArtistLocale, other: string): Array<[string, InstrumentEntry[]]> {
  const groups = new Map<string, InstrumentEntry[]>();
  for (const it of instruments) {
    const name = localizeInstrumentCategory(it.category ?? "", locale).join(" / ") || other;
    const label = name.charAt(0).toUpperCase() + name.slice(1);
    groups.set(label, [...(groups.get(label) ?? []), it]);
  }
  return [...groups];
}

// A disbanded band (or retired act) has nothing to book, so it gets no Booking box even though
// `died` is empty. Rule: active_years ends in a closed range whose end year is in the past
// ("1969–2014", "1979–1983, 1986–2022"), and no real booking contact has been recorded. A band
// that still has a verified agent/email/URL (e.g. The Yardbirds) keeps the box.
function isNotActive(a: ArtistRecord): boolean {
  if (a.died) return false;
  const m = /[–-]\s*((?:19|20)\d\d)\s*$/.exec(a.active_years ?? "");
  if (!m || Number(m[1]) >= new Date().getFullYear()) return false;
  const bi = (a.booking_info ?? {}) as Record<string, unknown>;
  return !["booking_agency", "agent_name", "booking_email", "booking_phone", "booking_url"].some((k) => bi[k]);
}

function Section({ title, id, children }: { title: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-32">
      <h2 className="mb-4 font-display text-2xl sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

function SubSection({ title, id, children }: { title: string; id?: string; children: React.ReactNode }) {
  return (
    <div id={id} className="mt-10 scroll-mt-32">
      <h3 className="mb-4 font-display text-xl text-gold">{title}</h3>
      {children}
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card/60 p-5">
      <h3 className="mb-4 font-body text-base font-semibold tracking-normal">{title}</h3>
      {children}
    </div>
  );
}

/** A label with chips after it; nothing at all when there are none. */
function TagRow({ label, children }: { label: string; children: React.ReactNode[] }) {
  if (children.length === 0) return null;
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="flex min-w-0 flex-wrap gap-1.5">{children}</dd>
    </div>
  );
}

function Tile({ children }: { children: React.ReactNode }) {
  return <div className="rounded-lg border border-border bg-card/40 p-4">{children}</div>;
}

function Prose({ blocks }: { blocks: ReturnType<typeof biographyBlocks> }) {
  return (
    <div className="space-y-5">
      {blocks.map((b, i) => (b.type === "heading" ? <h3 key={i} className="pt-3 font-display text-xl text-gold">{b.text}</h3> : <p key={i}>{b.text}</p>))}
    </div>
  );
}

function BookingField({ label, value, href, notAvailableLabel }: { label: string; value: string | null | undefined; href?: string; notAvailableLabel: string }) {
  if (value === undefined) return null; // not yet researched — show nothing
  return (
    <div>
      <div className="text-[10px] tracking-[0.25em] text-gold uppercase mb-1">{label}</div>
      {value === null ? (
        <div className="text-muted-foreground italic">{notAvailableLabel}</div>
      ) : href ? (
        <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="text-foreground/90 hover:text-gold underline underline-offset-4">{value}</a>
      ) : (
        <div className="text-foreground/90">{value}</div>
      )}
    </div>
  );
}

function VideoGrid({ videos, fallbackIds, featuredLabel, watchOnYoutubePrefix, watchVideoGeneric }: { videos: ArtistRecord["videos"]; fallbackIds: string[]; featuredLabel: string; watchOnYoutubePrefix: string; watchVideoGeneric: string }) {
  const featured = videos.find((v) => v.kind === "featured");
  const more = videos.filter((v) => v !== featured);
  const extra = fallbackIds.filter((id) => !videos.some((v) => v.youtube_id === id)).map((id) => ({ kind: "more" as const, title: "", youtube_id: id }));
  const list = [...more, ...extra];

  return (
    <>
      {featured && (
        <div className="grid md:grid-cols-[1.4fr_1fr] gap-8 items-start mb-6">
          <div className="aspect-video rounded-xl overflow-hidden border border-gold/30 bg-black">
            <YouTubeEmbed videoId={featured.youtube_id} title={featured.title} className="!rounded-none !border-0" />
          </div>
          <div>
            <div className="text-[10px] tracking-[0.3em] text-gold uppercase mb-2">{featuredLabel}</div>
            <h3 className="font-display text-xl mb-3">{featured.title}</h3>
            {featured.note && <p className="text-muted-foreground leading-relaxed mb-3">{featured.note}</p>}
            {featured.channel && <p className="text-sm text-muted-foreground">{featured.channel}</p>}
          </div>
        </div>
      )}
      {list.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {list.map((v, i) => (
            <a key={`${v.youtube_id}-${i}`} href={`https://www.youtube.com/watch?v=${v.youtube_id}`} target="_blank" rel="noopener noreferrer" aria-label={v.title ? `${watchOnYoutubePrefix} ${v.title}` : watchVideoGeneric} className="group block border border-border rounded-lg overflow-hidden bg-card/40 hover:border-gold/60 transition">
              <div className="relative aspect-video bg-black">
                <img src={`https://i.ytimg.com/vi/${v.youtube_id}/hqdefault.jpg`} alt={v.title || ""} loading="lazy" className="size-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition duration-500" />
              </div>
              {v.title && (
                <div className="p-3">
                  <h4 className="text-sm font-medium line-clamp-2">{v.title}</h4>
                </div>
              )}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

function RelatedCard({ a, locale }: { a: ArtistRecord; locale: ArtistLocale }) {
  const img = resolveArtistImage(a.img, "card");
  // Was rendering the raw a.short column (the default-locale bio) on every
  // language -- an /en/artists/x page would show Norwegian text in the
  // Related Artists cards. pickLang() resolves short_<locale> instead.
  const short = pickLang(a, locale as Lang, "short");
  return (
    <Link to={artistDetailPath(locale, a.slug)} className="block border border-border rounded-lg overflow-hidden bg-card/40 hover:border-gold/60 transition">
      {img ? (
        <div className="relative aspect-[4/3] overflow-hidden bg-card/60">
          <SafeImage src={img} alt="" thumb className="absolute inset-0 size-full object-cover blur-xl scale-110 opacity-40" loading="lazy" />
          <SafeImage src={img} alt={a.name} thumb loading="lazy" className="relative size-full object-contain" />
        </div>
      ) : (
        <ArtistInitialsPlaceholder name={a.name} className="aspect-[4/3]" />
      )}
      <div className="p-3 sm:p-4">
        <div className="font-display text-base sm:text-lg text-gold mb-1">{a.name}</div>
        <div className="text-xs text-muted-foreground mb-2">{[a.country && localizePlace(a.country, locale), localizeGenres(a.styles ?? [], locale)[0]].filter(Boolean).join(" · ")}</div>
        {short && <p className="text-sm text-muted-foreground line-clamp-2">{short}</p>}
      </div>
    </Link>
  );
}
