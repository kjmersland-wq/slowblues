import { Link } from "@tanstack/react-router";
import { BookLink } from "@/components/books/BookLink";
import { PageShell, PageHero } from "@/components/PageShell";
import { ProductCard } from "@/components/gear/ProductCard";
import { SHOP_TEXT } from "@/components/gear/shopText";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { FaqSection } from "@/components/learn/FaqSection";
import { GuideFigure } from "@/components/learn/GuideFigure";
import { GuidePhoto, PhotoCredit } from "@/components/learn/GuidePhoto";
import { GuideText, plainText } from "@/components/learn/GuideText";
import { HarmonicaHoleExplorer } from "@/components/learn/HarmonicaHoleExplorer";
import { BASS_STRINGS, TuningTones } from "@/components/learn/TuningTones";
import { TwelveBarCounter, buildChart } from "@/components/learn/TwelveBarCounter";
import { GEAR, type GearId } from "@/data/gearLinks";
import { LEARN_GUIDE_IDS, LEARN_GUIDES, learnGuidePath, learnGuideText, type LearnGuideId, type LearnGuideMeta } from "@/data/learnGuides";
import { loadLearnGuide, type LoadedLearnGuide } from "@/data/learnGuides/load";
import { LEARN_GUIDE_SOURCES } from "@/data/learnGuides/sources";
import type { Block, LearnGuideBody, Section } from "@/data/learnGuides/types";
import { useReadersVersion } from "@/i18n/useReadersVersion";
import { COURSE_LABEL, INSTRUMENT_GUIDES_LABEL, PLAY_LABEL } from "@/lib/guidesLabel";
import { localizedPath, type ArtistLocale } from "@/lib/locale";

const UI = {
  en: {
    onThisPage: "On this page",
    tiers: ["To begin with", "A step up", "For the long run"],
    readOn: "Read on",
    sources: "Sources",
    tuner: "Tap a string to hear its note",
    bassTuner: "Tap a string to hear its note, one octave up so that a phone can play it",
    backing: "Slow 12-bar in E, about 60 BPM",
    counter: { bar: "Bar", beat: "Get ready", standalone: "12-bar in E", start: "Start", stop: "Stop", mute: "Mute the click", bpm: "Tempo" },
    harp: { blow: "Blow", draw: "Draw", tap: "Hole" },
  },
  no: {
    onThisPage: "På denne siden",
    tiers: ["Til å begynne med", "Et steg opp", "For de lange årene"],
    readOn: "Les videre",
    sources: "Kilder",
    tuner: "Trykk på en streng for å høre tonen",
    bassTuner: "Trykk på en streng for å høre tonen, en oktav opp så telefonen klarer å spille den",
    backing: "Langsom 12-bar i E, ca. 60 BPM",
    counter: { bar: "Takt", beat: "Gjør deg klar", standalone: "12-bar i E", start: "Start", stop: "Stopp", mute: "Slå av klikkelyden", bpm: "Tempo" },
    harp: { blow: "Blås", draw: "Sug", tap: "Hull" },
  },
  sv: {
    onThisPage: "På den här sidan",
    tiers: ["Till att börja med", "Ett steg upp", "För de långa åren"],
    readOn: "Läs vidare",
    sources: "Källor",
    tuner: "Tryck på en sträng för att höra tonen",
    bassTuner: "Tryck på en sträng för att höra tonen, en oktav upp så att telefonen klarar den",
    backing: "Långsam 12-bar i E, ca 60 BPM",
    counter: { bar: "Takt", beat: "Gör dig redo", standalone: "12-bar i E", start: "Start", stop: "Stopp", mute: "Stäng av klicket", bpm: "Tempo" },
    harp: { blow: "Blås", draw: "Sug", tap: "Hål" },
  },
  de: {
    onThisPage: "Auf dieser Seite",
    tiers: ["Für den Anfang", "Eine Stufe höher", "Für viele Jahre"],
    readOn: "Weiterlesen",
    sources: "Quellen",
    tuner: "Tipp auf eine Saite, um den Ton zu hören",
    bassTuner: "Tipp auf eine Saite und hör den Ton, eine Oktave höher, damit das Handy ihn schafft",
    backing: "Langsamer 12-Bar in E, ca. 60 BPM",
    counter: { bar: "Takt", beat: "Mach dich bereit", standalone: "12-Bar in E", start: "Start", stop: "Stopp", mute: "Klick ausschalten", bpm: "Tempo" },
    harp: { blow: "Blasen", draw: "Ziehen", tap: "Loch" },
  },
  pl: {
    onThisPage: "Na tej stronie",
    tiers: ["Na początek", "Krok wyżej", "Na długie lata"],
    readOn: "Czytaj dalej",
    sources: "Źródła",
    tuner: "Dotknij struny, żeby usłyszeć dźwięk",
    bassTuner: "Dotknij struny, żeby usłyszeć dźwięk, oktawę wyżej, by telefon dał radę",
    backing: "Wolny 12-bar w E, ok. 60 BPM",
    counter: { bar: "Takt", beat: "Przygotuj się", standalone: "12-bar w E", start: "Start", stop: "Stop", mute: "Wycisz klik", bpm: "Tempo" },
    harp: { blow: "Wydech", draw: "Wdech", tap: "Kanał" },
  },
} satisfies Record<ArtistLocale, unknown>;

