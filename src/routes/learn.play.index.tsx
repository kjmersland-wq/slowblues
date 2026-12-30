import { createFileRoute, Link } from "@tanstack/react-router";
import { AudioWaveform, Drum, Guitar, Piano, Wind, type LucideIcon } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import { useI18n, tr, type Lang } from "@/i18n";
import { LEARN_GUIDE_IDS, LEARN_GUIDES, learnGuidePath, learnGuideText, type LearnGuideId } from "@/data/learnGuides";
import { artistDetailPath } from "@/lib/locale";
import { CourseFeedbackWidget } from "@/components/learn/CourseFeedbackWidget";

// Two real, sourced quotes — a third (harmonica-as-voice, from Little
// Walter or Big Walter Horton) was researched and dropped: no verified
// first-person quote on that theme turned up for either, and Charlie
// Musselwhite's well-documented one ("The harmonica is the most
// voice-like instrument... it's like singing the blues without words")
// has no SlowBlues profile to link to. Better two real ones than three
// with a guess in the mix.
const IGNITION_QUOTES: { quote: string; artistSlug: string; attribution: string; gloss: Record<Lang, string> }[] = [
  {
    quote: "Playing guitar is like telling the truth.",
    artistSlug: "bb-king",
    attribution: "B.B. King",
    gloss: {
      en: "Play what you feel, not what you think you're supposed to.",
      no: "Spill det du føler, ikke det du tror du skal.",
      sv: "Spela det du känner, inte det du tror att du ska.",
      de: "Spiel, was du fühlst, nicht das, was du meinst spielen zu müssen.",
      pl: "Graj to, co czujesz, nie to, co myślisz, że powinieneś.",
    },
  },
  {
    quote: "My blues look so simple, so easy to do, but it's not.",
    artistSlug: "muddy-waters",
    attribution: "Muddy Waters",
    gloss: {
      en: "Simple isn't the same as easy. Start there anyway.",
      no: "Enkelt er ikke det samme som lett. Start der likevel.",
      sv: "Enkelt är inte samma sak som lätt. Börja där ändå.",
      de: "Einfach ist nicht dasselbe wie leicht. Fang trotzdem dort an.",
      pl: "Proste to nie to samo co łatwe. Zacznij mimo to właśnie tam.",
    },
  },
];

const HOUSE_TIPS: Record<Lang, string>[] = [
  {
    en: "Count 12 bars before you chase chord shapes.",
    no: "Tell 12 takter før du jager grep.",
    sv: "Räkna 12 takter innan du jagar ackordgrepp.",
    de: "Zähl 12 Takte, bevor du Akkordgriffen hinterherjagst.",
    pl: "Policz 12 taktów, zanim zaczniesz gonić za chwytami.",
  },
  {
    en: "You don't need to wait for \"the right mood.\" Just sit down.",
    no: "Du trenger ikke vente på «riktig stemning». Sett deg ned.",
    sv: "Du behöver inte vänta på \"rätt stämning\". Sätt dig ner.",
    de: "Du musst nicht auf die „richtige Stimmung“ warten. Setz dich einfach hin.",
    pl: "Nie musisz czekać na „odpowiedni nastrój”. Po prostu usiądź.",
  },
  {
    en: "Let the last note ring. That's where the blues lives.",
    no: "La siste tonen stå. Det er der bluesen sitter.",
    sv: "Låt sista tonen klinga. Det är där bluesen bor.",
    de: "Lass den letzten Ton stehen. Da wohnt der Blues.",
    pl: "Pozwól ostatniej nucie wybrzmieć. Tam właśnie mieszka blues.",
  },
];

const T = (no: string, en: string, sv: string, de: string, pl: string): Record<Lang, string> => ({ no, en, sv, de, pl });

