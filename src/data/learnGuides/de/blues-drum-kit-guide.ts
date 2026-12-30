import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Ein Bluesset ist klein, warm und leicht zu tragen. Hier steht, was du kaufen solltest, wie du es auf deinen Körper einstellst und wie du die Trommeln stimmst, damit sie singen statt poltern.",
  sections: [
    {
      id: "choose",
      heading: "Akustisch oder elektronisch?",
      blocks: [
        {
          table: {
            columns: ["", "Akustisch", "Elektronisch"],
            rows: [
              ["Klang", "Lebendig, aber immer laut", "Kopfhörer, und Ruhe im Haus"],
              ["Platz", "Zwei mal zwei Meter", "Eine Ecke"],
              ["Gefühl", "Echte Felle und Becken", "Mesh-Felle kommen nah heran, Gummibecken nicht ganz"],
              ["Band", "Bereit für die Bühne", "Braucht PA oder Verstärker"],
              ["Nebenan", "Muss man Blues mögen", "Man merkt nur das Treten im Boden"],
            ],
          },
        },
        "In einer Wohnung: elektronisch zu Hause, akustisch im Proberaum. In vielen Räumen steht schon ein Set.",
      ],
    },
    {
      id: "parts",
      heading: "Was brauchst du für Blues?",
      blocks: [
        { photo: "ludwig-kit", caption: "Vier Trommeln und ein paar Becken. Mehr brauchst du nicht. Beachte den Teppich darunter und das Kissen in der Bassdrum." },
        {
          list: [
            "**Bassdrum:** 18 bis 22 Zoll. Klein gibt ein warmes „Bumm“, groß mehr Druck.",
            "**Snare:** 14 Zoll. Die wichtigste Trommel, die du besitzt.",
            "**Ein Tom und ein Standtom:** 12 und 14 oder 16 Zoll.",
            "**Hi-Hat:** 14 Zoll, lieber dünn und dunkel als hell und scharf.",
            "**Ride:** 20 bis 22 Zoll. Hier wohnt der Shuffle.",
            "**Hocker, zwei Ständer, Pedal.** Am Hocker solltest du als Einzigem nie sparen.",
          ],
        },
      ],
    },
    {
      id: "kits",
      heading: "Das Set wählen",
      blocks: [
        "Zu Hause, mit Kopfhörern:",
        {
          gear: [
            { id: "visiondrum-kit", text: "Mesh-Felle, die unter dem Stick nachgeben. Ein gutes erstes Jahr für wenig Geld." },
            { id: "roland-td-02k", text: "Leise und solide. Du übst mit Metronom und deinen eigenen Songs im Ohr." },
          ],
        },
        "Akustisch:",
        {
          gear: [
            { id: "bdk-20-drum-kit", text: "Komplett mit Becken und Hocker. Gut für den Proberaum. Tausch zuerst die Becken." },
            { id: "ludwig-breakbeats", text: "Kleine Trommeln mit großem Klang, gemacht für enge Bühnen und kleine Autos. Becken kommen extra." },
            { id: "gretsch-catalina-jazz", text: "Runder, altmodischer Ton, der perfekt zum Slow Blues passt. Ständer und Becken kommen extra." },
          ],
        },
      ],
    },
    {
      id: "snare",
      heading: "Snare und Becken",
      blocks: [
        "Bei einem einfachen Set ist Geld hier am besten angelegt. Eine gute Snare und ein gutes Ride lassen alles andere teurer klingen.",
        {
          gear: [
            { id: "ludwig-supralite", text: "Stahl, 14 x 6,5 Zoll. Spricht schnell an und verträgt harte Arbeit." },
            { id: "ludwig-supraphonic", text: "Die Snare, die du auf unzähligen Platten gehört hast. Ein Kauf fürs Leben." },
          ],
        },
        "Becken:",
        {
          gear: [
            { id: "meinl-hcs-set", text: "Hi-Hat und Crash-Ride zusammen. Ein ehrlicher Anfang." },
            { id: "zildjian-planet-z-set", text: "Ein ganzer Satz und ein klarer Schritt über das hinaus, was billigen Sets beiliegt." },
            { id: "zildjian-k-sweet-ride", text: "21 Zoll, dunkel und klar. Spiel zehn Minuten Shuffle darauf, dann verstehst du den Preis." },
          ],
        },
      ],
    },
    {
      id: "setup",
      heading: "Das Set auf deinen Körper einstellen",
      blocks: [
        { figure: "drum-kit" },
        "Fang beim Hocker an und bau das Set um dich herum. Nie umgekehrt.",
        {
          steps: [
            { title: "Der Hocker", text: "Die Oberschenkel zeigen leicht nach unten. Stell die Füße dort ab, wo sie von selbst landen." },
            { title: "Die Pedale", text: "Rück Bassdrum und Hi-Hat zu den Füßen, nicht die Füße zu den Pedalen." },
            { title: "Die Snare", text: "Zwischen den Knien, etwa fünf Zentimeter über dem Oberschenkel. Sie darf sich leicht zu dir neigen." },
            { title: "Die Hi-Hat", text: "So hoch, dass die linke Hand unter dem rechten Arm frei auf die Snare schlagen kann." },
            { title: "Die Toms", text: "Leicht zu dir geneigt. Steile Toms bringen harte Schläge und kaputte Felle." },
            { title: "Das Ride", text: "So nah, dass der Ellbogen beim Spielen hängt. Schmerzt die Schulter, steht es zu weit weg." },
            { title: "Der Teppich", text: "Leg einen Teppich darunter und markier mit Klebeband, wo alles steht. Beim nächsten Mal bist du in fünf Minuten fertig." },
          ],
        },
        "Für Linkshänder: alles spiegeln.",
      ],
    },
    {
      id: "tuning",
      heading: "Die Trommeln stimmen",
      blocks: [
        "Trommeln werden gestimmt, genau wie Gitarren. Du brauchst einen Stimmschlüssel und zehn ruhige Minuten pro Trommel.",
        {
          steps: [
            { title: "Fell auflegen", text: "Kante abwischen. Alle Schrauben von Hand so weit drehen, wie es geht." },
            { title: "Über Kreuz arbeiten", text: "Eine Vierteldrehung an einer Schraube, dann an der gegenüber. Weiter, bis die Falten weg sind." },
            { title: "An jeder Schraube klopfen", text: "Ein paar Zentimeter vom Rand. Überall derselbe Ton. Die tiefe Stelle nachziehen." },
            { title: "Das untere Fell", text: "Bei den Toms etwa derselbe Ton wie oben. Bei der Snare etwas höher." },
            { title: "Aus der Entfernung hören", text: "Vom Hocker aus hörst du vor allem Klick. Lass jemand anderen schlagen und geh in den Raum." },
          ],
        },
        "**Die Bassdrum:** spannen, bis die Falten weg sind, dann etwa eine halbe Drehung mehr. Leg ein gerolltes Handtuch leicht an beide Felle. So wird aus Buuumm ein Bumm.",
        "**Der Snareteppich:** so weit spannen, bis er auf leise Schläge antwortet, nicht mehr. Zu fest erstickt er die Trommel.",
        "**Es rasselt, wenn der Bass spielt?** Das tut es bei allen. Lockere die beiden Schrauben neben dem Teppich ein wenig.",
        {
          gear: [
            { id: "remo-ambassador-14", text: "Weißes, raues Fell für die Snare. Das brauchst du, wenn du mit Besen spielen willst." },
          ],
        },
      ],
    },
    {
      id: "damping",
      heading: "Klug dämpfen",
      blocks: [
        "Stimm erst noch einmal, bevor du dämpfst. Muss es doch sein, dann wenig:",
        {
          list: [
            "Ein kleines Stück Gaffa ganz außen auf dem Fell.",
            "Ein Portemonnaie auf der Snare gibt den trockenen Sechzigerklang.",
            "Ein dünnes Geschirrtuch über der ganzen Trommel gibt das ganz alte, dunkle Pochen.",
          ],
        },
      ],
    },
    {
      id: "sticks",
      heading: "Sticks, Besen und was du immer brauchst",
      blocks: [
        {
          gear: [
            { id: "premier-practice-pad", text: "Üben geht überall. Die beste Zeit am Schlagzeug verbringst du vor dem Fernseher." },
            { id: "vic-firth-7a", text: "Dünn und leicht. Freundlich zu Handgelenken und kleinen Bühnen." },
            { id: "vic-firth-heritage-brushes", text: "Besen für Slow Blues und kleine Räume." },
            { id: "drum-throne", text: "Ein Hocker, der nicht wackelt. Dein Rücken dankt es dir in zehn Jahren." },
            { id: "musician-earplugs", text: "Macht leiser, ohne alles zu Brei zu machen. Trag sie jedes Mal." },
          ],
        },
        "Nach amerikanischer Empfehlung sind 8 Stunden bei 85 Dezibel in Ordnung, bei 100 aber nur etwa 15 Minuten. Ein Schlagzeug im kleinen Raum kommt leicht über 100.",
      ],
    },
    {
      id: "stage",
      heading: "Auf einer kleinen Bühne",
      blocks: [
        {
          list: [
            "Frag, ob im Laden ein Schlagzeug steht. Dann bringst du nur Snare, Becken und Hocker mit.",
            "In der Kneipe braucht das Set selten ein Mikrofon. Wenn doch, dann eins vor die Bassdrum.",
            "Spiel nach dem Raum. Dünne Sticks oder Besen sind besser, als dass alle anderen aufdrehen.",
            "Der [Bühnenratgeber](/learn/instruments/blues-band-stage-setup) zeigt, wer wo steht und was wohin gesteckt wird.",
          ],
        },
        "Jetzt wird gespielt. [Bluesschlagzeug lernen](/learn/play/blues-drums) beginnt mit dem allerersten Takt.",
      ],
    },
  ],
  faq: [
    { q: "Wie groß muss ein Schlagzeug für Blues sein?", a: "Vier Trommeln reichen: Bassdrum, Snare, ein Tom und ein Standtom. Mit Hi-Hat und Ride hast du alles. Viele kommen mit drei Trommeln aus." },
    { q: "Wie oft muss ich die Felle wechseln?", a: "Wenn das Fell Dellen hat, in der Mitte die Beschichtung verliert oder sich nicht mehr sauber stimmen lässt. Wer zu Hause übt, wechselt das Snarefell oft einmal im Jahr." },
    { q: "Ist ein E-Drum-Set laut?", a: "In der Luft kaum, aber das Basspedal geht direkt in den Boden. Ein dicker Teppich oder eine Dämmmatte hilft in der Wohnung viel." },
    { q: "Was sollte ich zuerst verbessern?", a: "Die Felle, dann das Ride, dann die Snare. Neue Felle und gutes Stimmen machen ein billiges Set nicht wiederzuerkennen." },
  ],
};

export default body;