const LABEL = "text-[10px] tracking-[0.25em] text-gold uppercase";
const CHART_IN_E = buildChart("E", "A", "B7");

const anchor = (s: Section) =>
  s.id ??
  s.heading
    .toLowerCase()
    .replace(/ø/g, "o")
    .replace(/æ/g, "ae")
    .replace(/ß/g, "ss")
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function LearnGuidePage({ guide: loaded }: { guide: LoadedLearnGuide }) {
  const { id, locale, body } = useReadersVersion(loaded, loadLearnGuide);
  const ui = UI[locale];
  const guide: LearnGuideMeta = LEARN_GUIDES[id];
  const sources = LEARN_GUIDE_SOURCES[id];
  const gear = gearIn(body);

  return (
    <PageShell shopLinks={gear.length > 0}>
      <div lang={locale}>
        <PageHero
          eyebrow={(guide.group === "play" ? PLAY_LABEL : INSTRUMENT_GUIDES_LABEL)[locale]}
          title={learnGuideText(id, locale).title}
          lead={body.lead}
          img={guide.image}
        />
        <article className="max-w-4xl mx-auto px-6 py-12 space-y-12">
          <nav aria-label={ui.onThisPage}>
            <ul className="flex flex-wrap gap-2 text-sm">
              {body.sections.map((s) => (
                <li key={s.heading}>
                  <a href={`#${anchor(s)}`} className="inline-block px-3 py-1.5 rounded-full border border-border hover:border-gold hover:text-gold transition">{s.heading}</a>
                </li>
              ))}
            </ul>
          </nav>

          {body.sections.map((s) => (
            <section key={s.heading} id={anchor(s)} className="scroll-mt-24">
              <h2 className="font-display text-3xl mb-3">{s.heading}</h2>
              <div className="space-y-4 text-foreground/85 leading-relaxed">
                {s.blocks.map((b, i) => <GuideBlock key={i} block={b} from={slugOf(id)} locale={locale} />)}
              </div>
            </section>
          ))}

          {gear.length > 0 && <p className="text-sm text-muted-foreground">{SHOP_TEXT[locale].choice} {SHOP_TEXT[locale].tiers}</p>}

          <FaqSection faq={body.faq} from={slugOf(id)} locale={locale} />

          <nav aria-labelledby="more-guides">
            <h2 id="more-guides" className="font-display text-2xl mb-3">{ui.readOn}</h2>
            <ul className="space-y-1.5 text-sm">
              <li><BookLink locale={locale} /></li>
              <li><Link to={localizedPath("/learn/play/guitar", locale) as any} className="text-gold hover:underline">{COURSE_LABEL[locale].guitar}</Link></li>
              <li><Link to={localizedPath("/learn/play/harmonica", locale) as any} className="text-gold hover:underline">{COURSE_LABEL[locale].harmonica}</Link></li>
              {LEARN_GUIDE_IDS.filter((g) => g !== id).map((g) => (
                <li key={g}><Link to={learnGuidePath(g, locale) as any} className="text-gold hover:underline">{learnGuideText(g, locale).title}</Link></li>
              ))}
            </ul>
          </nav>

          <footer className="border-t border-border pt-6 text-xs text-muted-foreground">
            {ui.sources}:{" "}
            {sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && " · "}
                <a href={s.url.startsWith("/") ? (localizedPath(s.url, locale) ?? s.url) : s.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold underline underline-offset-2">{typeof s.name === "string" ? s.name : s.name[locale]}</a>
              </span>
            ))}
            {guide.photo && <p className="mt-2"><PhotoCredit id={guide.photo} locale={locale} /></p>}
          </footer>
        </article>
      </div>
      {howToData(body, locale).map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      ))}
    </PageShell>
  );
}

