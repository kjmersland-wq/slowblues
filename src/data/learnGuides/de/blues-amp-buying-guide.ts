import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Die Hälfte des Bluestons kommt aus der Gitarre und deinen Händen. Der Rest kommt aus der Kiste hinter dir. Hier sind sechs Verstärker für Blues, vom Kleinen auf der Küchentheke bis zum Fender Blues Junior.",
  sections: [
    {
      heading: "Röhre, Transistor oder Modeling?",
      blocks: [
        "Röhren geben nach, wenn du zupackst. Das ist dieses weiche Aufbrechen, das du auf so vielen alten Bluesplatten hörst. Aber Röhren wollen erst ein bisschen arbeiten, bevor sie singen, und Arbeit macht Lärm.",
        {
          table: {
            columns: ["", "Röhre", "Transistor und Modeling"],
            rows: [
              ["Klang", "Warm, antwortet auf die Hand", "Sauber und gleichmäßig, viele Sounds in einer Kiste"],
              ["Leise", "Wacht erst auf, wenn du aufdrehst", "Klingt auch gut, wenn das Haus schläft"],
              ["Kopfhörer", "Oft nicht", "Meistens"],
              ["Gewicht", "Schwer", "Leicht"],
              ["Pflege", "Röhren verschleißen und müssen getauscht werden", "Fast keine"],
            ],
          },
        },
        "Richtig oder falsch gibt es hier nicht. Spielst du meistens, wenn die anderen schon im Bett sind, gewinnt Modeling. Willst du spüren, wie der Ton dir antwortet, gewinnt die Röhre.",
      ],
    },
    {
      heading: "Wie viel Watt brauchst du?",
      blocks: [
        "Weniger, als du denkst. Für doppelt so laut brauchst du ungefähr zehnmal so viel Watt. Und ein Röhrenverstärker klingt lauter als ein Transistor mit derselben Zahl auf dem Karton.",
        {
          list: [
            "**Zu Hause:** 1 bis 5 Watt Röhre oder ein Modeling-Verstärker, der sich weit herunterdrehen lässt.",
            "**Probe mit Schlagzeug:** rund 15 Watt Röhre oder 50 Watt Transistor.",
            "**Auftritt:** dasselbe. Auf größeren Bühnen kommt ein Mikrofon vor den Lautsprecher.",
          ],
        },
        "Achte auf einen Schalter, der die Leistung senkt. So bekommst du den guten Ton und behältst die Nachbarn.",
      ],
    },
    {
      heading: "Zu Hause: drei Kleine",
      blocks: [
        {
          gear: [
            { id: "boss-katana-mini", text: "Läuft mit Batterien, hat einen Kopfhörerausgang und wiegt gut ein Kilo. Der darf mit in den Urlaub." },
            { id: "harley-benton-tube5", text: "Echte Röhren, zwei Regler und ein Schalter von 5 auf 1 Watt. Einfach wie ein guter Song. Hall und Kopfhörerausgang hat er nicht." },
            { id: "boss-katana-25", text: "Viele Sounds, 8-Zoll-Lautsprecher und Kopfhörerausgang. Eine sichere Wahl, wenn du noch nicht weißt, was dir gefällt." },
          ],
        },
        "Der mit 5 Watt kommt den kleinen Verstärkern von früher am nächsten. Dreh ihn auf und mach den Rest mit dem Volume-Regler der Gitarre.",
      ],
    },
    {
      heading: "Probe und Bühne: drei, die mit einer Band mithalten",
      blocks: [
        {
          gear: [
            { id: "harley-benton-tube15", text: "15 Watt Röhre, 12-Zoll-Lautsprecher und Federhall, dazu ein Schalter auf 1 Watt. Viel Blues fürs Geld." },
            { id: "boss-katana-50", text: "50 Watt, die sich auf ein halbes herunterregeln lassen. Nachts Kopfhörer, samstags Schlagzeug." },
            { id: "fender-blues-junior", text: "Die kleine Legende. 15 Watt Röhre, 12-Zoll-Lautsprecher, Federhall und ein FAT-Schalter, der den Ton dicker macht." },
          ],
        },
      ],
    },
    {
      heading: "Fender Blues Junior: ist er sein Geld wert?",
      blocks: [
        "Fender brachte ihn 1995 heraus, und seitdem stand er auf unzähligen kleinen Bühnen. Ein Kanal, wenige Regler und eine warme Stimme. Einstecken und spielen, das ist das ganze Geheimnis.",
        {
          list: [
            "**Dafür:** einfach, schöner Federhall, laut genug für den Club und leicht wieder zu verkaufen.",
            "**Dagegen:** kein Kopfhörerausgang, kein Schalter für weniger Leistung und 14 Kilo zu schleppen. Zu Hause kann das zu viel des Guten sein.",
          ],
        },
        "Unser Rat: Spielst du nur zu Hause, nimm einen der Kleinen und steck den Rest in Unterricht und Platten. Hast du eine Band, ist der Blues Junior ein Verstärker, mit dem man alt werden kann.",
      ],
    },
    {
      id: "pedals",
      heading: "Hall und Overdrive: die zwei Pedale, auf die es ankommt",
      blocks: [
        "Slow Blues braucht kein Pedalboard. Wenn du überhaupt etwas kaufst, dann diese zwei, und in dieser Reihenfolge.",
        {
          list: [
            "**Hall** stellt den Ton in einen Raum. Dreh auf, bis du ihn hörst, und dann ein Stück zurück. Fender Blues Junior, TUBE15 und die Katana-Verstärker haben ihn eingebaut. Der TUBE5 hat keinen, und dort passt der [TC Electronic Hall of Fame 2 Mini](gear:tc-hof2-mini) gut: drei Regler und keine Batterie, du brauchst also ein Netzteil.",
            "**Overdrive** gibt dem Ton einen Schubs, damit er aufbricht, ohne dass die ganze Straße mithört. Halt Gain niedrig und Level hoch, und lass den Verstärker den Rest machen.",
          ],
        },
        {
          gear: [
            { id: "ibanez-ts-mini", text: "Der grüne Klassiker im kleinen Gehäuse. Stevie Ray Vaughan hat den Tube Screamer berühmt gemacht. Er hebt die Mitten an, und dort singt die Gitarre. Er braucht ein Netzteil." },
            { id: "boss-bd2", text: "Offener und etwas rauer. Er folgt deiner Hand: Spiel sanft, und er wird sauber. Läuft mit 9-Volt-Batterie oder Netzteil." },
          ],
        },
        "Du hast einen Modeling-Verstärker? Dann probier erst die Sounds, die schon drin sind, bevor du Geld ausgibst.",
      ],
    },
    {
      heading: "Harp über den Verstärker",
      blocks: [
        "Ein kleiner Röhrenverstärker ist ein alter Freund der Harp. Umschließ das Mikrofon fest mit den Händen, fang leise an und dreh die Höhen zurück. Wenn es pfeift, geh erst einen Schritt vom Lautsprecher weg, bevor du an etwas anderem drehst.",
      ],
    },
    {
      heading: "Fünf Minuten prüfen vor dem Kauf",
      blocks: [
        {
          steps: [
            { title: "Bring deine eigene Gitarre mit", text: "Neue Gitarre und neuer Verstärker zugleich, da erfährst du gar nichts." },
            { title: "Spiel leise, dann fest", text: "Der Ton soll sich mit der Hand ändern, nicht nur lauter werden." },
            { title: "Probier ihn so leise wie zu Hause", text: "Im Laden klingt auf fünf alles toll. Leben wirst du mit ihm auf zwei." },
            { title: "Dreh an allen Reglern", text: "Knistern lässt sich oft beheben. Kaufst du gebraucht, nimm jemanden mit, der sich auskennt." },
            { title: "Heb ihn hoch", text: "Die Treppe zu Hause ist länger als die im Laden." },
          ],
        },
        "Noch etwas: Schraub einen Röhrenverstärker nie selbst auf. Darin kann gefährliche Spannung stehen, auch wenn der Stecker gezogen ist. Lass das die Werkstatt machen.",
      ],
    },
    {
      heading: "Wenn er zu Hause steht",
      blocks: [
        "Fang mit [unseren Einstellungen für den Blueston](/learn/instruments/best-blues-guitar-for-beginners#amp-settings) an. Dort siehst du, wie die Regler für Single Coil und Humbucker stehen. Fehlt dir noch die Gitarre, haben wir [auch dafür einen Ratgeber](/learn/instruments/best-blues-guitar-for-beginners).",
      ],
    },
  ],
  faq: [
    { q: "Was ist der beste günstige Verstärker für Blues?", a: "Willst du echte Röhren, ist der Harley Benton TUBE5 ein ehrlicher Anfang. Brauchst du Kopfhörer, nimm einen Boss Katana Mini oder einen Katana 25." },
    { q: "Ist der Fender Blues Junior zu laut für zu Hause?", a: "Das kann passieren. 15 Watt Röhre füllen einen kleinen Club, und einen Schalter für weniger Leistung hat er nicht. In der Mietwohnung sind 1 bis 5 Watt die freundlichere Wahl." },
    { q: "Brauche ich einen Röhrenverstärker, um Blues zu spielen?", a: "Nein. [B.B. King](artist:bb-king) spielte jahrelang über einen Lab Series L5, und darin steckt keine einzige Röhre. Niemand wollte sein Geld zurück." },
  ],
};

export default body;
