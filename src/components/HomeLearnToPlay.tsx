import { Link } from "@tanstack/react-router";
import { ArrowRight, Guitar, Speaker, Timer, Wind, type LucideIcon } from "lucide-react";
import { LEARN_GUIDES, type LearnGuideId } from "@/data/learnGuides";
import { useI18n, tr } from "@/i18n";
import { GEAR_BRANDS_LABEL, GEAR_HISTORY_LABEL } from "@/lib/guidesLabel";
import { localizedPath } from "@/lib/locale";

const GUIDES: { id: LearnGuideId; icon: LucideIcon }[] = [
  { id: "best-blues-guitar-for-beginners", icon: Guitar },
  { id: "blues-amp-buying-guide", icon: Speaker },
  { id: "how-to-choose-a-blues-harmonica", icon: Wind },
  { id: "how-to-play-slow-blues", icon: Timer },
];

/** Front page: the way in to the courses, the guides and the gear pages. */
export function HomeLearnToPlay() {
  const { lang } = useI18n();
  const cards = [
    {
      to: "/learn/play/guitar",
      icon: Guitar,
      title: tr(lang, { no: "Gitarkurs", en: "Guitar course", sv: "Gitarrkurs", de: "Gitarrenkurs", pl: "Kurs gitary" }),
      text: tr(lang, {
        no: "Akkorder, 12-bar, shuffle, slide og bending, helt frem til din første bluesfrase.",
        en: "Chords, the 12-bar, shuffle, slide and bending, all the way to your first blues phrase.",
        sv: "Ackord, 12-bar, shuffle, slide och bending, hela vägen till din första bluesfras.",
        de: "Akkorde, 12-Bar, Shuffle, Slide und Bending, bis zu deiner ersten Bluesphrase.",
        pl: "Akordy, 12-bar, shuffle, slide i bending, aż do twojej pierwszej bluesowej frazy.",
      }),
    },
    {
      to: "/learn/play/harmonica",
      icon: Wind,
      title: tr(lang, { no: "Munnspillkurs", en: "Harmonica course", sv: "Munspelskurs", de: "Mundharmonikakurs", pl: "Kurs harmonijki" }),
      text: tr(lang, {
        no: "Enkelttoner, cross harp, bending og klang, med hele instrumentet i lomma.",
        en: "Single notes, cross harp, bending and tone, with the whole instrument in your pocket.",
        sv: "Enkeltoner, cross harp, bending och klang, med hela instrumentet i fickan.",
        de: "Einzeltöne, Cross Harp, Bending und Klang, mit dem ganzen Instrument in der Tasche.",
        pl: "Pojedyncze dźwięki, cross harp, bending i barwa, z całym instrumentem w kieszeni.",
      }),
    },
    ...GUIDES.map(({ id, icon }) => ({
      to: LEARN_GUIDES[id].path,
      icon,
      title: LEARN_GUIDES[id].text[lang].title,
      text: LEARN_GUIDES[id].text[lang].description,
    })),
  ];
  const more = [
    { to: "/learn/instruments", label: tr(lang, { no: "Alle kjøpeguidene", en: "All buying guides", sv: "Alla köpguider", de: "Alle Kaufratgeber", pl: "Wszystkie poradniki zakupu" }) },
    { to: "/instruments", label: GEAR_HISTORY_LABEL[lang] },
    { to: "/learn/gear", label: GEAR_BRANDS_LABEL[lang] },
  ];
  const href = (to: string) => (localizedPath(to, lang) ?? to) as any;

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <div className="text-xs tracking-[0.3em] text-gold uppercase mb-3">
          {tr(lang, { no: "Din tur", en: "Your turn", sv: "Din tur", de: "Du bist dran", pl: "Twoja kolej" })}
        </div>
        <h2 className="font-display text-5xl">
          {tr(lang, { no: "Lær å spille blues", en: "Learn to play the blues", sv: "Lär dig spela blues", de: "Lerne Blues spielen", pl: "Naucz się grać bluesa" })}
        </h2>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
          {tr(lang, {
            no: "To kurs fra første tone, og ærlige råd om hva du trenger å kjøpe. Og hva du kan la ligge.",
            en: "Two courses from the very first note, and honest advice on what you need to buy. And what you can leave in the shop.",
            sv: "Två kurser från första tonen, och ärliga råd om vad du behöver köpa. Och vad du kan låta ligga.",
            de: "Zwei Kurse ab dem ersten Ton und ehrlicher Rat, was du kaufen musst. Und was du liegen lassen kannst.",
            pl: "Dwa kursy od pierwszego dźwięku i uczciwe rady, co warto kupić. I co można zostawić w sklepie.",
          })}{" "}
          <Link
            to={lang === "en" ? "/guides/$slug" : "/$locale/guides/$slug"}
            params={{ locale: lang, slug: "12-bar-blues" }}
            className="text-gold hover:underline"
          >
            {tr(lang, {
              no: "Slik fungerer 12-bar blues.",
              en: "Here's how the 12-bar blues works.",
              sv: "Så fungerar 12-bar blues.",
              de: "So funktioniert der 12-bar Blues.",
              pl: "Tak działa 12-bar blues.",
            })}
          </Link>
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {cards.map((c) => (
          <Link key={c.to} to={href(c.to)} className="group flex gap-4 bg-card/60 border border-border rounded-lg p-6 hover:border-gold/60 transition">
            <div className="size-11 shrink-0 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center group-hover:bg-gold/20 transition">
              <c.icon className="size-5 text-gold" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-xl mb-1.5">{c.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.text}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm">
        {more.map((m) => (
          <Link key={m.to} to={href(m.to)} className="inline-flex items-center gap-1 text-gold hover:gap-2 transition-all">
            {m.label} <ArrowRight className="size-4" />
          </Link>
        ))}
      </div>
    </section>
  );
}
