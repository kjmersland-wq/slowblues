import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Klavier, Orgel oder beides in einem? Wie viele Tasten, welcher Verstärker, und was machen all die Regler? Hier steht, was du brauchst, um richtig zu kaufen und einen echten Bluesklang einzustellen.",
  sections: [
    {
      id: "choose",
      heading: "Was willst du spielen?",
      blocks: [
        {
          table: {
            columns: ["", "Digitalpiano", "Orgel oder „Klon“", "Stage-Keyboard"],
            rows: [
              ["Tasten", "88, schwer, mit Hämmern", "61, leicht, schnell", "61 bis 88, dazwischen"],
              ["Stärken", "Klaviergefühl, Üben zu Hause", "Hammond-Klang und Leslie", "Alles in einem Gerät beim Auftritt"],
              ["Schwäche", "Orgeltricks gehen träge", "Schlecht für Klavierstücke", "Teurer, mehr Menüs"],
              ["Passt zu", "Wer Klavier lernen will", "Wer von einer B-3 träumt", "Wer in einer Band spielt"],
            ],
          },
        },
        "Im Zweifel: Digitalpiano. Finger, die schwere Tasten gewohnt sind, kommen mit leichten zurecht. Umgekehrt tut es weh.",
      ],
    },
    {
      id: "piano",
      heading: "Das Klavier für zu Hause",
      blocks: [
        "Achte auf 88 gewichtete Tasten, einen Pedalanschluss und einen Kopfhörerausgang. Die Zahl der Klänge bedeutet fast nichts. Du wirst drei benutzen.",
        {
          gear: [
            { id: "casio-cdp-s110", text: "88 Tasten mit Hammermechanik in einem schlanken Gehäuse. Alles, was du in den ersten Jahren brauchst." },
            { id: "roland-fp-10", text: "Eine Stufe höher, was das Gefühl unter den Fingern angeht." },
            { id: "roland-fp-40", text: "Bessere Lautsprecher und mehr Klänge, für zu Hause und kleine Bühnen." },
          ],
        },
        "**Du hast ein altes akustisches Klavier?** Lass es ein- oder zweimal im Jahr stimmen und halte es fern von Heizung, Außenwand und Sonne. Ein etwas abgenutzter Klang ist im Blues kein Fehler. Er ist eine Eigenschaft.",
      ],
    },
    {
      id: "organ",
      heading: "Der Orgelklang",
      blocks: [
        { photo: "hammond-b3", caption: "Eine Hammond B-3 von 1958 im Instrumentenmuseum in Phoenix. So eine wiegt weit über hundert Kilo. Darum gibt es „Klone“." },
        "Hammond baute die B-3 von 1955 bis 1974. Innen drehen sich 96 kleine Metallräder vor Magneten, und die Zugriegel mischen sie. Daneben steht ein Leslie, eine Box, in der der Klang buchstäblich im Kreis läuft. Heute bekommst du das in etwas, das unter den Arm passt.",
        {
          gear: [
            { id: "yamaha-reface-yc", text: "37 kleine Tasten, neun Zugriegel, Rotationseffekt und eingebaute Lautsprecher. Läuft mit Batterien. Ein Spielzeug, das keins ist." },
            { id: "nord-electro-7-61", text: "Orgel mit echten Zugriegeln, Klavier und weitere Klänge in derselben leichten Kiste. Gemacht für Leute, die auftreten." },
            { id: "crumar-mojo", text: "Gebaut wie eine echte Tonradorgel, mit Orgeltasten und Zugriegeln. Nur neun Kilo." },
          ],
        },
      ],
    },
    {
      id: "drawbars",
      heading: "Die Orgel einstellen",
      blocks: [
        { figure: "drawbars" },
        {
          steps: [
            { title: "Mit 888000000 anfangen", text: "Die ersten drei Zugriegel ganz heraus, der Rest drin." },
            { title: "Percussion einschalten", text: "Dritter Oberton, kurz und leise. Das ist das Plopp vor jedem Ton." },
            { title: "Vibrato/Chorus", text: "Aus für klaren Klang, C-3 für den großen, warmen." },
            { title: "Leslie", text: "Erst langsam. Schnell nur, wenn es abheben soll." },
            { title: "Overdrive", text: "Ein wenig. Es soll knurren, wenn das Pedal am Boden ist, nicht die ganze Zeit." },
          ],
        },
        "**Kein Leslie-Effekt am Instrument?** Such im Menü oder am Verstärker nach „Rotary“. Nimm die langsame Einstellung und nur wenig davon.",
      ],
    },
    {
      id: "sound",
      heading: "Den Klavierklang einstellen",
      blocks: [
        {
          table: {
            columns: ["Gefühl", "Klang", "Einstellung"],
            rows: [
              ["Chicago", "Akustisches Klavier, gern „Upright“", "Etwas Bass weg, Mitten hoch, wenig Hall"],
              ["Soul und Slow", "E-Piano", "Langsames Tremolo, etwas Verzerrung"],
              ["Die Ballade", "Flügel", "Etwas Hall, und leise spielen"],
              ["Boogie", "Klavier mit harter Anschlagskurve", "Kein Hall, klare Höhen"],
            ],
          },
        },
        "Such „Touch“ oder „Velocity“ im Menü. Klingt leises Spiel tot, wähl leichter. Schreit alles, wähl schwerer. Das dauert eine Minute und verändert das Instrument.",
      ],
    },
    {
      id: "setup",
      heading: "Richtig aufbauen",
      blocks: [
        {
          list: [
            "**Höhe:** Die Unterarme sind waagerecht, wenn die Finger auf den Tasten ruhen.",
            "**Im Stehen:** dieselbe Regel. Die Handgelenke nicht nach oben knicken.",
            "**Orgel und Klavier zusammen:** die Orgel oben, leicht zu dir geneigt.",
            "**Das Pedal:** auf eine Gummimatte legen oder festkleben. Sonst läuft es in Takt fünf davon.",
            "**Das Pedal arbeitet verkehrt herum?** Instrument aus, Pedal einstecken, wieder einschalten, ohne daraufzutreten.",
          ],
        },
        {
          gear: [
            { id: "keyboard-stand", text: "Klappbarer X-Ständer. Stell die richtige Höhe ein und markier das Loch mit Klebeband." },
            { id: "sustain-pedal", text: "Ein Pedal mit Klaviergefühl. Die kleinen Vierecke, die beiliegen, rutschen immer weg." },
          ],
        },
      ],
    },
    {
      id: "amps",
      heading: "Ein Verstärker für Tasten",
      blocks: [
        "Nimm für Klavier keinen Gitarrenverstärker. Er soll den Klang färben und macht ein Klavier matschig. Für Orgel kann er dagegen herrlich klingen.",
        {
          gear: [
            { id: "dka-80-amp", text: "80 Watt, 10-Zoll-Lautsprecher und Bluetooth. Für zu Hause und kleine Proben." },
            { id: "vox-vx50-kb", text: "50 Watt mit drei Kanälen und Mikrofoneingang in einer Kiste, die du mit einer Hand trägst." },
            { id: "roland-kc-400", text: "150 Watt, 12-Zoll-Lautsprecher und vier Kanäle. Hält neben einem Schlagzeug mit." },
          ],
        },
        "Spielst du über eine PA, brauchst du nur einen kleinen Verstärker als eigenen Monitor, oder gar keinen.",
      ],
    },
    {
      id: "connect",
      heading: "Anschließen",
      blocks: [
        {
          steps: [
            { title: "Mono oder Stereo", text: "Mit nur einem Kabel nimmst du den Ausgang L/MONO. Nimmst du R, fehlt dir das halbe Klavier." },
            { title: "An den Verstärker", text: "Ein normales Klinkenkabel, am besten unter sechs Metern." },
            { title: "An die PA", text: "Klinke in eine DI-Box und von dort ein Mikrofonkabel zum Mischpult. Das erspart dir das Brummen." },
            { title: "Lautstärke", text: "Etwa drei Viertel am Instrument, den Rest am Verstärker." },
            { title: "Reihenfolge", text: "Zuerst das Instrument an, zuletzt der Verstärker. Beim Ausschalten umgekehrt." },
          ],
        },
        {
          gear: [
            { id: "behringer-di100", text: "Die DI-Box, die in der Hälfte aller Kabelkoffer der Welt liegt." },
          ],
        },
        "Der [Bühnenratgeber](/learn/instruments/blues-band-stage-setup) zeigt die ganze Band verkabelt.",
      ],
    },
    {
      id: "used",
      heading: "Gebraucht kaufen?",
      blocks: [
        {
          list: [
            "Drück jede einzelne Taste, leise und fest. Alle sollten gleich antworten.",
            "Zieh alle Zugriegel und dreh alle Regler, während es klingt. Achte auf Knistern.",
            "Schau nach, ob das Netzteil dabei ist. Genau das fehlt oft.",
            "Eine echte Hammond: Frag, wann sie zuletzt geölt wurde, und bring drei starke Leute mit.",
          ],
        },
        "Bereit? [Bluespiano und Orgel lernen](/learn/play/blues-piano-and-organ) beginnt mit zwei Fingern.",
      ],
    },
  ],
  faq: [
    { q: "Wie viele Tasten brauche ich für Blues?", a: "88, wenn du Klavier lernen willst, 61 für Orgel oder eine kleine Bühne. Unter 49 geht der linken Hand schnell der Platz aus." },
    { q: "Müssen die Tasten gewichtet sein?", a: "Für Klavier ja, am besten mit Hammermechanik. Für Orgel nein. Orgelspiel lebt von schnellen, leichten Tasten." },
    { q: "Was ist ein Leslie?", a: "Eine Lautsprecherbox, in der sich Horn und Trommel drehen, sodass der Klang durch den Raum schwebt. Die meisten modernen Orgeln haben eine digitale Fassung eingebaut." },
    { q: "Kann ich einen Gitarrenverstärker fürs Keyboard nehmen?", a: "Für Orgel kann das wunderbar sein. Klavier wird matschig. Ein Keyboardverstärker oder eine Aktivbox ist das richtige Werkzeug." },
  ],
};

export default body;
