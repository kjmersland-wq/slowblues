import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useI18n, tr } from "@/i18n";
import { localizedPath } from "@/lib/locale";

// The link texts are written out here: importing data/guides.ts would send every guide,
// in all five languages, to everyone who opens the front page.
const GUIDE_LINKS = [
  {
    path: "/guides/what-is-the-blues",
    label: { no: "Hva er blues?", en: "What is the blues?", sv: "Vad är blues?", de: "Was ist Blues?", pl: "Czym jest blues?" },
  },
  {
    path: "/guides/blues-for-beginners",
    label: { no: "Åtte opptak å starte med", en: "Eight recordings to start with", sv: "Åtta inspelningar att börja med", de: "Acht Aufnahmen zum Anfangen", pl: "Osiem nagrań na start" },
  },
  {
    path: "/guides/12-bar-blues",
    label: { no: "12-bar blues forklart", en: "The 12-bar blues explained", sv: "12-bar blues förklarad", de: "12-Bar Blues erklärt", pl: "12-bar blues bez tajemnic" },
  },
  {
    path: "/guides/bb-king-vs-albert-king-vs-freddie-king",
    label: { no: "De tre kongene: B.B., Albert og Freddie King", en: "The three Kings: B.B., Albert and Freddie", sv: "De tre kungarna: B.B., Albert och Freddie King", de: "Die drei Kings: B.B., Albert und Freddie", pl: "Trzej królowie: B.B., Albert i Freddie King" },
  },
];

/** Front page: the first four guides for a reader who is new to the blues. */
export function HomeNewToBlues() {
  const { lang } = useI18n();
  return (
    <section className="pb-12 px-6 max-w-7xl mx-auto">
      <h2 className="font-display text-3xl text-center mb-8">
        {tr(lang, { no: "Ny i bluesen?", en: "New to the blues?", sv: "Ny i bluesen?", de: "Neu im Blues?", pl: "Zaczynasz z bluesem?" })}
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {GUIDE_LINKS.map((g) => (
          <Link
            key={g.path}
            to={localizedPath(g.path, lang) as any}
            className="group flex items-center justify-between gap-3 bg-card/60 border border-border rounded-lg p-5 hover:border-gold/60 transition"
          >
            <span className="font-display text-lg leading-snug">{g.label[lang]}</span>
            <ArrowRight className="size-4 shrink-0 text-gold group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}
