import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { GearLink } from "@/components/learn/GearLink";
import { GuideFigure } from "@/components/learn/GuideFigure";
import { GuideText, plainText } from "@/components/learn/GuideText";
import { HarmonicaHoleExplorer } from "@/components/learn/HarmonicaHoleExplorer";
import { TuningTones } from "@/components/learn/TuningTones";
import { TwelveBarCounter, buildChart } from "@/components/learn/TwelveBarCounter";
import { findGear, GEAR, PRICES_CHECKED, shopInfo, type GearId } from "@/data/gearLinks";
import { LEARN_GUIDE_IDS, LEARN_GUIDES, learnGuidePath, learnGuideText, type LearnGuideId } from "@/data/learnGuides";
import { loadLearnGuide, type LoadedLearnGuide } from "@/data/learnGuides/load";
import { LEARN_GUIDE_SOURCES } from "@/data/learnGuides/sources";
import type { Block, LearnGuideBody, Section } from "@/data/learnGuides/types";
import { useI18n } from "@/i18n";
import { INSTRUMENT_GUIDES_LABEL, PLAY_LABEL } from "@/lib/guidesLabel";
import { OG_LOCALE, type ArtistLocale } from "@/lib/locale";

const UI = {
  en: {
    onThisPage: "On this page",
    tiers: ["To begin with", "A step up", "For the long run"],
    about: "about",
    seeAt: "See it at",
    affiliate: "This is an affiliate link – it helps keep the archive independent.",
    affiliateNote: "The shop links on this page are affiliate links. If you buy something, we get a small share from the shop, you pay the same price, and it helps keep the archive independent. We choose the instruments ourselves.",
    plainNote: "The shop links are ordinary links that we earn nothing from. Buy where you like, new or used.",
    prices: "Prices are rounded, in euro including VAT, and were checked in",
    faq: "Questions people ask",
    readOn: "Read on",
    courses: { guitar: "Free guitar course", harmonica: "Free harmonica course" },
    sources: "Sources",
    tuner: "Tap a string to hear its note",
    backing: "Slow 12-bar in E, about 60 BPM",
    counter: { bar: "Bar", beat: "Get ready", standalone: "12-bar in E", start: "Start", stop: "Stop", mute: "Mute the click", bpm: "Tempo" },
    harp: { blow: "Blow", draw: "Draw", tap: "Hole" },
  },
  no: {
    onThisPage: "På denne siden",
    tiers: ["Til å begynne med", "Et steg opp", "For de lange årene"],
    about: "ca.",
    seeAt: "Se den hos",
    affiliate: "Annonselenke. Den hjelper oss å holde arkivet uavhengig.",
    affiliateNote: "Butikklenkene på denne siden er annonselenker. Kjøper du noe, får vi en liten andel av butikken, du betaler det samme, og det hjelper oss å holde arkivet uavhengig. Instrumentene velger vi selv.",
    plainNote: "Butikklenkene er vanlige lenker som vi ikke tjener noe på. Kjøp der du vil, nytt eller brukt.",
    prices: "Prisene er avrundet, i euro med moms, og ble sjekket i",
    faq: "Spørsmål folk stiller",
    readOn: "Les videre",
    courses: { guitar: "Gratis gitarkurs", harmonica: "Gratis munnspillkurs" },
    sources: "Kilder",
    tuner: "Trykk på en streng for å høre tonen",
    backing: "Langsom 12-bar i E, ca. 60 BPM",
    counter: { bar: "Takt", beat: "Gjør deg klar", standalone: "12-bar i E", start: "Start", stop: "Stopp", mute: "Slå av klikkelyden", bpm: "Tempo" },
    harp: { blow: "Blås", draw: "Sug", tap: "Hull" },
  },
  sv: {
    onThisPage: "På den här sidan",
    tiers: ["Till att börja med", "Ett steg upp", "För de långa åren"],
    about: "ca",
    seeAt: "Se den hos",
    affiliate: "Annonslänk. Den hjälper oss att hålla arkivet oberoende.",
    affiliateNote: "Butikslänkarna på den här sidan är annonslänkar. Köper du något får vi en liten del från butiken, du betalar samma pris, och det hjälper oss att hålla arkivet oberoende. Instrumenten väljer vi själva.",
    plainNote: "Butikslänkarna är vanliga länkar som vi inte tjänar något på. Köp var du vill, nytt eller begagnat.",
    prices: "Priserna är avrundade, i euro med moms, och kontrollerades i",
    faq: "Frågor folk ställer",
    readOn: "Läs vidare",
    courses: { guitar: "Gratis gitarrkurs", harmonica: "Gratis munspelskurs" },
    sources: "Källor",
    tuner: "Tryck på en sträng för att höra tonen",
    backing: "Långsam 12-bar i E, ca 60 BPM",
    counter: { bar: "Takt", beat: "Gör dig redo", standalone: "12-bar i E", start: "Start", stop: "Stopp", mute: "Stäng av klicket", bpm: "Tempo" },
    harp: { blow: "Blås", draw: "Sug", tap: "Hål" },
  },
  de: {
    onThisPage: "Auf dieser Seite",
    tiers: ["Für den Anfang", "Eine Stufe höher", "Für viele Jahre"],
    about: "ca.",
    seeAt: "Ansehen bei",
    affiliate: "Werbelink. Er hilft uns, das Archiv unabhängig zu halten.",
    affiliateNote: "Die Shop-Links auf dieser Seite sind Werbelinks. Kaufst du etwas, bekommen wir einen kleinen Anteil vom Shop, du zahlst denselben Preis, und es hilft uns, das Archiv unabhängig zu halten. Die Instrumente suchen wir selbst aus.",
    plainNote: "Die Shop-Links sind normale Links, an denen wir nichts verdienen. Kauf, wo du willst, neu oder gebraucht.",
    prices: "Die Preise sind gerundet, in Euro inklusive Mehrwertsteuer. Stand:",
    faq: "Was oft gefragt wird",
    readOn: "Weiterlesen",
    courses: { guitar: "Kostenloser Gitarrenkurs", harmonica: "Kostenloser Harpkurs" },
    sources: "Quellen",
    tuner: "Tipp auf eine Saite, um den Ton zu hören",
    backing: "Langsamer 12-Bar in E, ca. 60 BPM",
    counter: { bar: "Takt", beat: "Mach dich bereit", standalone: "12-Bar in E", start: "Start", stop: "Stopp", mute: "Klick ausschalten", bpm: "Tempo" },
    harp: { blow: "Blasen", draw: "Ziehen", tap: "Loch" },
  },
  pl: {
    onThisPage: "Na tej stronie",
    tiers: ["Na początek", "Krok wyżej", "Na długie lata"],
    about: "ok.",
    seeAt: "Zobacz w",
    affiliate: "Link reklamowy. Pomaga nam zachować niezależność archiwum.",
    affiliateNote: "Linki do sklepu na tej stronie to linki reklamowe. Jeśli coś kupisz, dostaniemy od sklepu niewielki udział, ty płacisz tyle samo, a archiwum pozostaje niezależne. Instrumenty wybieramy sami.",
    plainNote: "Linki do sklepu to zwykłe linki, na których nic nie zarabiamy. Kupuj, gdzie chcesz, nowe albo używane.",
    prices: "Ceny są zaokrąglone, w euro z VAT. Stan na:",
    faq: "O co ludzie pytają",
    readOn: "Czytaj dalej",
    courses: { guitar: "Darmowy kurs gitary", harmonica: "Darmowy kurs harmonijki" },
    sources: "Źródła",
    tuner: "Dotknij struny, żeby usłyszeć dźwięk",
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

/**
 * The guide in the reader's language. The route loads the language of the URL;
 * the unprefixed English URL is also shown to readers who have picked another
 * language, and theirs is fetched here.
 */
function useReadersGuide(loaded: LoadedLearnGuide): LoadedLearnGuide {
  const { lang } = useI18n();
  const [other, setOther] = useState<LoadedLearnGuide>();
  useEffect(() => {
    if (lang === loaded.locale) return;
    let current = true;
    void loadLearnGuide(loaded.id, lang).then((g) => current && setOther(g));
    return () => {
      current = false;
    };
  }, [lang, loaded.id, loaded.locale]);
  return lang !== loaded.locale && other?.id === loaded.id && other.locale === lang ? other : loaded;
}

export function LearnGuidePage({ guide: loaded }: { guide: LoadedLearnGuide }) {
  const { id, locale, body } = useReadersGuide(loaded);
  const ui = UI[locale];
  const guide = LEARN_GUIDES[id];
  const sources = LEARN_GUIDE_SOURCES[id];
  const gear = gearIn(body);

  return (
    <PageShell>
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

          {gear.length > 0 && (
            <p className="text-sm text-muted-foreground">
              {gear.some((g) => shopInfo(g).affiliate) ? ui.affiliateNote : ui.plainNote}{" "}
              {gear.some((g) => findGear(g)?.eur) && `${ui.prices} ${monthName(PRICES_CHECKED, locale)}.`}
            </p>
          )}

          <section>
            <h2 className="font-display text-3xl mb-4">{ui.faq}</h2>
            <dl className="space-y-5">
              {body.faq.map((f) => (
                <div key={f.q}>
                  <dt className="font-display text-xl mb-1">{f.q}</dt>
                  <dd className="text-foreground/85 leading-relaxed"><GuideText text={f.a} from={slugOf(id)} /></dd>
                </div>
              ))}
            </dl>
          </section>

          <nav aria-labelledby="more-guides">
            <h2 id="more-guides" className="font-display text-2xl mb-3">{ui.readOn}</h2>
            <ul className="space-y-1.5 text-sm">
              <li><Link to="/learn/play/guitar" className="text-gold hover:underline">{ui.courses.guitar}</Link></li>
              <li><Link to="/learn/play/harmonica" className="text-gold hover:underline">{ui.courses.harmonica}</Link></li>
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
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold underline underline-offset-2">{s.name}</a>
              </span>
            ))}
          </footer>
        </article>
      </div>
      {structuredData(body, locale).map((data, i) => (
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
  if ("figure" in block) return <GuideFigure id={block.figure} locale={locale} />;
  return <Tool tool={block.tool} locale={locale} />;
}

function GearCards({ items, from, locale }: { items: { id: GearId; text: string }[]; from: string; locale: ArtistLocale }) {
  const ui = UI[locale];
  return (
    <ul className="grid md:grid-cols-3 gap-4">
      {items.map(({ id, text }, i) => {
        const product = findGear(id)!;
        const shop = shopInfo(id);
        return (
          <li key={id} className="flex flex-col rounded-xl border border-border bg-card/60 p-5">
            {items.length === ui.tiers.length && <div className={`${LABEL} mb-2`}>{ui.tiers[i]}</div>}
            <h3 className="font-display text-xl leading-tight">{product.name}</h3>
            {product.eur && <div className="mt-1 text-xs text-muted-foreground">{ui.about} {product.eur} €</div>}
            <p className="mt-2 mb-4 text-sm">{text}</p>
            <div className="mt-auto">
              <GearLink id={id} from={from} className="inline-flex items-center gap-1 text-sm text-gold hover:underline">
                {ui.seeAt} {shop.name} <ExternalLink className="size-3.5" aria-hidden="true" />
              </GearLink>
              {shop.affiliate && <p className="mt-1 text-xs text-muted-foreground">{ui.affiliate}</p>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Tool({ tool, locale }: { tool: "tuner" | "counter" | "harp" | "backing"; locale: ArtistLocale }) {
  const ui = UI[locale];
  switch (tool) {
    case "tuner":
      return <TuningTones label={ui.tuner} />;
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

function monthName(yearMonth: string, locale: ArtistLocale): string {
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : OG_LOCALE[locale].replace("_", "-"), { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${yearMonth}-01T00:00:00Z`));
}

function structuredData(body: LearnGuideBody, locale: ArtistLocale) {
  const howTos = body.sections.flatMap((s) =>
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
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: body.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
  };
  return [faq, ...howTos];
}
