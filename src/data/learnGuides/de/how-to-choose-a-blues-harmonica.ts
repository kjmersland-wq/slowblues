import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Du brauchst eine diatonische Mundharmonika mit zehn Löchern in einer Durtonart, dicht und von einer bekannten Marke. Sie gehört zu den günstigsten richtigen Instrumenten, die es gibt, und ist die gleiche Art Instrument, die auch die Großen spielten. Knifflig ist nur eine Frage: die Tonart.",
  sections: [
    {
      heading: "Die kurze Antwort",
      blocks: [
        "Kauf eine [Hohner Special 20 in A](gear:hohner-special-20-a), wenn du [unserem kostenlosen Harpkurs](/learn/play/harmonica) folgen willst, der auf einer A-Harp gespielt wird. Kauf [dieselbe in C](gear:hohner-special-20-c), wenn du andere Lektionen nutzen willst, denn die meisten sind für C gemacht. Früher oder später hast du sowieso beide.",
      ],
    },
    {
      heading: "Welche Art Mundharmonika?",
      blocks: [
        {
          list: [
            "**Diatonisch, zehn Löcher, „Richter“-Stimmung.** Das ist die Blues Harp. Die kaufst du.",
            "**Tremolo.** Zwei Stimmzungen pro Ton ergeben einen schwebenden Volksliedklang. Schön, aber richtig benden kann man darauf nicht.",
            "**Chromatisch.** Die mit dem Knopf an der Seite. [Little Walter](artist:little-walter) spielte sie auch, aber als Zweitinstrument.",
            "**Mini- und Spielzeugharps.** Machen Spaß am Schlüsselbund.",
          ],
        },
        "Hohner baut die Marine Band seit 1896. Du hörst sie auf unzähligen alten Bluesplatten, von [Sonny Boy Williamson II](artist:sonny-boy-williamson-ii) über [Big Walter Horton](artist:big-walter-horton) bis [Jimmy Reed](artist:jimmy-reed).",
      ],
    },
    {
      heading: "Warum Bluesleute die „falsche“ Tonart nehmen",
      blocks: [
        "Eine C-Harp ist für Melodien in C gebaut. Bluesleute spielen damit in G. Das heißt Cross Harp oder zweite Position. Dann kommen die starken Töne beim Einatmen, und genau die kannst du ziehen, bis sie klingen wie eine Stimme.",
        "Die Regel: Zähl von der Tonart der Harp fünf Buchstaben hoch, sie selbst ist Nummer eins. C, D, E, F, G. Oder schau einfach in die Tabelle. Dort steht Bb so, wie es auf den Harps aufgedruckt ist. In deutschen Notenbüchern heißt der Ton B.",
        {
          table: {
            columns: ["Die Band spielt in", "Du nimmst eine Harp in"],
            rows: [
              ["E", "A"],
              ["A", "D"],
              ["G", "C"],
              ["D", "G"],
              ["C", "F"],
              ["F", "Bb"],
              ["Bb", "Eb"],
            ],
          },
        },
        "Gitarristen lieben E und A. Willst du mit einem Gitarristen spielen, sind die ersten beiden Harps also A und D. Danach kommen C und G.",
        "Probier es hier. Das ist eine A-Harp: Wähl „ziehen“ und tipp auf Loch 1 bis 4, dann hörst du den Heimatakkord für Blues in E.",
        { tool: "harp" },
      ],
    },
    {
      heading: "Unsere Auswahl in drei Preisklassen",
      blocks: [
        {
          gear: [
            {
              id: "hohner-special-20-a",
              text: "Ein Kunststoffkamm, der nie quillt, runde Kanten und dicht genug für dein erstes Bending. Viele bleiben für immer dabei.",
            },
            {
              id: "seydel-session-steel",
              text: "Stahlzungen, die etwas aushalten. Der Link führt zu C, es gibt sie aber in allen üblichen Tonarten.",
            },
            {
              id: "hohner-crossover-a",
              text: "Bambuskamm und Schrauben statt Nägel, du kannst sie also öffnen, putzen und reparieren.",
            },
          ],
        },
        "Die [Lee Oskar](gear:lee-oskar-c) ist auch eine gute Freundin, und wenn die Stimmplatten durch sind, kaufst du einfach neue.",
        "Und die aus dem Spielzeugregal? Sie macht Töne, und ein Kind kann riesigen Spaß damit haben. Aber sie ist undicht, und auf einer undichten Harp geht kein Bending. Hast du es wochenlang versucht und nichts passiert, liegt es gut möglich an der Harp.",
      ],
    },
    {
      heading: "Bevor du dir selbst die Schuld gibst",
      blocks: [
        {
          list: [
            "**Loch 2 gezogen klingt tot oder quietscht.** Das haben fast alle in den ersten Wochen. Mach den Hals weit wie beim Gähnen und atme sanft, wie durch einen Strohhalm.",
            "**Mehrere Töne auf einmal.** Mach die Öffnung der Lippen kleiner und kipp die Harp hinten ein wenig nach oben.",
            "**Die Wangen tun weh.** Du hältst zu fest. Lass die Schultern fallen und mach Pause.",
            "**Dir wird schwindlig.** Du atmest zu viel. Mach eine Pause, setz dich und spiel leiser. Hast du etwas an Lunge oder Herz, frag erst deinen Arzt und geh es ruhig an.",
          ],
        },
      ],
    },
    {
      heading: "Pflege",
      blocks: [
        {
          list: [
            "Spül vor dem Spielen den Mund aus. Zucker und Krümel sind der Tod der Stimmzungen.",
            "Klopf danach die Spucke in die Handfläche, Löcher nach unten, und lass die Harp trocknen, bevor du das Etui schließt.",
            "Verleih sie nicht, ohne sie zu putzen. Sie war in deinem Mund.",
            "Eine Harp nutzt sich ab. Wenn ein Ton zu tief wird und zu tief bleibt, hat sie dir gute Dienste geleistet.",
          ],
        },
        "Mundharmonikas sind das Einzige, das wir nicht gebraucht empfehlen.",
      ],
    },
  ],
  faq: [
    {
      q: "Welche Tonart soll ich als Anfänger kaufen?",
      a: "C, wenn du Lektionen im Netz folgst, denn die meisten benutzen C. A, wenn du unserem Kurs bei SlowBlues folgst oder mit einem Gitarristen in E spielst.",
    },
    {
      q: "Ist eine Blues Harp dasselbe wie eine Mundharmonika?",
      a: "Blues Harp ist der Spitzname für die diatonische Mundharmonika mit zehn Löchern. Es ist auch ein Modellname von Hohner. Jede gute diatonische mit zehn Löchern tut es.",
    },
    {
      q: "Wie lange dauert es, Bending zu lernen?",
      a: "Von ein paar Tagen bis zu ein paar Monaten. Bei den meisten dauert es einige Wochen, bis es überhaupt passiert, und länger, bis es mit Absicht passiert.",
    },
    {
      q: "Kann ich mit Zahnprothese oder Zahnspange Harp spielen?",
      a: "Viele tun das. Fang sanft an, nimm eine Harp mit glatten Kanten und spiel in kurzen Runden. Tut etwas weh, hör auf und frag in der Zahnarztpraxis nach.",
    },
  ],
};

export default body;