/** The courses that are learning guides, with their own address in every language. */
const COURSE_GUIDES: { id: LearnGuideId; icon: LucideIcon; title: Record<Lang, string>; text: Record<Lang, string> }[] = [
  {
    id: "blues-bass",
    icon: AudioWaveform,
    title: T("Bass", "Bass", "Bas", "Bass", "Bas"),
    text: T(
      "El-bass og ståbass: grunntoner, demping, shuffle og walking bass.",
      "Electric and upright: root notes, muting, shuffle and walking bass.",
      "Elbas och ståbas: grundtoner, dämpning, shuffle och walking bass.",
      "E-Bass und Kontrabass: Grundtöne, Dämpfen, Shuffle und Walking Bass.",
      "Gitara basowa i kontrabas: prymy, tłumienie, shuffle i walking bass.",
    ),
  },
  {
    id: "blues-drums",
    icon: Drum,
    title: T("Trommer", "Drums", "Trummor", "Schlagzeug", "Perkusja"),
    text: T(
      "Første takt, shuffle, slow blues, visper og små fills.",
      "Your first bar, shuffle, slow blues, brushes and short fills.",
      "Första takten, shuffle, slow blues, vispar och små fills.",
      "Der erste Takt, Shuffle, Slow Blues, Besen und kurze Fills.",
      "Pierwszy takt, shuffle, slow blues, miotełki i krótkie przejścia.",
    ),
  },
  {
    id: "blues-piano-and-organ",
    icon: Piano,
    title: T("Piano og orgel", "Piano and organ", "Piano och orgel", "Klavier und Orgel", "Pianino i organy"),
    text: T(
      "Små akkorder, boogie i venstre hånd, licks og drawbars.",
      "Small chords, boogie in the left hand, licks and drawbars.",
      "Små ackord, boogie i vänsterhanden, licks och drawbars.",
      "Kleine Akkorde, Boogie in der linken Hand, Licks und Drawbars.",
      "Małe akordy, boogie w lewej ręce, zagrywki i drawbary.",
    ),
  },
];
const isCourse = (id: LearnGuideId) => COURSE_GUIDES.some((c) => c.id === id);
/** Guides from the other group that belong with learning to play. */
const EXTRA_GUIDES: LearnGuideId[] = ["instruments", "blues-band-stage-setup"];

export const Route = createFileRoute("/learn/play/")({
  component: LearnPlayIndex,
  head: () => ({
    meta: [
      { title: "Learn to Play Blues: Guitar, Harmonica, Bass, Drums & Piano | SlowBlues" },
      { name: "description", content: "Free, honest beginner lessons in blues guitar, harmonica, bass, drums, piano and organ, from your first sound to a shuffle and a slow blues of your own. No theory overload." },
      { property: "og:title", content: "Learn to Play Blues | SlowBlues" },
      { property: "og:url", content: "https://www.slow-blues.com/learn/play" },
      { property: "og:description", content: "Guitar, harmonica, bass, drums or keys: from zero to your first real blues, one short lesson at a time." },
    ],
    links: [{ rel: "canonical", href: "https://www.slow-blues.com/learn/play" }],
  }),
});