function GuideBlock({ block, from, locale }: { block: Block; from: string; locale: ArtistLocale }) {
  if (typeof block === "string") return <p><GuideText text={block} from={from} /></p>;
  if ("list" in block) {
    return (
      <ul className="list-disc pl-5 space-y-2 marker:text-gold">
        {block.list.map((t) => <li key={t}><GuideText text={t} from={from} /></li>)}
      </ul>
    );
  }
  if ("steps" in block) {
    return (
      <ol className="space-y-3">
        {block.steps.map((s, i) => (
          <li key={s.title} className="flex gap-4 rounded-lg border border-border bg-card/60 p-4">
            {!block.unnumbered && <span className="font-display text-2xl text-gold leading-none w-7 shrink-0">{i + 1}</span>}
            <div>
              <h3 className="font-display text-xl leading-tight mb-1">{s.title}</h3>
              <p className="text-sm"><GuideText text={s.text} from={from} /></p>
            </div>
          </li>
        ))}
      </ol>
    );
  }
  if ("table" in block) {
    return (
      <div className="overflow-x-auto rounded-xl border border-border bg-card/60">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-border">
              {block.table.columns.map((c) => <th key={c} scope="col" className={`p-4 font-normal ${LABEL}`}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row) => (
              <tr key={row[0]} className="border-b border-border/60 last:border-0 align-top">
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="p-4 font-normal text-foreground"><GuideText text={cell} from={from} /></th>
                  ) : (
                    <td key={i} className="p-4"><GuideText text={cell} from={from} /></td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if ("gear" in block) return <GearCards items={block.gear} from={from} locale={locale} />;
  if ("photo" in block) return <GuidePhoto id={block.photo} caption={block.caption} locale={locale} />;
  if ("figure" in block) return <GuideFigure id={block.figure} locale={locale} />;
  return <Tool tool={block.tool} locale={locale} />;
}

function GearCards({ items, from, locale }: { items: { id: GearId; text: string }[]; from: string; locale: ArtistLocale }) {
  const { tiers } = UI[locale];
  return (
    <ul className="grid md:grid-cols-3 gap-4">
      {items.map(({ id, text }, i) => (
        <li key={id}>
          <ProductCard id={id} text={text} label={items.length === tiers.length ? tiers[i] : undefined} from={from} locale={locale} />
        </li>
      ))}
    </ul>
  );
}

function Tool({ tool, locale }: { tool: "tuner" | "bass-tuner" | "counter" | "harp" | "backing"; locale: ArtistLocale }) {
  const ui = UI[locale];
  switch (tool) {
    case "tuner":
      return <TuningTones label={ui.tuner} />;
    case "bass-tuner":
      return <TuningTones label={ui.bassTuner} strings={BASS_STRINGS} />;
    case "counter":
      return <TwelveBarCounter chart={CHART_IN_E} labels={ui.counter} />;
    case "harp":
      return <HarmonicaHoleExplorer harpKey="A" highlight={[2]} labels={ui.harp} />;
    case "backing":
      return (
        <figure>
          <YouTubeEmbed videoId="JBFMvizGDiI" title={ui.backing} locale={locale} />
          <figcaption className="mt-2 text-xs text-muted-foreground">Cliff Smith Backing Tracks</figcaption>
        </figure>
      );
  }
}

const slugOf = (id: LearnGuideId) => LEARN_GUIDES[id].path.split("/").pop()!;

/** All gear a guide links to, in cards and in running text. */
function gearIn(body: LearnGuideBody): GearId[] {
  const all = JSON.stringify(body);
  return (Object.keys(GEAR) as GearId[]).filter((id) => all.includes(`"id":"${id}"`) || all.includes(`(gear:${id})`));
}

function howToData(body: LearnGuideBody, locale: ArtistLocale) {
  return body.sections.flatMap((s) =>
    s.blocks.flatMap((b) =>
      typeof b === "object" && "steps" in b
        ? [{
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: s.heading,
            inLanguage: locale,
            step: b.steps.map((step, i) => ({ "@type": "HowToStep", position: i + 1, name: step.title, text: plainText(step.text) })),
          }]
        : [],
    ),
  );
}
