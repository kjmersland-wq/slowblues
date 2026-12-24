import type { ArtistLocale } from "@/lib/locale";
import type { Style } from "./blues";

type StyleText = Pick<Style, "era" | "origin" | "instruments" | "feel" | "desc">;

// Translations of STYLES in blues.ts (which holds the English text).
const STYLE_TEXT: Record<string, Record<Exclude<ArtistLocale, "en">, StyleText>> = {
  delta: {
    no: { era: "1890–1940-årene", origin: "Mississippi-deltaet, USA", instruments: ["Akustisk gitar", "Slide / bottleneck", "Sang", "Munnspill"], feel: "Rått, nært, sørgmodig, perkussivt", desc: "Den eldste bluesen vi har på plate: én stemme, én gitar og ofte en flaskehals på strengene. Født på verandaene og i juke jointene i Mississippi-deltaet." },
    sv: { era: "1890–1940-talet", origin: "Mississippideltat, USA", instruments: ["Akustisk gitarr", "Slide / bottleneck", "Sång", "Munspel"], feel: "Rått, nära, sorgset, perkussivt", desc: "Den äldsta bluesen vi har på skiva: en röst, en gitarr och ofta en flaskhals mot strängarna. Född på verandorna och i juke jointsen i Mississippideltat." },
    de: { era: "1890er–1940er", origin: "Mississippi-Delta, USA", instruments: ["Akustische Gitarre", "Slide / Bottleneck", "Gesang", "Mundharmonika"], feel: "Roh, nah, klagend, perkussiv", desc: "Der älteste Blues, den wir auf Platte haben: eine Stimme, eine Gitarre, oft ein Flaschenhals auf den Saiten. Geboren auf den Veranden und in den Juke Joints des Mississippi-Deltas." },
    pl: { era: "lata 1890.–1940.", origin: "Delta Missisipi, USA", instruments: ["Gitara akustyczna", "Slide / bottleneck", "Śpiew", "Harmonijka"], feel: "Surowe, intymne, żałobne, perkusyjne", desc: "Najstarszy blues, jaki mamy na płytach: jeden głos, jedna gitara i często szyjka butelki na strunach. Narodził się na werandach i w juke jointach Delty Missisipi." },
  },
  chicago: {
    no: { era: "1940-årene–i dag", origin: "Chicago, Illinois", instruments: ["Elektrisk gitar", "Munnspill", "Bass", "Trommer", "Piano"], feel: "Høyt, urbant, svingende, elektrisk", desc: "Det som skjedde da den store migrasjonen tok deltaet med seg nordover, og gitaren ble plugget i en forsterker. Her ligger DNA-et til alle rockeband siden." },
    sv: { era: "1940-talet–i dag", origin: "Chicago, Illinois", instruments: ["Elgitarr", "Munspel", "Bas", "Trummor", "Piano"], feel: "Högt, urbant, svängigt, elektriskt", desc: "Det som hände när den stora migrationen tog med sig deltat norrut och gitarren kopplades till en förstärkare. Här finns DNA:t till alla rockband sedan dess." },
    de: { era: "1940er–heute", origin: "Chicago, Illinois", instruments: ["E-Gitarre", "Mundharmonika", "Bass", "Schlagzeug", "Klavier"], feel: "Laut, urban, swingend, elektrisch", desc: "Das geschah, als die Great Migration das Delta nach Norden trug und die Gitarre an einen Verstärker kam. Hier liegt die DNA jeder Rockband seither." },
    pl: { era: "lata 40. XX w.–dziś", origin: "Chicago, Illinois", instruments: ["Gitara elektryczna", "Harmonijka", "Bas", "Perkusja", "Fortepian"], feel: "Głośne, miejskie, swingujące, elektryczne", desc: "Oto, co się stało, gdy Wielka Migracja zabrała Deltę na północ, a gitarę podłączono do wzmacniacza. Tu tkwi DNA każdego późniejszego zespołu rockowego." },
  },
  texas: {
    no: { era: "1920-årene–i dag", origin: "Texas, USA", instruments: ["Elektrisk gitar (lange soloer)", "Blåserekke", "Trommer"], feel: "Mykt, jazza, svingende, soloer tone for tone", desc: "Her møter bluesen jazz og swing. Lange, flytende gitarlinjer, én tone om gangen, over en strammere rytmeseksjon med mer blås." },
    sv: { era: "1920-talet–i dag", origin: "Texas, USA", instruments: ["Elgitarr (långa solon)", "Blåssektion", "Trummor"], feel: "Mjukt, jazzigt, svängigt, solon ton för ton", desc: "Här möter bluesen jazz och swing. Långa, flytande gitarrlinjer, en ton i taget, över en stramare rytmsektion med mer blås." },
    de: { era: "1920er–heute", origin: "Texas, USA", instruments: ["E-Gitarre (lange Soli)", "Bläsersatz", "Schlagzeug"], feel: "Geschmeidig, jazzig, swingend, Soli Ton für Ton", desc: "Hier trifft der Blues auf Jazz und Swing. Lange, fließende Gitarrenlinien, Ton für Ton, über einer strafferen Rhythmusgruppe mit mehr Bläsern." },
    pl: { era: "lata 20. XX w.–dziś", origin: "Teksas, USA", instruments: ["Gitara elektryczna (długie solówki)", "Sekcja dęta", "Perkusja"], feel: "Gładkie, jazzujące, swingujące, solówki dźwięk po dźwięku", desc: "Tu blues spotyka jazz i swing. Długie, płynne linie gitary, dźwięk po dźwięku, nad zwartą sekcją rytmiczną z mocniejszymi dęciakami." },
  },
  british: {
    no: { era: "1960-årene", origin: "London / Manchester, Storbritannia", instruments: ["Elektrisk gitar (høyt)", "Bass", "Trommer"], feel: "Ærbødig, høyt, virtuost, på bristepunktet", desc: "Britiske tenåringer hørte Muddys Chess-plater og prøvde å spille dem høyere. Ut kom hele rockerevolusjonen på sekstitallet." },
    sv: { era: "1960-talet", origin: "London / Manchester, Storbritannien", instruments: ["Elgitarr (högt)", "Bas", "Trummor"], feel: "Vördnadsfullt, högt, virtuost, på bristningsgränsen", desc: "Brittiska tonåringar hörde Muddys Chess-skivor och försökte spela dem högre. Ut kom hela sextiotalets rockrevolution." },
    de: { era: "1960er", origin: "London / Manchester, Großbritannien", instruments: ["E-Gitarre (laut)", "Bass", "Schlagzeug"], feel: "Ehrfürchtig, laut, virtuos, unter Hochspannung", desc: "Britische Teenager hörten Muddys Chess-Platten und versuchten, sie lauter zu spielen. Heraus kam die ganze Rockrevolution der Sechziger." },
    pl: { era: "lata 60. XX w.", origin: "Londyn / Manchester, Wielka Brytania", instruments: ["Gitara elektryczna (głośno)", "Bas", "Perkusja"], feel: "Pełne szacunku, głośne, wirtuozowskie, na granicy", desc: "Brytyjscy nastolatkowie usłyszeli płyty Muddy'ego z Chess i próbowali zagrać je głośniej. Wyszła z tego cała rockowa rewolucja lat sześćdziesiątych." },
  },
  piedmont: {
    no: { era: "1920–1940-årene", origin: "Østkysten av USA", instruments: ["Akustisk gitar (fingerspill)", "Sang"], feel: "Spretten, melodiøs, med ragtime i kroppen", desc: "Deltabluesens slektning på østkysten: fingerspill med et drag av ragtime, og ofte lysere til sinns." },
    sv: { era: "1920–1940-talet", origin: "USA:s östkust", instruments: ["Akustisk gitarr (fingerspel)", "Sång"], feel: "Studsig, melodisk, med ragtime i kroppen", desc: "Deltabluesens släkting på östkusten: fingerspel med en dragning åt ragtime, och ofta ljusare till sinnes." },
    de: { era: "1920er–1940er", origin: "Ostküste der USA", instruments: ["Akustische Gitarre (Fingerpicking)", "Gesang"], feel: "Federnd, melodisch, mit Ragtime im Blut", desc: "Der Verwandte des Delta Blues von der Ostküste: Fingerpicking mit einem Hauch Ragtime und oft von heitererem Gemüt." },
    pl: { era: "lata 20.–40. XX w.", origin: "Wschodnie wybrzeże USA", instruments: ["Gitara akustyczna (fingerpicking)", "Śpiew"], feel: "Sprężyste, melodyjne, z ragtime'em we krwi", desc: "Krewny bluesa z Delty ze wschodniego wybrzeża: gra palcami z nutą ragtime'u, często w pogodniejszym nastroju." },
  },
  jump: {
    no: { era: "1940–1950-årene", origin: "Vestkysten / Kansas City", instruments: ["Blåsere", "Boogie-piano", "Kontrabass", "Shouter-vokal"], feel: "Raskt, dansbart, med jazz i bunn", desc: "Broen fra swing til rock and roll: storbandenergi, bluesgrep og en blåserekke som aldri gir seg." },
    sv: { era: "1940–1950-talet", origin: "Västkusten / Kansas City", instruments: ["Blås", "Boogiepiano", "Kontrabas", "Shoutersång"], feel: "Snabbt, dansant, med jazz i botten", desc: "Bron från swing till rock and roll: storbandsenergi, bluesackord och en blåssektion som aldrig ger sig." },
    de: { era: "1940er–1950er", origin: "Westküste / Kansas City", instruments: ["Bläser", "Boogie-Klavier", "Kontrabass", "Shouter-Gesang"], feel: "Schnell, tanzbar, mit Jazz im Fundament", desc: "Die Brücke vom Swing zum Rock and Roll: Bigband-Energie, Bluesharmonien und ein Bläsersatz, der nie Ruhe gibt." },
    pl: { era: "lata 40.–50. XX w.", origin: "Zachodnie wybrzeże / Kansas City", instruments: ["Instrumenty dęte", "Fortepian boogie", "Kontrabas", "Śpiew shoutera"], feel: "Szybkie, taneczne, podszyte jazzem", desc: "Most między swingiem a rock and rollem: energia big-bandu, bluesowa harmonia i sekcja dęta, która nigdy nie odpuszcza." },
  },
  "soul-blues": {
    no: { era: "1960-årene–i dag", origin: "Memphis / Muscle Shoals", instruments: ["Elektrisk gitar", "Blåserekke", "Hammondorgel", "Strykere"], feel: "Mykt, romantisk, med røtter i gospel", desc: "Der kirken møter juke jointen: gospelsang over en 12-bar blues med blåsere og Hammond." },
    sv: { era: "1960-talet–i dag", origin: "Memphis / Muscle Shoals", instruments: ["Elgitarr", "Blåssektion", "Hammondorgel", "Stråkar"], feel: "Mjukt, romantiskt, med rötter i gospel", desc: "Där kyrkan möter juke jointen: gospelsång över en 12-bar blues med blås och Hammond." },
    de: { era: "1960er–heute", origin: "Memphis / Muscle Shoals", instruments: ["E-Gitarre", "Bläsersatz", "Hammondorgel", "Streicher"], feel: "Weich, romantisch, im Gospel verwurzelt", desc: "Wo die Kirche auf den Juke Joint trifft: Gospelgesang über einem 12-bar Blues mit Bläsern und Hammond." },
    pl: { era: "lata 60. XX w.–dziś", origin: "Memphis / Muscle Shoals", instruments: ["Gitara elektryczna", "Sekcja dęta", "Organy Hammonda", "Smyczki"], feel: "Miękkie, romantyczne, zakorzenione w gospel", desc: "Tu kościół spotyka juke joint: gospelowy śpiew nad 12-bar bluesem z dęciakami i Hammondem." },
  },
  "modern-electric": {
    no: { era: "1990-årene–i dag", origin: "Hele verden", instruments: ["Elektrisk gitar", "Bass", "Trommer", "Sang"], feel: "Klar lyd, mange kilder, nær rocken", desc: "De som bærer fakkelen i dag. De henter fra alle epoker og spiller gjennom nye forsterkere for et nytt publikum." },
    sv: { era: "1990-talet–i dag", origin: "Hela världen", instruments: ["Elgitarr", "Bas", "Trummor", "Sång"], feel: "Klart ljud, många källor, nära rocken", desc: "De som bär facklan i dag. De hämtar från alla epoker och spelar genom nya förstärkare för en ny publik." },
    de: { era: "1990er–heute", origin: "Weltweit", instruments: ["E-Gitarre", "Bass", "Schlagzeug", "Gesang"], feel: "Klarer Klang, viele Quellen, nah am Rock", desc: "Die Fackelträger von heute. Sie schöpfen aus allen Epochen und spielen durch neue Verstärker für ein neues Publikum." },
    pl: { era: "lata 90. XX w.–dziś", origin: "Cały świat", instruments: ["Gitara elektryczna", "Bas", "Perkusja", "Śpiew"], feel: "Czyste brzmienie, wiele źródeł, blisko rocka", desc: "Ci, którzy dziś niosą pochodnię. Czerpią ze wszystkich epok i grają przez nowe wzmacniacze dla nowej publiczności." },
  },
};

/** The style with its text in `lang`. */
export function styleIn(style: Style, lang: ArtistLocale): Style {
  return lang === "en" ? style : { ...style, ...STYLE_TEXT[style.slug]?.[lang] };
}
