import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Fünfzehn Minuten am Tag, fünf Tage die Woche, zwölf Wochen lang. Dieser Plan führt dich in der richtigen Reihenfolge durch unsere kostenlosen Lektionen und hilft dir, wenn es schief klingt. Am Ende spielst du einem anderen Menschen einen 12-Bar Blues vor.",
  sections: [
    {
      heading: "So funktioniert der Plan",
      blocks: [
        {
          list: [
            "**Drei Minuten:** Spiel dich warm mit etwas, das du schon kannst.",
            "**Acht Minuten:** die Lektion der Woche, langsam.",
            "**Vier Minuten:** Spiel zum Spaß, zu einem Backing Track oder allein.",
          ],
        },
        "Reicht eine Woche nicht, nimm zwei. Der Plan kennt keine Prüfung. Fehlen dir ein paar Tage, fang noch mal mit der Lektion der letzten Woche an und mach weiter. Und nimm dich einmal pro Woche mit dem Handy auf. Du wirst denken, dass sich nichts tut, bis du in Woche sechs noch mal Woche eins hörst.",
        "Bevor es losgeht, brauchst du ein gestimmtes Instrument. Hast du noch keins, lies [Finde dein Bluesinstrument](/learn/instruments).",
      ],
    },
    {
      id: "guitar",
      heading: "Gitarre: Woche für Woche",
      blocks: [
        "Alle Lektionen stehen im [Gitarrenkurs](/learn/play/guitar). Gespielt wird in E, mit den Akkorden E, A und H7. In englischen Büchern und Videos heißt H7 übrigens B7. Es ist derselbe Akkord.",
        {
          unnumbered: true,
          steps: [
            {
              title: "Woche 1: Erst die Ohren, Stimmen & Haltung",
              text: "Zähl zwölf Takte laut zum Track mit, bevor du einen Ton spielst. Dann stimmen, gut hinsetzen und anschlagen. Fertig bist du, wenn alle sechs Saiten sauber klingen.",
            },
            {
              title: "Woche 2: E und A",
              text: "Wechsle zwischen zwei Akkorden. Fertig bist du, wenn du viermal E, A, E schaffst, ohne anzuhalten.",
            },
            {
              title: "Woche 3 und 4: 12 Takte, langsam",
              text: "Jetzt kommt H7 dazu und du spielst die ganze Form. Das ist der große Brocken, darum bekommt er zwei Wochen. Fertig bist du, wenn du alle zwölf Takte gezählt und gespielt hast, ohne dich zu verlaufen.",
            },
            {
              title: "Woche 5: Shuffle",
              text: "Lang, kurz, lang, kurz. Sag es laut beim Spielen. Fertig bist du, wenn es nach einer vollen Minute immer noch federt.",
            },
            {
              title: "Woche 6: Dämpfen & Akzente",
              text: "Lern, einen Akkord zu stoppen. Stille ist der halbe Rhythmus.",
            },
            {
              title: "Woche 7: Hammer-on, und ein Geschmack Slide",
              text: "Zwei Töne aus einem Anschlag. Hast du einen Slide, nimm die Slide-Lektion gleich mit. Wenn nicht, spiel den Shuffle aus Woche 5 mit dem neuen Trick darin.",
            },
            {
              title: "Woche 8: Bending & Vibrato",
              text: "Schieb die Saite, bis der Ton wirklich da ist. Sing ihn zuerst, dann zieh hoch zu dem, was du gesungen hast.",
            },
            {
              title: "Woche 9: Deine ersten Blues-Töne",
              text: "Fünf Töne, die zusammengehören. Spiel sie langsam rauf und runter, und bleib auf dem stehen, der dir gefällt.",
            },
            {
              title: "Woche 10: Ruf, Antwort & Raum",
              text: "Frag mit vier Tönen, warte, antworte mit vier anderen.",
            },
            {
              title: "Woche 11: Deine erste Blues-Phrase",
              text: "Eine Phrase, die dir gehört, über den langsamen 12-Bar.",
            },
            {
              title: "Woche 12: Spiel es jemandem vor",
              text: "Zwei Runden 12-Bar: eine mit Akkorden, eine mit deiner Phrase. Eine Freundin, ein Enkel, notfalls die Katze. Dann hattest du dein erstes Publikum.",
            },
          ],
        },
        "Stimm hier. Die Saiten gehen von tief nach hoch.",
        { tool: "tuner" },
      ],
    },
    {
      id: "harmonica",
      heading: "Mundharmonika: Woche für Woche",
      blocks: [
        "Alle Lektionen stehen im [Harpkurs](/learn/play/harmonica). Er läuft auf einer A-Harp und gibt dir den Blues in E, du kannst also mit jemandem zusammenspielen, der dem Gitarrenplan folgt.",
        {
          unnumbered: true,
          steps: [
            {
              title: "Woche 1: Erst die Ohren, Halten & Dichtsitz",
              text: "Zähl zwölf Takte. Dann nimm die Harp, lass die Lippen locker und atme durch Loch 4. Fertig bist du, wenn ein Ton einen ganzen Atemzug hält.",
            },
            {
              title: "Woche 2: Einzelton vs. Akkord",
              text: "Von drei Löchern auf eins und zurück. Fertig bist du, wenn du selbst bestimmst, was herauskommt.",
            },
            {
              title: "Woche 3: Zweite Position",
              text: "Zieh auf Loch 1 bis 4. Das ist im Blues zu Hause. Bleib da, bis es dir gefällt.",
            },
            {
              title: "Woche 4 und 5: Ein 12-Takt-Riff",
              text: "4 ziehen, 3 ziehen, 2 blasen, 2 ziehen. Langsam und gleichmäßig, bis es langweilig wird.",
            },
            {
              title: "Woche 6: Rhythmische Wiederholung",
              text: "Dasselbe Riff zehnmal, genau gleich, wie ein Zug.",
            },
            {
              title: "Woche 7 und 8: Erster Bend",
              text: "Loch 2, gezogen. Im Mund von „ie“ nach „oh“. Fünf Minuten am Tag, nicht mehr, den Rest der Zeit spielst du das Riff.",
            },
            {
              title: "Woche 9: Bend-Kontrolle & Vibrato",
              text: "Bleib zwei Sekunden da unten. Ist der Bend noch nicht da, gehört ihm diese Woche, und die Kontrolle kommt später.",
            },
            {
              title: "Woche 10: Klang, Attack & Handeffekte",
              text: "Hände auf, Hände zu. Da wohnt das Wah-Wah.",
            },
            {
              title: "Woche 11: Ruf & Antwort",
              text: "Spiel das Riff, warte, und lass das nächste anders enden.",
            },
            {
              title: "Woche 12: Eine Blues-Phrase bauen, für jemanden",
              text: "Dein Riff, ein Bend, ein Takt Pause, über den langsamen 12-Bar. Und jemand, der zuhört.",
            },
          ],
        },
        "Tipp auf die Löcher, dann hörst du, wie sie klingen sollen. Das ist eine A-Harp, dein Zuhause ist markiert.",
        { tool: "harp" },
      ],
    },
    {
      heading: "Zähl mit: 12-Bar in E",
      blocks: [
        "Drück auf Start und zähl laut zu den Klicks. Erst nur zählen. Dann spielst du den Akkord, der aufleuchtet, ein Schlag pro Takt. Mit der Harp ziehst du auf Loch 1 bis 4, wenn E leuchtet, und hast bei den anderen Pause.",
        { tool: "counter" },
        "Wenn das sitzt, nimm echte Musik dazu. Dieser Track ist langsam, in E, und hat alle Zeit der Welt.",
        { tool: "backing" },
      ],
    },
    {
      heading: "Wenn es schief klingt",
      blocks: [
        {
          list: [
            "**Eine Saite schnarrt:** Rück den Finger ganz nah an das Bundstäbchen und schau, ob er sich an die Nachbarsaite lehnt. Fester drücken hilft selten.",
            "**Der Akkordwechsel kommt zu spät:** Sag beim Wechseln die Taktzahl laut. Das Wort zieht die Hand mit.",
            "**Um Takt 7 oder 8 verläufst du dich:** Das tun fast alle. Klatsch die Stelle dreimal ohne Instrument durch.",
            "**Der Shuffle wird platt und gerade:** Sag „bumm-ba, bumm-ba“ und lass das „ba“ spät kommen.",
            "**Das Solo klingt gedrängt:** halb so viele Töne, halb so schnell.",
            "**Die Harp gibt dir mehrere Töne:** Die Lippen sind zu weit offen. Denk ans Pfeifen.",
            "**Die Harp klingt abgewürgt:** Du drückst oder atmest zu stark. Lass den Kiefer fallen und spiel, als ob im Zimmer jemand schläft.",
          ],
        },
      ],
    },
    {
      heading: "Und dann?",
      blocks: [
        "Dreh noch eine Runde. Beim zweiten Mal hörst du, was dir entgangen ist. Tiefer rein geht es mit [So spielst du Slow Blues](/learn/play/how-to-play-slow-blues), oder du suchst dir jemanden und liest [Zusammen Blues spielen](/learn/play/playing-blues-together).",
      ],
    },
  ],
  faq: [
    {
      q: "Wie lange dauert es, Bluesgitarre zu lernen?",
      a: "Bis zu einem einfachen 12-Bar: zwei bis drei Monate mit fünfzehn Minuten an den meisten Tagen. Bis du dich auf einer Jam zu Hause fühlst: oft ein, zwei Jahre. Bis du fertig bist: Das hat noch niemand geschafft.",
    },
    {
      q: "Muss ich Noten lesen können?",
      a: "Nein. Der Blues ging fast immer von Ohr zu Ohr. Es hilft, die Namen der Akkorde zu kennen und bis zwölf zählen zu können.",
    },
    {
      q: "Reichen 15 Minuten am Tag wirklich?",
      a: "Ja, am Anfang schon. Finger und Lippen lernen zwischen den Übungen weiter, während du etwas anderes machst. Jeden Tag fünfzehn Minuten schlagen zwei Stunden am Sonntag.",
    },
  ],
};

export default body;