function LearnPlayIndex() {
  const { lang } = useI18n();
  return (
    <PageShell>
      <PageHero
        eyebrow={tr(lang, { en: "Play Blues", no: "Spill blues", sv: "Spela blues", de: "Blues spielen", pl: "Graj bluesa" })}
        title={tr(lang, {
          en: "Pick up an instrument",
          no: "Ta opp et instrument",
          sv: "Ta upp ett instrument",
          de: "Nimm ein Instrument in die Hand",
          pl: "Weź do ręki instrument",
        })}
        lead={tr(lang, {
          en: "Guitar, harmonica, bass, drums or keys, all built the same way: short lessons that take you from holding the instrument for the first time to finding the shuffle and playing a slow blues that's genuinely yours. No music-school jargon, no promise you'll master anything by tonight.",
          no: "Gitar, munnspill, bass, trommer eller tangenter, alle bygget på samme måte: korte leksjoner som tar deg fra å holde instrumentet for første gang til å finne shufflen og spille en slow blues som virkelig er din. Ingen musikkskole-sjargong, ingen løfte om at du mestrer noe i kveld.",
          sv: "Gitarr, munspel, bas, trummor eller tangenter, alla byggda på samma sätt: korta lektioner som tar dig från att hålla instrumentet för första gången till att hitta shufflen och spela en slow blues som verkligen är din. Ingen musikskolejargong, inget löfte om att du bemästrar något i kväll.",
          de: "Gitarre, Mundharmonika, Bass, Schlagzeug oder Tasten, alle auf dieselbe Art aufgebaut: kurze Lektionen, die dich vom ersten Halten des Instruments bis zum Shuffle-Gefühl und zu einem Slow Blues führen, der wirklich deiner ist. Kein Musikschul-Fachjargon, kein Versprechen, dass du heute Abend etwas meisterst.",
          pl: "Gitara, harmonijka, bas, perkusja albo klawisze, wszystko zbudowane w ten sam sposób: krótkie lekcje, które prowadzą cię od pierwszego trzymania instrumentu przez odnalezienie shuffle'a aż po slow bluesa, który naprawdę jest twój. Bez szkolnego żargonu, bez obietnicy, że dziś wieczorem cokolwiek opanujesz.",
        })}
      />
      <section className="max-w-3xl mx-auto px-6 py-12">
        <p className="text-center text-muted-foreground mb-10 max-w-xl mx-auto">
          {tr(lang, {
            en: "Not sure which one? Guitar if you want chords and a shuffle under your hands. Harmonica if you'd rather carry your whole instrument in a pocket. Bass if you want to be the one everybody calls. Drums if your feet never keep still. Keys if you want the whole band in two hands.",
            no: "Usikker på hvilken? Gitar hvis du vil ha akkorder og en shuffle under hendene. Munnspill hvis du heller vil ha hele instrumentet i en lomme. Bass hvis du vil være den alle ringer til. Trommer hvis føttene dine aldri er stille. Tangenter hvis du vil ha hele bandet i to hender.",
            sv: "Osäker på vilken? Gitarr om du vill ha ackord och en shuffle under händerna. Munspel om du hellre bär hela instrumentet i en ficka. Bas om du vill vara den som alla ringer. Trummor om dina fötter aldrig är stilla. Tangenter om du vill ha hela bandet i två händer.",
            de: "Unsicher, welches? Gitarre, wenn du Akkorde und einen Shuffle unter den Händen willst. Mundharmonika, wenn du dein ganzes Instrument lieber in der Tasche trägst. Bass, wenn alle dich anrufen sollen. Schlagzeug, wenn deine Füße nie stillhalten. Tasten, wenn du die ganze Band in zwei Händen haben willst.",
            pl: "Nie wiesz, co wybrać? Gitara, jeśli chcesz akordów i shuffle'a pod palcami. Harmonijka, jeśli wolisz nosić cały instrument w kieszeni. Bas, jeśli chcesz, żeby wszyscy do ciebie dzwonili. Perkusja, jeśli twoje stopy nigdy nie stoją w miejscu. Klawisze, jeśli chcesz mieć cały zespół w dwóch rękach.",
          })}
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          <Link to="/learn/play/guitar" className="group bg-card/60 border border-border rounded-xl p-8 text-center hover:border-gold/60 transition">
            <div className="mx-auto size-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition">
              <Guitar className="size-6 text-gold" />
            </div>
            <h2 className="font-display text-2xl mb-2">{tr(lang, { en: "Guitar", no: "Gitar", sv: "Gitarr", de: "Gitarre", pl: "Gitara" })}</h2>
            <p className="text-sm text-muted-foreground">
              {tr(lang, {
                en: "Chords, the 12-bar, shuffle, slide, bending — up to your first blues phrase.",
                no: "Akkorder, 12-takteren, shuffle, slide, bending — helt frem til din første bluesfrase.",
                sv: "Ackord, 12-takten, shuffle, slide, bending — hela vägen till din första bluesfras.",
                de: "Akkorde, der 12-Takter, Shuffle, Slide, Bending — bis hin zu deiner ersten Blues-Phrase.",
                pl: "Akordy, 12-takt, shuffle, slide, bending — aż do twojej pierwszej bluesowej frazy.",
              })}
            </p>
          </Link>
          <Link to="/learn/play/harmonica" className="group bg-card/60 border border-border rounded-xl p-8 text-center hover:border-gold/60 transition">
            <div className="mx-auto size-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition">
              <Wind className="size-6 text-gold" />
            </div>
            <h2 className="font-display text-2xl mb-2">{tr(lang, { en: "Harmonica", no: "Munnspill", sv: "Munspel", de: "Mundharmonika", pl: "Harmonijka" })}</h2>
            <p className="text-sm text-muted-foreground">
              {tr(lang, {
                en: "Hold, single notes, cross harp, bending, tone — up to your first blues phrase.",
                no: "Hold, enkelttoner, cross harp, bending, klang — helt frem til din første bluesfrase.",
                sv: "Hållning, entoner, cross harp, bending, klang — hela vägen till din första bluesfras.",
                de: "Halten, Einzeltöne, Cross Harp, Bending, Klang — bis hin zu deiner ersten Blues-Phrase.",
                pl: "Trzymanie, pojedyncze dźwięki, cross harp, bending, barwa — aż do twojej pierwszej bluesowej frazy.",
              })}
            </p>
          </Link>
        </div>
        <div className="mt-6 grid sm:grid-cols-3 gap-6">
          {COURSE_GUIDES.map((c) => (
            <Link key={c.id} to={learnGuidePath(c.id, lang) as any} className="group bg-card/60 border border-border rounded-xl p-6 text-center hover:border-gold/60 transition">
              <div className="mx-auto size-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition">
                <c.icon className="size-6 text-gold" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl mb-2">{tr(lang, c.title)}</h2>
              <p className="text-sm text-muted-foreground">{tr(lang, c.text)}</p>
            </Link>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-border">
          <h2 className="font-display text-3xl text-center mb-3">
            {tr(lang, {
              en: "A plan, a jam and a band",
              no: "En plan, en jam og et band",
              sv: "En plan, ett jam och ett band",
              de: "Ein Plan, eine Jam und eine Band",
              pl: "Plan, jam i zespół",
            })}
          </h2>
          <p className="text-center text-muted-foreground mb-8 max-w-xl mx-auto">
            {tr(lang, {
              en: "The guides that go with the courses, whether you are 12 or 80.",
              no: "Guidene som hører til kursene, enten du er 12 eller 80.",
              sv: "Guiderna som hör till kurserna, vare sig du är 12 eller 80.",
              de: "Die Ratgeber zu den Kursen, ob du 12 bist oder 80.",
              pl: "Przewodniki do kursów, czy masz 12 lat, czy 80.",
            })}
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {LEARN_GUIDE_IDS.filter((id) => (LEARN_GUIDES[id].group === "play" && !isCourse(id)) || EXTRA_GUIDES.includes(id)).map((id) => (
              <Link key={id} to={learnGuidePath(id, lang) as any} className="block bg-card/60 border border-border rounded-xl p-5 hover:border-gold/60 transition">
                <h3 className="font-display text-xl mb-1.5">{learnGuideText(id, lang).title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{learnGuideText(id, lang).description}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-border">
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {IGNITION_QUOTES.map((q) => (
              <Link
                key={q.artistSlug}
                to={artistDetailPath(lang, q.artistSlug) as any}
                className="block bg-card/40 border border-border rounded-lg p-5 hover:border-gold/50 transition"
              >
                <p className="text-foreground/90 leading-relaxed">{q.quote}</p>
                <p className="mt-2 text-[11px] uppercase tracking-widest text-gold">{q.attribution}</p>
                <p className="mt-2 text-sm text-muted-foreground">{q.gloss[lang] ?? q.gloss.en}</p>
              </Link>
            ))}
          </div>

          <ul className="space-y-2.5 max-w-xl mx-auto text-center">
            {HOUSE_TIPS.map((tip, i) => (
              <li key={i} className="text-muted-foreground">
                {tip[lang] ?? tip.en}
              </li>
            ))}
          </ul>
        </div>

        <CourseFeedbackWidget instrument="shared" lessonId={null} />
      </section>
    </PageShell>
  );
}
