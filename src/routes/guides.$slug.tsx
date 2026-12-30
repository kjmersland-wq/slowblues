import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, PageHero } from "@/components/PageShell";
import { STYLES } from "@/data/blues";
import { GUIDES, type Guide, type GuideExample } from "@/data/guides";
import { styleIn } from "@/data/styleText";
import { tr, useI18n, type Lang } from "@/i18n";
import { findGuide, guideHead, guidePath } from "@/lib/guideSeo";
import { GUIDES_LABEL } from "@/lib/guidesLabel";
import { artistDetailPath, localizedPath } from "@/lib/locale";

export const Route = createFileRoute("/guides/$slug")({
  beforeLoad: ({ params }) => {
    if (!findGuide(params.slug)) throw notFound();
  },
  component: () => <GuidePage guide={findGuide(Route.useParams().slug)!} />,
  head: ({ params }) => guideHead(params.slug, "en"),
});

const LABEL = "text-[10px] tracking-[0.25em] text-gold uppercase";

export function GuidePage({ guide }: { guide: Guide }) {
  const { lang } = useI18n();
  const text = guide.text[lang];
  const table = tableFor(guide, lang);
  const artists = [
    ...new Map([...guide.examples.map((e) => ({ name: e.artist, slug: e.slug })), ...(guide.artists ?? [])].map((a) => [a.slug, a])).values(),
  ];

  return (
    <PageShell>
      <PageHero eyebrow={GUIDES_LABEL[lang]} title={text.title} lead={text.lead} img={guide.image} />
      <article className="max-w-4xl mx-auto px-6 py-12 space-y-12">
        {table && (
          <div className="overflow-x-auto rounded-xl border border-border bg-card/60">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-border">
                  <td className="p-4" />
                  {table.columns.map((c) => (
                    <th key={c} scope="col" className="p-4 font-display text-xl font-normal">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((r) => (
                  <tr key={r.label} className="border-b border-border/60 last:border-0 align-top">
                    <th scope="row" className={`p-4 font-normal ${LABEL}`}>{r.label}</th>
                    {r.cells.map((c, i) => <td key={i} className="p-4 text-foreground/85">{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {guide.bars && <TwelveBars lang={lang} />}

        {text.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-display text-3xl mb-3">{s.heading}</h2>
            <p className="text-foreground/85 leading-relaxed">{s.body}</p>
          </section>
        ))}

        <section>
          <h2 className="font-display text-3xl mb-4">{tr(lang, { no: "Hør det selv", en: "Hear it for yourself", sv: "Hör det själv", de: "Hör selbst", pl: "Posłuchaj sam" })}</h2>
          <ol className="space-y-3">
            {guide.examples.map((e, i) => <Example key={e.id} example={e} number={i + 1} lang={lang} />)}
          </ol>
        </section>

        <section>
          <h2 className="font-display text-2xl mb-3">{tr(lang, { no: "Artistene", en: "The artists", sv: "Artisterna", de: "Die Künstler", pl: "Artyści" })}</h2>
          <ul className="flex flex-wrap gap-2 text-sm">
            {artists.map((a) => (
              <li key={a.slug}>
                <Link to={artistDetailPath(lang, a.slug) as any} className="inline-block px-3 py-1.5 rounded-full border border-border hover:border-gold hover:text-gold transition">{a.name}</Link>
              </li>
            ))}
          </ul>
        </section>

        <nav aria-labelledby="more-guides">
          <h2 id="more-guides" className="font-display text-2xl mb-3">{tr(lang, { no: "Les videre", en: "Read on", sv: "Läs vidare", de: "Weiterlesen", pl: "Czytaj dalej" })}</h2>
          <ul className="space-y-1.5 text-sm">
            {GUIDES.filter((g) => g !== guide).map((g) => (
              <li key={g.slug}><Link to={guidePath(g.slug, lang) as any} className="text-gold hover:underline">{g.text[lang].title}</Link></li>
            ))}
            <li><Link to={localizedPath("/styles", lang) as any} className="text-gold hover:underline">{tr(lang, { no: "Alle bluesstilene", en: "All the blues styles", sv: "Alla bluesstilar", de: "Alle Blues-Stile", pl: "Wszystkie style bluesa" })}</Link></li>
            <li><Link to={localizedPath("/learn/play", lang) as any} className="text-gold hover:underline">{tr(lang, { no: "Lær å spille selv", en: "Learn to play it yourself", sv: "Lär dig spela själv", de: "Selbst spielen lernen", pl: "Naucz się grać" })}</Link></li>
          </ul>
        </nav>

        <footer className="border-t border-border pt-6 text-xs text-muted-foreground">
          {tr(lang, { no: "Kilder", en: "Sources", sv: "Källor", de: "Quellen", pl: "Źródła" })}:{" "}
          {guide.sources.map((s, i) => (
            <span key={s.url}>
              {i > 0 && " · "}
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold underline underline-offset-2">{s.name}</a>
            </span>
          ))}
        </footer>
      </article>
    </PageShell>
  );
}

function tableFor(guide: Guide, lang: Lang): { columns: string[]; rows: { label: string; cells: string[] }[] } | null {
  if (guide.styles) {
    const styles = guide.styles.map((slug) => styleIn(STYLES.find((s) => s.slug === slug)!, lang));
    return {
      columns: styles.map((s) => s.name),
      rows: [
        { label: tr(lang, { no: "Tid", en: "Era", sv: "Tid", de: "Zeit", pl: "Czas" }), cells: styles.map((s) => s.era) },
        { label: tr(lang, { no: "Sted", en: "Place", sv: "Plats", de: "Ort", pl: "Miejsce" }), cells: styles.map((s) => s.origin) },
        { label: tr(lang, { no: "Instrumenter", en: "Instruments", sv: "Instrument", de: "Instrumente", pl: "Instrumenty" }), cells: styles.map((s) => s.instruments.join(", ")) },
        { label: tr(lang, { no: "Lyd", en: "Sound", sv: "Ljud", de: "Klang", pl: "Brzmienie" }), cells: styles.map((s) => s.feel) },
        { label: tr(lang, { no: "Artister", en: "Artists", sv: "Artister", de: "Künstler", pl: "Artyści" }), cells: styles.map((s) => s.artists.join(", ")) },
      ],
    };
  }
  if (!guide.table) return null;
  return {
    columns: guide.table.columns,
    rows: guide.table.rows.map((r) => ({ label: r.label[lang], cells: r.cells.map((c) => (typeof c === "string" ? c : c[lang])) })),
  };
}

const CHORD_IN_E = { I: "E", IV: "A", V: "B7" } as const;
const BARS = ["I", "I", "I", "I", "IV", "IV", "I", "I", "V", "IV", "I", "V"] as const;

function TwelveBars({ lang }: { lang: Lang }) {
  return (
    <figure>
      <ol className="grid grid-cols-4 gap-2">
        {BARS.map((degree, i) => (
          <li key={i} className={`rounded-lg border p-3 text-center ${degree === "I" ? "border-border bg-card/60" : "border-gold/40 bg-gold/10"}`}>
            <div className="text-[10px] text-muted-foreground">{i + 1}</div>
            <div className="font-display text-2xl">{degree}</div>
            <div className="text-xs text-gold">{CHORD_IN_E[degree]}</div>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-sm text-muted-foreground">
        {tr(lang, {
          no: "Tolv takter, lest linje for linje, med akkordene i E under. Avslutter du her, spiller du I i takt tolv.",
          en: "Twelve bars, read line by line, with the chords in E below. To end here, play the I in bar twelve.",
          sv: "Tolv takter, lästa rad för rad, med ackorden i E under. Slutar du här spelar du I i takt tolv.",
          de: "Zwölf Takte, Zeile für Zeile gelesen, darunter die Akkorde in E. Wer hier aufhört, spielt in Takt zwölf den I.",
          pl: "Dwanaście taktów, czytanych rząd po rzędzie, z akordami w E poniżej. Jeśli tu kończysz, w dwunastym takcie zagraj I.",
        })}
      </figcaption>
    </figure>
  );
}

function Example({ example, number, lang }: { example: GuideExample; number: number; lang: Lang }) {
  const [playing, setPlaying] = useState(false);
  const name = `${example.artist} — ${example.song}`;
  return (
    <li className="rounded-lg border border-border bg-card/60 p-4">
      <button type="button" onClick={() => setPlaying((p) => !p)} aria-expanded={playing} className="w-full text-left hover:text-gold transition">
        <span className="text-gold mr-2">{playing ? "■" : "▶"}</span>
        {number}. {name}
      </button>
      {example.why && <p className="mt-1 text-sm text-muted-foreground">{example.why[lang]}</p>}
      {playing && (
        <div className="mt-3 aspect-video rounded-md overflow-hidden bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${example.id}?autoplay=1&rel=0&playsinline=1`}
            title={name}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>
      )}
    </li>
  );
}
