import { IMG } from "@/data/images";
import { learnPhotoSrc, type LearnPhotoId } from "@/data/learnPhotos";
import { localizedPath, type ArtistLocale } from "@/lib/locale";

// Titles and descriptions only: route heads, the sitemap, search and the menus
// need these on every page. The texts themselves are in ./<locale>/<id>.ts and
// load one at a time, see ./load.ts.

export type LearnGuideMeta = {
  path: string;
  group: "instruments" | "play";
  image: string;
  /** Set when `image` is one of the credited photos, so the credit follows it. */
  photo?: LearnPhotoId;
  /** `seoTitle` is for the browser tab and search results, `title` for headings and links. */
  text: Record<ArtistLocale, { title: string; seoTitle: string; description: string }>;
};

export const LEARN_GUIDES = {
  instruments: {
    path: "/learn/instruments",
    group: "instruments",
    image: IMG.guitar,
    text: {
      en: {
        title: "Choose your blues instrument",
        seoTitle: "Blues Instruments: Which One Should You Learn?",
        description:
          "Guitar, resonator, harmonica, bass, drums or piano? What each one does in the blues, what a good first one costs, and the mistakes to avoid. For any age.",
      },
      no: {
        title: "Velg ditt bluesinstrument",
        seoTitle: "Bluesinstrumenter: hvilket bør du lære?",
        description:
          "Gitar, resonator, munnspill, bass, trommer eller piano? Hva hvert av dem gjør i bluesen, hva et godt førsteinstrument koster, og feilene du kan unngå.",
      },
      sv: {
        title: "Välj ditt bluesinstrument",
        seoTitle: "Bluesinstrument: vilket ska du lära dig?",
        description:
          "Gitarr, resonator, munspel, bas, trummor eller piano? Vad vart och ett gör i bluesen, vad ett bra första instrument kostar, och misstagen du kan slippa.",
      },
      de: {
        title: "Finde dein Bluesinstrument",
        seoTitle: "Bluesinstrumente: Welches passt zu dir?",
        description:
          "Gitarre, Resonator, Harp, Bass, Schlagzeug oder Klavier? Was jedes im Blues macht, was ein gutes erstes Instrument kostet und welche Fehler du dir sparst.",
      },
      pl: {
        title: "Wybierz swój instrument bluesowy",
        seoTitle: "Instrumenty bluesowe: którego się uczyć?",
        description:
          "Gitara, rezonator, harmonijka, bas, perkusja czy pianino? Co każdy robi w bluesie, ile kosztuje dobry pierwszy instrument i jakich błędów uniknąć.",
      },
    },
  },
  "best-blues-guitar-for-beginners": {
    path: "/learn/instruments/best-blues-guitar-for-beginners",
    group: "instruments",
    image: IMG.guitar,
    text: {
      en: {
        title: "Best blues guitar for beginners",
        seoTitle: "Best Blues Guitar for Beginners: A Buying Guide",
        description:
          "Acoustic or electric, single coil or humbucker, new or used? An honest buying guide to a first blues guitar, with three price levels and a shop checklist.",
      },
      no: {
        title: "Beste bluesgitar for nybegynnere",
        seoTitle: "Beste bluesgitar for nybegynnere: kjøpeguide",
        description:
          "Akustisk eller elektrisk, single coil eller humbucker, ny eller brukt? En ærlig kjøpeguide til den første bluesgitaren, med tre prisklasser og sjekkliste.",
      },
      sv: {
        title: "Bästa bluesgitarren för nybörjare",
        seoTitle: "Bästa bluesgitarren för nybörjare: köpguide",
        description:
          "Akustisk eller elektrisk, single coil eller humbucker, ny eller begagnad? En ärlig köpguide till första bluesgitarren, med tre prisklasser och checklista.",
      },
      de: {
        title: "Die beste Bluesgitarre für Anfänger",
        seoTitle: "Beste Bluesgitarre für Anfänger: Kaufberatung",
        description:
          "Akustisch oder elektrisch, Single Coil oder Humbucker, neu oder gebraucht? Ein ehrlicher Rat für die erste Bluesgitarre, mit drei Preisklassen und Checkliste.",
      },
      pl: {
        title: "Najlepsza gitara bluesowa dla początkujących",
        seoTitle: "Gitara bluesowa dla początkujących: co kupić",
        description:
          "Akustyczna czy elektryczna, single czy humbucker, nowa czy używana? Uczciwy poradnik zakupu pierwszej gitary bluesowej, trzy półki cenowe i lista kontrolna.",
      },
    },
  },
  "best-guitars-for-slow-blues-under-500": {
    path: "/learn/instruments/best-guitars-for-slow-blues-under-500",
    group: "instruments",
    image: IMG.guitar,
    text: {
      en: {
        title: "Best guitars for slow blues under €500",
        seoTitle: "Best Guitars for Slow Blues Under €500",
        description:
          "Strat, Tele, Les Paul or 335? Six guitars for slow blues under 500 euros, what each shape sounds like, and how to make a cheap guitar sing.",
      },
      no: {
        title: "Beste gitarer til slow blues under 500 euro",
        seoTitle: "Beste gitarer til slow blues under 500 euro",
        description:
          "Strat, Tele, Les Paul eller 335? Seks gitarer til slow blues under 500 euro, hvordan hver form låter, og slik får du en billig gitar til å synge.",
      },
      sv: {
        title: "Bästa gitarrerna för slow blues under 500 euro",
        seoTitle: "Bästa gitarrerna för slow blues under 500 euro",
        description:
          "Strat, Tele, Les Paul eller 335? Sex gitarrer för slow blues under 500 euro, hur varje form låter, och så får du en billig gitarr att sjunga.",
      },
      de: {
        title: "Die besten Gitarren für Slow Blues unter 500 Euro",
        seoTitle: "Beste Gitarren für Slow Blues unter 500 Euro",
        description:
          "Strat, Tele, Les Paul oder 335? Sechs Gitarren für Slow Blues unter 500 Euro, wie jede Form klingt und wie eine günstige Gitarre singen lernt.",
      },
      pl: {
        title: "Najlepsze gitary do slow bluesa do 500 euro",
        seoTitle: "Najlepsze gitary do slow bluesa do 500 euro",
        description:
          "Strat, Tele, Les Paul czy 335? Sześć gitar do slow bluesa do 500 euro, jak brzmi każdy kształt i jak sprawić, by tania gitara zaśpiewała.",
      },
    },
  },
  "beginner-blues-gear-checklist": {
    path: "/learn/instruments/beginner-blues-gear-checklist",
    group: "instruments",
    image: IMG.jukeJoint,
    text: {
      en: {
        title: "Beginner blues gear checklist",
        seoTitle: "Beginner Blues Gear Checklist: What You Need",
        description:
          "Strings, picks, tuner, cable, capo and a practice amp: the whole blues starter list, with what you need now, what can wait and what each thing is for.",
      },
      no: {
        title: "Sjekkliste: utstyr til bluesgitar",
        seoTitle: "Utstyr til bluesgitar: sjekkliste for nybegynnere",
        description:
          "Strenger, plekter, stemmeapparat, kabel, capo og øvingsforsterker: hele startlista for blues, med det du trenger nå, og det som kan vente.",
      },
      sv: {
        title: "Checklista: utrustning för bluesgitarr",
        seoTitle: "Utrustning för bluesgitarr: checklista för nybörjare",
        description:
          "Strängar, plektrum, stämapparat, kabel, capo och övningsförstärkare: hela startlistan för blues, med det du behöver nu och det som kan vänta.",
      },
      de: {
        title: "Checkliste: Zubehör für Bluesgitarre",
        seoTitle: "Bluesgitarre: Zubehör-Checkliste für Anfänger",
        description:
          "Saiten, Plektren, Stimmgerät, Kabel, Kapodaster und Übungsverstärker: die ganze Startliste für Blues, mit dem, was du jetzt brauchst und was warten kann.",
      },
      pl: {
        title: "Lista sprzętu do gitary bluesowej",
        seoTitle: "Sprzęt do gitary bluesowej: lista na początek",
        description:
          "Struny, kostki, stroik, kabel, kapodaster i wzmacniacz do ćwiczeń: cała lista na bluesowy start, z tym, co potrzebne teraz, i tym, co może poczekać.",
      },
    },
  },
  "blues-amp-buying-guide": {
    path: "/learn/instruments/blues-amp-buying-guide",
    group: "instruments",
    image: IMG.amp,
    text: {
      en: {
        title: "Best amp for blues",
        seoTitle: "Best Blues Amp: A Buying Guide for Home and Stage",
        description:
          "Tube or modeling, five watts or fifty? An honest buying guide to blues amps, from the Fender Blues Junior down to small, affordable ones that fit at home.",
      },
      no: {
        title: "Beste forsterker til blues",
        seoTitle: "Bluesforsterker: kjøpeguide for hjem og scene",
        description:
          "Rør eller modellering, fem eller femti watt? En ærlig kjøpeguide til bluesforsterkere, fra Fender Blues Junior til små og rimelige som passer hjemme.",
      },
      sv: {
        title: "Bästa förstärkaren för blues",
        seoTitle: "Bluesförstärkare: köpguide för hem och scen",
        description:
          "Rör eller modellering, fem eller femtio watt? En ärlig köpguide till bluesförstärkare, från Fender Blues Junior till små och prisvärda som passar hemma.",
      },
      de: {
        title: "Der beste Verstärker für Blues",
        seoTitle: "Blues-Verstärker kaufen: für zu Hause und Bühne",
        description:
          "Röhre oder Modeling, fünf oder fünfzig Watt? Ein ehrlicher Rat zum Blues-Verstärker, vom Fender Blues Junior bis zu kleinen, günstigen für zu Hause.",
      },
      pl: {
        title: "Najlepszy wzmacniacz do bluesa",
        seoTitle: "Wzmacniacz do bluesa: co kupić do domu i na scenę",
        description:
          "Lampa czy modelowanie, pięć czy pięćdziesiąt watów? Uczciwy poradnik zakupu wzmacniacza do bluesa, od Fender Blues Junior po małe i niedrogie do domu.",
      },
    },
  },
  "how-to-choose-a-blues-harmonica": {
    path: "/learn/instruments/how-to-choose-a-blues-harmonica",
    group: "instruments",
    image: IMG.harmonica,
    text: {
      en: {
        title: "How to choose a blues harmonica",
        seoTitle: "How to Choose a Blues Harmonica: Keys and Models",
        description:
          "Which harmonica do blues players use, which key should you buy first, and is a cheap one good enough? Cross harp keys, models and care, in plain words.",
      },
      no: {
        title: "Slik velger du munnspill til blues",
        seoTitle: "Munnspill til blues: velg toneart og modell",
        description:
          "Hvilket munnspill bruker bluesfolk, hvilken toneart kjøper du først, og holder det med et billig? Cross harp, modeller og stell, forklart med enkle ord.",
      },
      sv: {
        title: "Så väljer du munspel för blues",
        seoTitle: "Munspel för blues: välj tonart och modell",
        description:
          "Vilket munspel använder bluesfolk, vilken tonart köper du först, och räcker ett billigt? Cross harp, modeller och skötsel, förklarat med enkla ord.",
      },
      de: {
        title: "So findest du die richtige Blues Harp",
        seoTitle: "Blues Harp kaufen: Tonart und Modell",
        description:
          "Welche Mundharmonika spielen Bluesleute, welche Tonart kaufst du zuerst, und reicht eine billige? Cross Harp, Modelle und Pflege in einfachen Worten.",
      },
      pl: {
        title: "Jak wybrać harmonijkę do bluesa",
        seoTitle: "Harmonijka do bluesa: jaka tonacja i model",
        description:
          "Na jakiej harmonijce gra się bluesa, jaką tonację kupić najpierw i czy tania wystarczy? Cross harp, modele i pielęgnacja, wyjaśnione prostymi słowami.",
      },
    },
  },
  "resonator-vs-electric-guitar-for-delta-blues": {
    path: "/learn/instruments/resonator-vs-electric-guitar-for-delta-blues",
    group: "instruments",
    image: IMG.sonHouse,
    text: {
      en: {
        title: "Resonator or electric for Delta blues?",
        seoTitle: "Resonator vs Electric Guitar for Delta Blues",
        description:
          "Steel body, wooden box or a plugged-in Telecaster? How resonator, acoustic and electric guitars compare for Delta blues and slide, and which to buy first.",
      },
      no: {
        title: "Resonator eller elektrisk til delta blues?",
        seoTitle: "Resonator eller elektrisk gitar til delta blues?",
        description:
          "Stålkropp, trekasse eller en Telecaster med ledning? Slik skiller resonator, akustisk og elektrisk gitar seg til delta blues og slide, og dette kjøper du først.",
      },
      sv: {
        title: "Resonator eller elgitarr för deltablues?",
        seoTitle: "Resonator eller elgitarr för deltablues?",
        description:
          "Stålkropp, trälåda eller en Telecaster med sladd? Så skiljer sig resonator, akustisk gitarr och elgitarr för deltablues och slide, och det här köper du först.",
      },
      de: {
        title: "Resonator oder E-Gitarre für Delta Blues?",
        seoTitle: "Resonator oder E-Gitarre für Delta Blues?",
        description:
          "Stahlkorpus, Holzkiste oder Telecaster mit Kabel? So unterscheiden sich Resonator, akustische und E-Gitarre für Delta Blues und Slide, und das kaufst du zuerst.",
      },
      pl: {
        title: "Rezonator czy gitara elektryczna do bluesa z Delty?",
        seoTitle: "Rezonator czy gitara elektryczna do Delta blues?",
        description:
          "Stalowy korpus, drewniane pudło czy Telecaster na kablu? Czym różnią się rezonator, akustyk i elektryk w bluesie z Delty i slide i co kupić najpierw.",
      },
    },
  },
  "muddy-waters-gear": {
    path: "/learn/instruments/muddy-waters-gear",
    group: "instruments",
    image: IMG.muddyWaters,
    text: {
      en: {
        title: "What did Muddy Waters really play?",
        seoTitle: "What Gear Did Muddy Waters Use? Guitars and Amp",
        description:
          "Not just one red Telecaster. The guitars, the amp and the slide Muddy Waters actually used, and five sensibly priced things that take you the same way.",
      },
      no: {
        title: "Hva brukte Muddy Waters egentlig?",
        seoTitle: "Hva brukte Muddy Waters? Gitarer og forsterker",
        description:
          "Ikke bare én rød Telecaster. Gitarene, forsterkeren og sliden Muddy Waters faktisk brukte, og fem ting til vanlige penger som tar deg i samme retning.",
      },
      sv: {
        title: "Vad använde Muddy Waters egentligen?",
        seoTitle: "Muddy Waters utrustning: gitarrer och förstärkare",
        description:
          "Inte bara en röd Telecaster. Gitarrerna, förstärkaren och sliden Muddy Waters faktiskt använde, och fem saker för vanliga pengar som tar dig åt samma håll.",
      },
      de: {
        title: "Was spielte Muddy Waters wirklich?",
        seoTitle: "Muddy Waters: Gitarren, Verstärker und Slide",
        description:
          "Nicht nur eine rote Telecaster. Die Gitarren, der Verstärker und der Slide, die Muddy Waters wirklich nutzte, und fünf bezahlbare Dinge für dieselbe Richtung.",
      },
      pl: {
        title: "Na czym naprawdę grał Muddy Waters?",
        seoTitle: "Sprzęt Muddy'ego Watersa: gitary i wzmacniacz",
        description:
          "Nie tylko jeden czerwony Telecaster. Gitary, wzmacniacz i slide, których Muddy Waters naprawdę używał, i pięć rzeczy za zwykłe pieniądze w tym samym kierunku.",
      },
    },
  },
  "telecaster-vs-stratocaster-for-blues": {
    path: "/learn/instruments/telecaster-vs-stratocaster-for-blues",
    group: "instruments",
    image: IMG.guitar,
    text: {
      en: {
        title: "Telecaster or Stratocaster for blues?",
        seoTitle: "Telecaster vs Stratocaster for Blues",
        description:
          "Two pickups or three, fixed bridge or floating? The difference you notice when you play blues, from Muddy Waters to Buddy Guy, and four guitars to look at.",
      },
      no: {
        title: "Telecaster eller Stratocaster til blues?",
        seoTitle: "Telecaster eller Stratocaster til blues?",
        description:
          "To mikrofoner eller tre, fast bro eller vippebro? Forskjellen du merker når du spiller blues, fra Muddy Waters til Buddy Guy, og fire gitarer å se på.",
      },
      sv: {
        title: "Telecaster eller Stratocaster för blues?",
        seoTitle: "Telecaster eller Stratocaster för blues?",
        description:
          "Två mikrofoner eller tre, fast stall eller svajstall? Skillnaden du märker när du spelar blues, från Muddy Waters till Buddy Guy, och fyra gitarrer att titta på.",
      },
      de: {
        title: "Telecaster oder Stratocaster für Blues?",
        seoTitle: "Telecaster oder Stratocaster für Blues?",
        description:
          "Zwei Tonabnehmer oder drei, fester oder schwebender Steg? Der Unterschied, den du beim Blues merkst, von Muddy Waters bis Buddy Guy, und vier Gitarren dazu.",
      },
      pl: {
        title: "Telecaster czy Stratocaster do bluesa?",
        seoTitle: "Telecaster czy Stratocaster do bluesa?",
        description:
          "Dwa przetworniki czy trzy, mostek stały czy ruchomy? Różnica, którą czuć w bluesie, od Muddy'ego Watersa po Buddy'ego Guya, i cztery gitary do obejrzenia.",
      },
    },
  },
  "hohner-special-20-vs-marine-band": {
    path: "/learn/instruments/hohner-special-20-vs-marine-band",
    group: "instruments",
    image: IMG.harmonica,
    text: {
      en: {
        title: "Hohner Special 20 or Marine Band?",
        seoTitle: "Hohner Special 20 vs Marine Band: Which First?",
        description:
          "Same price, same notes, different build. How the Hohner Special 20 and the Marine Band differ, which one to start with for blues, and which key to buy.",
      },
      no: {
        title: "Hohner Special 20 eller Marine Band?",
        seoTitle: "Hohner Special 20 eller Marine Band til blues?",
        description:
          "Samme pris, samme toner, ulik oppbygning. Slik skiller Hohner Special 20 og Marine Band seg, hvilket du bør starte med til blues, og hvilken toneart du kjøper.",
      },
      sv: {
        title: "Hohner Special 20 eller Marine Band?",
        seoTitle: "Hohner Special 20 eller Marine Band för blues?",
        description:
          "Samma pris, samma toner, olika bygge. Så skiljer sig Hohner Special 20 och Marine Band, vilket du ska börja med för blues, och vilken tonart du köper.",
      },
      de: {
        title: "Hohner Special 20 oder Marine Band?",
        seoTitle: "Hohner Special 20 oder Marine Band für Blues?",
        description:
          "Gleicher Preis, gleiche Töne, anderer Aufbau. Was Hohner Special 20 und Marine Band unterscheidet, womit du im Blues anfängst und welche Tonart du kaufst.",
      },
      pl: {
        title: "Hohner Special 20 czy Marine Band?",
        seoTitle: "Hohner Special 20 czy Marine Band do bluesa?",
        description:
          "Ta sama cena, te same dźwięki, inna budowa. Czym różnią się Hohner Special 20 i Marine Band, od której zacząć bluesa i jaką tonację kupić.",
      },
    },
  },
  "affordable-blues-instruments": {
    path: "/learn/instruments/affordable-blues-instruments",
    group: "instruments",
    image: IMG.jukeJoint,
    text: {
      en: {
        title: "Affordable blues instruments for all ages",
        seoTitle: "Affordable Blues Instruments for Teens and Adults",
        description:
          "How to start playing blues without spending much: three complete budgets, what to check on a used instrument, and what fits a 12-year-old or stiff fingers.",
      },
      no: {
        title: "Rimelige bluesinstrumenter for alle aldre",
        seoTitle: "Rimelige bluesinstrumenter for unge og voksne",
        description:
          "Slik kommer du i gang med blues uten å bruke så mye: tre hele budsjetter, hva du sjekker på et brukt instrument, og hva som passer for 12-åringen og stive fingre.",
      },
      sv: {
        title: "Prisvärda bluesinstrument för alla åldrar",
        seoTitle: "Prisvärda bluesinstrument för unga och vuxna",
        description:
          "Så kommer du igång med blues utan att lägga så mycket: tre hela budgetar, vad du kollar på ett begagnat instrument, och vad som passar tolvåringen och stela fingrar.",
      },
      de: {
        title: "Günstige Bluesinstrumente für jedes Alter",
        seoTitle: "Günstige Bluesinstrumente für Jung und Alt",
        description:
          "So startest du mit Blues, ohne viel auszugeben: drei ganze Budgets, was du bei gebrauchten Instrumenten prüfst und was zu Zwölfjährigen und steifen Fingern passt.",
      },
      pl: {
        title: "Niedrogie instrumenty bluesowe w każdym wieku",
        seoTitle: "Niedrogie instrumenty bluesowe dla każdego",
        description:
          "Jak zacząć grać bluesa bez dużych wydatków: trzy całe budżety, co sprawdzić w używanym instrumencie i co pasuje dwunastolatkom oraz sztywnym palcom.",
      },
    },
  },
  "first-12-weeks": {
    path: "/learn/play/first-12-weeks",
    group: "play",
    image: IMG.vinyl,
    text: {
      en: {
        title: "Your first 12 weeks of blues",
        seoTitle: "Learn Blues Guitar or Harmonica: 12-Week Plan",
        description:
          "A week-by-week plan for blues guitar or harmonica, 15 minutes a day. It follows our free lessons, with a tuner, a 12-bar counter and fixes for what goes wrong.",
      },
      no: {
        title: "Dine første 12 uker med blues",
        seoTitle: "Lær bluesgitar eller munnspill: plan for 12 uker",
        description:
          "En plan uke for uke for bluesgitar eller munnspill, 15 minutter om dagen. Den følger de gratis leksjonene våre, med stemmetoner, taktteller og hjelp når det butter.",
      },
      sv: {
        title: "Dina första 12 veckor med blues",
        seoTitle: "Lär dig bluesgitarr eller munspel: 12 veckor",
        description:
          "En plan vecka för vecka för bluesgitarr eller munspel, 15 minuter om dagen. Den följer våra gratislektioner, med stämtoner, takträknare och hjälp när det kärvar.",
      },
      de: {
        title: "Deine ersten 12 Wochen Blues",
        seoTitle: "Bluesgitarre oder Harp lernen: 12-Wochen-Plan",
        description:
          "Ein Plan Woche für Woche für Bluesgitarre oder Mundharmonika, 15 Minuten am Tag. Er folgt unseren kostenlosen Lektionen, mit Stimmtönen, Taktzähler und Hilfe.",
      },
      pl: {
        title: "Twoje pierwsze 12 tygodni z bluesem",
        seoTitle: "Nauka gitary bluesowej i harmonijki: 12 tygodni",
        description:
          "Plan tydzień po tygodniu na gitarę bluesową albo harmonijkę, 15 minut dziennie. Idzie za naszymi darmowymi lekcjami, ze stroikiem, licznikiem taktów i pomocą.",
      },
    },
  },
  "how-to-play-slow-blues": {
    path: "/learn/play/how-to-play-slow-blues",
    group: "play",
    image: IMG.bbKing,
    text: {
      en: {
        title: "How to play slow blues",
        seoTitle: "How to Play Slow Blues: Timing, Feel and Space",
        description:
          "Slow blues looks easy and is not. How to count 12/8, stay in the pocket, bend a note in tune, answer your own phrases and leave room, on guitar or harmonica.",
      },
      no: {
        title: "Slik spiller du slow blues",
        seoTitle: "Slik spiller du slow blues: timing, feeling og rom",
        description:
          "Slow blues ser lett ut, og er det ikke. Slik teller du 12/8, holder igjen, bender en tone rent, svarer deg selv og gir musikken rom, på gitar eller munnspill.",
      },
      sv: {
        title: "Så spelar du slow blues",
        seoTitle: "Så spelar du slow blues: timing, feeling och rum",
        description:
          "Slow blues ser lätt ut och är det inte. Så räknar du 12/8, håller igen, bendar en ton rent, svarar dig själv och ger musiken rum, på gitarr eller munspel.",
      },
      de: {
        title: "So spielst du Slow Blues",
        seoTitle: "Slow Blues spielen: Timing, Feeling und Raum",
        description:
          "Slow Blues sieht leicht aus und ist es nicht. So zählst du 12/8, lässt dir Zeit, ziehst Töne sauber, gibst dir selbst Antwort und lässt Raum, mit Gitarre oder Harp.",
      },
      pl: {
        title: "Jak grać slow blues",
        seoTitle: "Jak grać slow blues: timing, feeling i cisza",
        description:
          "Slow blues wygląda na łatwy, a wcale taki nie jest. Jak liczyć 12/8, nie spieszyć się, czysto bendować, odpowiadać samemu sobie i zostawiać miejsce.",
      },
    },
  },
  "start-blues-at-any-age": {
    path: "/learn/play/start-blues-at-any-age",
    group: "play",
    image: IMG.road,
    text: {
      en: {
        title: "Start playing blues at 12, 45 or 80",
        seoTitle: "Start Blues Late in Life, or at 12: It Works",
        description:
          "Too old, too young, no talent? Honest time frames, tips for teens and for stiff fingers, and true stories of blues players who started early and very late.",
      },
      no: {
        title: "Begynn med blues som 12-, 45- eller 80-åring",
        seoTitle: "Begynne med blues sent i livet, eller som 12-åring",
        description:
          "For gammel, for ung, ikke noe talent? Ærlige tidsrammer, tips for unge og for stive fingre, og sanne historier om bluesfolk som begynte tidlig og svært sent.",
      },
      sv: {
        title: "Börja med blues när du är 12, 45 eller 80",
        seoTitle: "Börja med blues sent i livet, eller vid 12",
        description:
          "För gammal, för ung, ingen talang? Ärliga tidsramar, tips för unga och för stela fingrar, och sanna historier om bluesfolk som började tidigt och väldigt sent.",
      },
      de: {
        title: "Mit Blues anfangen, mit 12, 45 oder 80",
        seoTitle: "Mit Blues anfangen: spät im Leben oder mit 12",
        description:
          "Zu alt, zu jung, kein Talent? Ehrliche Zeiträume, Tipps für junge Leute und steife Finger, und wahre Geschichten von Bluesleuten, die früh oder sehr spät anfingen.",
      },
      pl: {
        title: "Zacznij grać bluesa w wieku 12, 45 albo 80 lat",
        seoTitle: "Zacznij grać bluesa w każdym wieku",
        description:
          "Za późno, za wcześnie, bez talentu? Uczciwe terminy, rady dla młodych i dla sztywnych palców oraz prawdziwe historie ludzi, którzy zaczęli wcześnie i bardzo późno.",
      },
    },
  },
  "playing-blues-together": {
    path: "/learn/play/playing-blues-together",
    group: "play",
    image: IMG.crowd,
    text: {
      en: {
        title: "Playing blues together",
        seoTitle: "Playing Blues Together: Jams and Backing Tracks",
        description:
          "How to practise with backing tracks, play with one friend, and join your first blues jam without fear: what to say, when to play, and when to leave space.",
      },
      no: {
        title: "Spille blues sammen",
        seoTitle: "Spille blues sammen: jam og backing tracks",
        description:
          "Slik øver du med backing tracks, spiller med én venn og blir med på din første bluesjam uten å grue deg: hva du sier, når du spiller, og når du lar være.",
      },
      sv: {
        title: "Spela blues tillsammans",
        seoTitle: "Spela blues tillsammans: jam och backing tracks",
        description:
          "Så övar du med backing tracks, spelar med en vän och är med på ditt första bluesjam utan att gruva dig: vad du säger, när du spelar, och när du låter bli.",
      },
      de: {
        title: "Zusammen Blues spielen",
        seoTitle: "Zusammen Blues spielen: Jams und Backing Tracks",
        description:
          "So übst du mit Backing Tracks, spielst zu zweit und gehst ohne Bammel auf deine erste Bluesjam: was du sagst, wann du spielst und wann du es lieber lässt.",
      },
      pl: {
        title: "Wspólne granie bluesa",
        seoTitle: "Wspólne granie bluesa: jamy i podkłady",
        description:
          "Jak ćwiczyć z podkładem, grać we dwoje i bez strachu wejść na swój pierwszy bluesowy jam: co powiedzieć, kiedy grać, a kiedy zostawić miejsce innym.",
      },
    },
  },
  "start-a-blues-band": {
    path: "/learn/play/start-a-blues-band",
    group: "play",
    image: IMG.stage,
    text: {
      en: {
        title: "How to start a blues band",
        seoTitle: "How to Start a Blues Band: Teens and Adults",
        description:
          "Find the people, pick ten songs, book a room and play your first gig. A practical guide to starting a blues band, with a gear list and tips for teens and adults.",
      },
      no: {
        title: "Slik starter du et bluesband",
        seoTitle: "Slik starter du et bluesband: unge og voksne",
        description:
          "Finn folkene, velg ti låter, skaff et øvelokale og spill den første konserten. En praktisk guide til å starte bluesband, med utstyrsliste og tips for unge og voksne.",
      },
      sv: {
        title: "Så startar du ett bluesband",
        seoTitle: "Så startar du ett bluesband: unga och vuxna",
        description:
          "Hitta folket, välj tio låtar, fixa en replokal och gör första spelningen. En praktisk guide till att starta bluesband, med utrustningslista och tips för alla åldrar.",
      },
      de: {
        title: "So gründest du eine Bluesband",
        seoTitle: "Bluesband gründen: für Junge und Erwachsene",
        description:
          "Leute finden, zehn Songs aussuchen, Proberaum besorgen und zum ersten Mal auftreten. Ein praktischer Guide zur eigenen Bluesband, mit Equipmentliste und Tipps.",
      },
      pl: {
        title: "Jak założyć zespół bluesowy",
        seoTitle: "Jak założyć zespół bluesowy: młodzi i dorośli",
        description:
          "Znajdź ludzi, wybierz dziesięć numerów, załatw salę prób i zagraj pierwszy koncert. Praktyczny poradnik zakładania zespołu bluesowego, z listą sprzętu i radami.",
      },
    },
  },
  "blues-bass": {
    path: "/learn/play/blues-bass",
    group: "play",
    image: learnPhotoSrc("precision-bass"),
    photo: "precision-bass",
    text: {
      en: {
        title: "Learn blues bass",
        seoTitle: "Learn Blues Bass: Electric and Upright, Step by Step",
        description:
          "Learn blues bass from zero, on electric or upright: tuning, muting, root notes through the 12-bar, shuffle, walking bass and slow blues. Free, with a 4-week plan.",
      },
      no: {
        title: "Lær å spille bluesbass",
        seoTitle: "Lær bluesbass: el-bass og ståbass steg for steg",
        description:
          "Lær bluesbass fra null, på el-bass eller ståbass: stemming, demping, grunntoner gjennom 12-bar, shuffle, walking bass og slow blues. Gratis, med plan for fire uker.",
      },
      sv: {
        title: "Lär dig spela bluesbas",
        seoTitle: "Lär dig bluesbas: elbas och ståbas steg för steg",
        description:
          "Lär dig bluesbas från noll, på elbas eller ståbas: stämning, dämpning, grundtoner genom 12-bar, shuffle, walking bass och slow blues. Gratis, med plan för fyra veckor.",
      },
      de: {
        title: "Bluesbass lernen",
        seoTitle: "Bluesbass lernen: E-Bass und Kontrabass Schritt für Schritt",
        description:
          "Bluesbass von null an, auf E-Bass oder Kontrabass: stimmen, dämpfen, Grundtöne durch die 12-Bar, Shuffle, Walking Bass und Slow Blues. Gratis, mit Vier-Wochen-Plan.",
      },
      pl: {
        title: "Naucz się bluesowego basu",
        seoTitle: "Bluesowy bas od zera: gitara basowa i kontrabas",
        description:
          "Naucz się bluesowego basu od zera, na gitarze basowej lub kontrabasie: strojenie, tłumienie, prymy w 12-bar, shuffle, walking bass i slow blues. Plan na cztery tygodnie.",
      },
    },
  },
  "blues-drums": {
    path: "/learn/play/blues-drums",
    group: "play",
    image: learnPhotoSrc("simon-lundin-drums"),
    photo: "simon-lundin-drums",
    text: {
      en: {
        title: "Learn blues drums",
        seoTitle: "Learn Blues Drums: Shuffle, Slow Blues and Brushes",
        description:
          "Learn blues drums from the very first bar: how to sit, the shuffle, slow blues in 12/8, brushes, short fills and clean endings. Free, with a four-week plan.",
      },
      no: {
        title: "Lær å spille bluestrommer",
        seoTitle: "Lær bluestrommer: shuffle, slow blues og visper",
        description:
          "Lær bluestrommer fra aller første takt: slik sitter du, shuffle, slow blues i 12/8, visper, små fills og rene slutter. Gratis, med plan for fire uker.",
      },
      sv: {
        title: "Lär dig spela bluestrummor",
        seoTitle: "Lär dig bluestrummor: shuffle, slow blues och vispar",
        description:
          "Lär dig bluestrummor från allra första takten: så sitter du, shuffle, slow blues i 12/8, vispar, små fills och rena slut. Gratis, med plan för fyra veckor.",
      },
      de: {
        title: "Bluesschlagzeug lernen",
        seoTitle: "Bluesschlagzeug lernen: Shuffle, Slow Blues und Besen",
        description:
          "Bluesschlagzeug vom ersten Takt an: richtig sitzen, Shuffle, Slow Blues in 12/8, Besen, kurze Fills und saubere Schlüsse. Kostenlos, mit Plan für vier Wochen.",
      },
      pl: {
        title: "Naucz się bluesowej perkusji",
        seoTitle: "Bluesowa perkusja od zera: shuffle, slow blues, miotełki",
        description:
          "Bluesowa perkusja od pierwszego taktu: jak siedzieć, shuffle, slow blues w 12/8, miotełki, krótkie przejścia i czyste zakończenia. Za darmo, z planem na cztery tygodnie.",
      },
    },
  },
  "blues-piano-and-organ": {
    path: "/learn/play/blues-piano-and-organ",
    group: "play",
    image: learnPhotoSrc("pinetop-perkins"),
    photo: "pinetop-perkins",
    text: {
      en: {
        title: "Learn blues piano and organ",
        seoTitle: "Learn Blues Piano and Organ: Boogie, Chords, Drawbars",
        description:
          "Learn blues piano, keyboard and Hammond organ from zero: small chords, boogie in the left hand, blues licks, slow blues, drawbars and playing in a band. Free.",
      },
      no: {
        title: "Lær bluespiano og orgel",
        seoTitle: "Lær bluespiano og orgel: boogie, akkorder, drawbars",
        description:
          "Lær bluespiano, keyboard og Hammondorgel fra null: små akkorder, boogie i venstre hånd, blueslicks, slow blues, drawbars og samspill i band. Gratis.",
      },
      sv: {
        title: "Lär dig bluespiano och orgel",
        seoTitle: "Lär dig bluespiano och orgel: boogie, ackord, drawbars",
        description:
          "Lär dig bluespiano, keyboard och Hammondorgel från noll: små ackord, boogie i vänsterhanden, blueslicks, slow blues, drawbars och samspel i band. Gratis.",
      },
      de: {
        title: "Bluespiano und Orgel lernen",
        seoTitle: "Bluespiano und Orgel lernen: Boogie, Akkorde, Drawbars",
        description:
          "Bluespiano, Keyboard und Hammondorgel von null an: kleine Akkorde, Boogie in der linken Hand, Blueslicks, Slow Blues, Drawbars und Spielen in der Band. Gratis.",
      },
      pl: {
        title: "Naucz się bluesowego pianina i organów",
        seoTitle: "Bluesowe pianino i organy: boogie, akordy, drawbary",
        description:
          "Bluesowe pianino, keyboard i organy Hammonda od zera: małe akordy, boogie w lewej ręce, zagrywki, slow blues, drawbary i granie w zespole. Za darmo.",
      },
    },
  },
  "blues-bass-and-amp-guide": {
    path: "/learn/instruments/blues-bass-and-amp-guide",
    group: "instruments",
    image: learnPhotoSrc("bass-headstock"),
    photo: "bass-headstock",
    text: {
      en: {
        title: "Blues bass and bass amps",
        seoTitle: "Best Bass and Amp for Blues: Buying and Setup Guide",
        description:
          "Which bass for the blues, electric or upright? Strings, setup, action, bass amps by the watt and amp settings, with picks at three price levels. For any age.",
      },
      no: {
        title: "Bass og bassforsterker til blues",
        seoTitle: "Beste bass og forsterker til blues: kjøp og innstilling",
        description:
          "Hvilken bass til blues, elektrisk eller ståbass? Strenger, justering, strengehøyde, bassforsterkere og innstillinger, med forslag i tre prisklasser. For alle aldre.",
      },
      sv: {
        title: "Bas och basförstärkare för blues",
        seoTitle: "Bästa basen och förstärkaren för blues: köpguide",
        description:
          "Vilken bas till blues, elbas eller ståbas? Strängar, justering, stränghöjd, basförstärkare och inställningar, med förslag i tre prisklasser. För alla åldrar.",
      },
      de: {
        title: "Bass und Bassverstärker für Blues",
        seoTitle: "Bester Bass und Verstärker für Blues: Kaufratgeber",
        description:
          "Welcher Bass für den Blues, E-Bass oder Kontrabass? Saiten, Einstellung, Saitenlage, Bassverstärker und Reglerstellungen, mit Tipps in drei Preisklassen.",
      },
      pl: {
        title: "Bas i wzmacniacz basowy do bluesa",
        seoTitle: "Jaki bas i wzmacniacz do bluesa? Poradnik zakupu",
        description:
          "Jaki bas do bluesa, gitara basowa czy kontrabas? Struny, regulacja, akcja strun, wzmacniacze basowe i ustawienia, z propozycjami w trzech przedziałach cenowych.",
      },
    },
  },
  "blues-drum-kit-guide": {
    path: "/learn/instruments/blues-drum-kit-guide",
    group: "instruments",
    image: learnPhotoSrc("ludwig-kit"),
    photo: "ludwig-kit",
    text: {
      en: {
        title: "Blues drum kit: buying and tuning",
        seoTitle: "Best Drum Kit for Blues: Buying, Tuning and Setup",
        description:
          "Which drums do you need for the blues? Acoustic or electronic, sizes, heads, cymbals, tuning step by step and quiet practice, with picks at three price levels.",
      },
      no: {
        title: "Trommesett til blues: kjøp og stemming",
        seoTitle: "Beste trommesett til blues: kjøp, stemming og oppsett",
        description:
          "Hvilke trommer trenger du til blues? Akustisk eller elektronisk, størrelser, skinn, cymbaler, stemming steg for steg og stille øving, med tre prisklasser.",
      },
      sv: {
        title: "Trumset för blues: köp och stämning",
        seoTitle: "Bästa trumsetet för blues: köp, stämning och uppställning",
        description:
          "Vilka trummor behöver du till blues? Akustiskt eller elektroniskt, storlekar, skinn, cymbaler, stämning steg för steg och tyst övning, med tre prisklasser.",
      },
      de: {
        title: "Schlagzeug für Blues: kaufen und stimmen",
        seoTitle: "Bestes Schlagzeug für Blues: kaufen, stimmen, aufbauen",
        description:
          "Welche Trommeln brauchst du für Blues? Akustisch oder elektronisch, Größen, Felle, Becken, Stimmen Schritt für Schritt und leises Üben, mit drei Preisklassen.",
      },
      pl: {
        title: "Perkusja do bluesa: zakup i strojenie",
        seoTitle: "Jaka perkusja do bluesa? Zakup, strojenie, ustawienie",
        description:
          "Jakie bębny do bluesa? Akustyczne czy elektroniczne, rozmiary, naciągi, talerze, strojenie krok po kroku i ciche ćwiczenie, z propozycjami w trzech cenach.",
      },
    },
  },
  "blues-piano-organ-keyboard-guide": {
    path: "/learn/instruments/blues-piano-organ-keyboard-guide",
    group: "instruments",
    image: learnPhotoSrc("hammond-b3"),
    photo: "hammond-b3",
    text: {
      en: {
        title: "Piano, organ and keyboard for blues",
        seoTitle: "Best Keyboard, Piano or Organ for Blues: Buying Guide",
        description:
          "Digital piano, stage piano, clonewheel organ or an old upright? What to buy for the blues, how to set it up and amplify it, with picks at three price levels.",
      },
      no: {
        title: "Piano, orgel og keyboard til blues",
        seoTitle: "Beste keyboard, piano eller orgel til blues: kjøpeguide",
        description:
          "Digitalpiano, scenepiano, orgel med drawbars eller et gammelt piano? Hva du bør kjøpe til blues, innstillinger og forsterker, med forslag i tre prisklasser.",
      },
      sv: {
        title: "Piano, orgel och keyboard för blues",
        seoTitle: "Bästa keyboard, piano eller orgel för blues: köpguide",
        description:
          "Digitalpiano, scenpiano, orgel med drawbars eller ett gammalt piano? Vad du bör köpa till blues, inställningar och förstärkare, med förslag i tre prisklasser.",
      },
      de: {
        title: "Piano, Orgel und Keyboard für Blues",
        seoTitle: "Bestes Keyboard, Piano oder Orgel für Blues: Ratgeber",
        description:
          "Digitalpiano, Stagepiano, Orgel mit Drawbars oder altes Klavier? Was du für den Blues kaufen solltest, Einstellungen und Verstärker, mit drei Preisklassen.",
      },
      pl: {
        title: "Pianino, organy i keyboard do bluesa",
        seoTitle: "Jaki keyboard, pianino lub organy do bluesa? Poradnik",
        description:
          "Pianino cyfrowe, stage piano, organy z drawbarami czy stare pianino? Co kupić do bluesa, jak to ustawić i nagłośnić, z propozycjami w trzech cenach.",
      },
    },
  },
  "blues-band-stage-setup": {
    path: "/learn/instruments/blues-band-stage-setup",
    group: "instruments",
    image: learnPhotoSrc("blues-band-stage"),
    photo: "blues-band-stage",
    text: {
      en: {
        title: "Blues band on stage: setup, cables and gear",
        seoTitle: "Blues Band Stage Setup: Positions, Wiring and Gear",
        description:
          "Who stands where, which cable goes where, monitors without the howl and a ten-minute sound check. Plus music stands, iPad holders and pedals for the band.",
      },
      no: {
        title: "Bluesband på scenen: oppsett, kabler og utstyr",
        seoTitle: "Sceneoppsett for bluesband: plassering, kabler, utstyr",
        description:
          "Hvem står hvor, hvilken kabel går hvor, monitorer uten hyl og lydprøve på ti minutter. Pluss notestativ, iPad-holder og pedaler som hjelper bandet.",
      },
      sv: {
        title: "Bluesband på scen: uppställning, kablar och prylar",
        seoTitle: "Scenuppställning för bluesband: platser, kablar, prylar",
        description:
          "Vem står var, vilken kabel går vart, monitorer utan tjut och soundcheck på tio minuter. Plus notställ, iPad-hållare och pedaler som hjälper bandet.",
      },
      de: {
        title: "Bluesband auf der Bühne: Aufbau, Kabel, Technik",
        seoTitle: "Bühnenaufbau für die Bluesband: Plätze, Kabel, Technik",
        description:
          "Wer steht wo, welches Kabel geht wohin, Monitore ohne Pfeifen und Soundcheck in zehn Minuten. Dazu Notenständer, iPad-Halter und Pedale für die Band.",
      },
      pl: {
        title: "Zespół bluesowy na scenie: ustawienie, kable, sprzęt",
        seoTitle: "Ustawienie zespołu bluesowego na scenie: kable i sprzęt",
        description:
          "Kto gdzie stoi, który kabel dokąd idzie, odsłuchy bez pisku i próba dźwięku w dziesięć minut. Do tego pulpity, uchwyty na iPada i pedały dla zespołu.",
      },
    },
  },
} satisfies Record<string, LearnGuideMeta>;

export type LearnGuideId = keyof typeof LEARN_GUIDES;

export const LEARN_GUIDE_IDS = Object.keys(LEARN_GUIDES) as LearnGuideId[];

/** The guide at /learn/<group>/<slug>, or undefined. */
export function findLearnGuide(
  group: LearnGuideMeta["group"],
  slug: string,
): LearnGuideId | undefined {
  return LEARN_GUIDE_IDS.find((id) => LEARN_GUIDES[id].path === `/learn/${group}/${slug}`);
}

export const learnGuideText = (id: LearnGuideId, locale: ArtistLocale) =>
  LEARN_GUIDES[id].text[locale];

export const learnGuidePath = (id: LearnGuideId, locale: ArtistLocale) =>
  localizedPath(LEARN_GUIDES[id].path, locale)!;
