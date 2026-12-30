import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Wer steht wo, welches Kabel geht wohin, und was gehört in den Koffer? Das ist das Bühnenrezept für eine kleine Bluesband, vom Wohnzimmer bis zum Festival, für Leute mit 15 und Leute mit 75.",
  sections: [
    {
      id: "stage",
      heading: "Wer steht wo?",
      blocks: [
        { figure: "stage-plan" },
        "Eine Regel ist wichtiger als alle anderen: **Alle sehen das Schlagzeug, und vom Schlagzeug aus sieht man alle.** Der Rest ergibt sich daraus.",
        {
          list: [
            "**Schlagzeug** hinten in der Mitte, auf einem Teppich.",
            "**Bass** auf der Hi-Hat-Seite des Schlagzeugs. So sieht man vom Bass aus den Fuß, und die beiden klingen wie eins.",
            "**Gitarre** auf der anderen Seite, der Verstärker leicht schräg dahinter.",
            "**Tasten** ganz außen, halb zur Band gedreht, damit man Hände und Blicke sieht.",
            "**Gesang** vorn in der Mitte. **Harp** daneben, in einer eigenen kleinen Tasche.",
          ],
        },
        "Ist es eng, steht dicht. Eine Band, die sich zurufen muss, spielt schlechter als eine, die ab und zu stolpert.",
        { photo: "blues-band-stage", caption: "Die Geoff Garbow Band beim Ealing Blues Festival in London. Schau auf die Monitore vorn, die Verstärker hinten und den Abstand zwischen den Leuten." },
      ],
    },
    {
      id: "sizes",
      heading: "Wie viel braucht ihr?",
      blocks: [
        {
          table: {
            columns: ["Wo", "Das geht über die PA", "Der Rest"],
            rows: [
              ["Wohnzimmer und Proberaum", "Nur der Gesang", "Die Verstärker schaffen es allein"],
              ["Kneipe, 30 bis 80 Leute", "Gesang, Harp, Tasten", "Gitarre, Bass und Schlagzeug direkt in den Raum"],
              ["Saal, 80 bis 200 Leute", "Alles von oben, dazu Bass und Bassdrum", "Ein Mikrofon vor dem Gitarrenverstärker"],
              ["Festival", "Alles", "Am Mischpult wird entschieden. Seid nett"],
            ],
          },
        },
        "Die meisten Bluesbands benutzen zu viel Technik, nicht zu wenig. Fangt mit dem Gesang an und ergänzt nur, was fehlt.",
      ],
    },
    {
      id: "wiring",
      heading: "So verkabelt ihr alles",
      blocks: [
        { figure: "stage-wiring" },
        {
          steps: [
            { title: "Mikrofone", text: "Ein Mikrofonkabel (XLR) von jedem zum Mischpult oder zu einer Stagebox." },
            { title: "Bass", text: "Klinkenkabel in eine DI-Box. Von dort geht ein Kabel zum Bassverstärker und ein Mikrofonkabel zum Mischpult." },
            { title: "Tasten", text: "Klinkenkabel in eine DI-Box, von dort ein Mikrofonkabel weiter." },
            { title: "Gitarre", text: "Ein Mikrofon ein paar Zentimeter vor den Lautsprecher, etwas neben der Mitte." },
            { title: "Hauptlautsprecher", text: "Vom Ausgang MAIN oder STEREO OUT am Mischpult." },
            { title: "Monitore", text: "Vom Ausgang AUX. Jeder AUX ist eine eigene Mischung, so bekommt der Gesang mehr von sich, ohne dass das Publikum es merkt." },
          ],
        },
        "Schaltet zuerst das Mischpult ein und zuletzt die Lautsprecher. Beim Ausschalten kommen die Lautsprecher zuerst. So gibt es keinen Knall.",
      ],
    },
    {
      id: "channels",
      heading: "Kanalliste für eine fünfköpfige Band",
      blocks: [
        {
          table: {
            columns: ["Kanal", "Was", "Wie"],
            rows: [
              ["1", "Gesang", "Mikrofon auf Stativ"],
              ["2", "Harp und Backgroundgesang", "Mikrofon auf Stativ"],
              ["3", "Gitarre", "Mikrofon vor dem Verstärker"],
              ["4", "Bass", "DI-Box"],
              ["5 und 6", "Tasten", "Eine oder zwei DI-Boxen"],
              ["7", "Bassdrum", "Mikrofon vor dem Fell"],
              ["8", "Snare und Becken", "Ein Mikrofon über dem Set"],
            ],
          },
        },
        "Schickt diese Liste eine Woche vorher an den Veranstaltungsort. Schon damit gehört ihr zu den zehn Prozent, die Tonleute mögen.",
      ],
    },
    {
      id: "cables",
      heading: "Kabel auf gut Deutsch",
      blocks: [
        { photo: "stage-box", caption: "Eine Stagebox. Alle Kabel der Bühne kommen hier an, und ein dickes Kabel geht weiter zum Mischpult." },
        {
          list: [
            "**Klinke:** vom Instrument zum Verstärker. Unter sechs Metern bleiben, denn lange Kabel nehmen dem Klang die Höhen.",
            "**XLR:** für Mikrofone und alles, was weit muss. Schafft Entfernung ohne Brummen.",
            "**Lautsprecherkabel:** sieht aus wie Klinke, ist aber etwas anderes. Nie ein Instrumentenkabel zwischen Verstärker und Box verwenden.",
            "**DI-Box:** macht aus dem Instrumentensignal etwas, das dem Mischpult schmeckt. Brummt es, probiert den Schalter „Ground Lift“.",
            "**Beide Enden markieren** mit farbigem Klebeband, eine Farbe pro Person. Das spart jedes Mal zehn Minuten.",
          ],
        },
        {
          gear: [
            { id: "xlr-cable-6m", text: "Kauft eins mehr, als ihr braucht. Eins stirbt immer." },
            { id: "jack-cable-6m", text: "Das Ersatzkabel, das den Auftritt rettet." },
            { id: "stage-box-8", text: "Acht Eingänge und 15 Meter. Räumt die Bühne im Handumdrehen auf." },
            { id: "behringer-di100", text: "Für Bass und Tasten. Läuft mit Batterie oder Strom vom Mischpult." },
          ],
        },
      ],
    },
    {
      id: "monitors",
      heading: "Monitore ohne Pfeifen",
      blocks: [
        "Es pfeift, wenn ein Mikrofon seinen eigenen Lautsprecher hört.",
        {
          steps: [
            { title: "Hauptlautsprecher vor die Mikrofone", text: "So weit nach vorn wie möglich und nie hinter den Gesang." },
            { title: "Hochstellen", text: "Die Höhen sollen über die Köpfe der ersten Reihe gehen, etwa zwei Meter hoch." },
            { title: "Den Monitor genau hinter das Mikrofon", text: "Ein normales Gesangsmikrofon hört hinten am wenigsten. Dort gehört der Monitor hin." },
            { title: "Nah singen", text: "Die Lippen fast am Korb. Dann können alle leiser machen." },
            { title: "Nicht um den Mikrofonkopf greifen", text: "Das sieht cool aus und pfeift sofort. Bei der Harp geht es nicht anders, darum bekommt sie einen eigenen Monitorpegel." },
          ],
        },
        "Hört ihr den Gesang nicht, dreht erst die Verstärker leiser, bevor ihr den Gesang lauter macht.",
      ],
    },
    {
      id: "pa",
      heading: "Die PA wählen",
      blocks: [
        "Mischpult:",
        {
          gear: [
            { id: "yamaha-mg10", text: "Vier Mikrofoneingänge und ein Monitorausgang. So einfach, dass alle in der Band es lernen." },
            { id: "behringer-xr16", text: "Acht Mikrofoneingänge und vier Monitorausgänge, gesteuert vom Tablet. Der Sound ist fürs nächste Mal gespeichert." },
          ],
        },
        "Lautsprecher, zwei gleiche:",
        {
          gear: [
            { id: "alto-tx410", text: "10 Zoll und sechs Kilo. Kann auch als Monitor auf dem Boden liegen." },
            { id: "yamaha-dbr10", text: "Mehr Druck und klarerer Gesang. Hält viele Jahre." },
          ],
        },
        "Der Rest:",
        {
          gear: [
            { id: "active-floor-monitor-10", text: "Monitor mit eigenem Verstärker und Mikrofoneingang. Dafür wird man euch am Gesang lieben." },
            { id: "speaker-stands", text: "Zwei Stative mit Tasche. Lautsprecher gehören nie auf Stühle." },
            { id: "shure-sm58", text: "Das Gesangsmikrofon, das alles übersteht, auch die letzte halbe Stunde." },
            { id: "boom-mic-stand", text: "Eins für jede Stimme und eins für den Gitarrenverstärker." },
          ],
        },
      ],
    },
    {
      id: "soundcheck",
      heading: "Soundcheck in zehn Minuten",
      blocks: [
        {
          steps: [
            { title: "Zuerst das Schlagzeug, ohne Mikrofon", text: "Es bestimmt die Lautstärke im Raum." },
            { title: "Den Bass bis zur Bassdrum", text: "Gleich stark. Nicht mehr und nicht weniger." },
            { title: "Gitarre und Tasten", text: "Aufdrehen, bis ihr sie hört, nicht bis ihr sie spürt." },
            { title: "Der Gesang obendrauf", text: "Er liegt klar über allem." },
            { title: "Den lautesten Song spielen", text: "Eine Strophe und ein Solo. Jemand geht in den Saal und hört zu." },
            { title: "Noch etwas leiser", text: "Der Raum klingt anders, wenn er voll ist." },
          ],
        },
        "Ladet das Handy und nehmt den Check aus der Mitte des Saals auf. Es lügt nie.",
      ],
    },
    {
      id: "helpers",
      heading: "Kluge Helfer",
      blocks: [
        "Noten sind erlaubt. Zwei Stunden lang draufstarren nicht.",
        "**Notenständer und Tablet**",
        {
          gear: [
            { id: "music-stand", text: "Leicht und klappbar. Gut für Proben." },
            { id: "conductor-music-stand", text: "Stabil, mit Platz für mehrere Blätter. Kippt im Freien nicht so leicht um." },
            { id: "music-stand-light", text: "Kleine Klemmleuchte. Bühnen sind dunkler, als ihr sie in Erinnerung habt." },
            { id: "km-19790-tablet-holder", text: "Hält das iPad am Mikrofonständer, mit einer Klemme für die meisten Tablets." },
            { id: "tablet-tripod", text: "Eigener Ständer für Tablet oder Handy. Auch gut, um die Probe zu filmen." },
            { id: "page-turner-pedal", text: "Umblättern mit dem Fuß per Bluetooth, die Hände bleiben am Instrument." },
            { id: "pageflip-butterfly", text: "Zwei große Pedale, vor und zurück. Für alle, die viel auftreten." },
          ],
        },
        "So gibt es keinen Ärger mit dem Tablet:",
        {
          list: [
            "Ladet alles vorher herunter. Verlasst euch nie auf das Netz vor Ort.",
            "Schaltet „Nicht stören“ ein und verlängert die Zeit, bis der Bildschirm ausgeht.",
            "Auf hundert laden und Strom in der Nähe haben.",
            "Helligkeit herunter, sonst sieht dein Gesicht aus wie ein Gespenst.",
            "Den Ständer niedrig und seitlich stellen, nie vors Gesicht.",
            "Die Setlist auch auf Papier. Papier hat nie einen leeren Akku.",
          ],
        },
        "**Was den Abend leichter macht**",
        {
          gear: [
            { id: "musician-earplugs", text: "Für alle in der Band, jedes Mal." },
            { id: "gaffer-tape", text: "Klebt jedes Kabel fest, wo Leute laufen. Schwarz, matt, und der Boden bleibt heil." },
            { id: "equipment-trolley", text: "Rollen statt tragen. Der Rücken gehört auch zur Band." },
          ],
        },
      ],
    },
    {
      id: "ages",
      heading: "In jedem Alter",
      blocks: [
        {
          list: [
            "**Unter 18:** Klärt Altersregeln, Abholzeit und eine erwachsene Kontaktperson, bevor ihr zusagt. Schulen und Jugendzentren haben oft eine PA zum Ausleihen.",
            "**Knie oder Rücken tun weh:** Setz dich. Ein hoher Hocker sieht professionell aus, und viele der Großen saßen.",
            "**Schlechte Augen:** Setlist in großen Buchstaben, eine Zeile pro Song, Schwarz auf Weiß.",
            "**Hörgerät:** Frag in der Hörakustik nach einem Musikprogramm und teste es erst in der Probe.",
            "**Wenig Kraft:** ein schweres Teil pro Person. Nehmt kleine Verstärker und schickt den Klang über die PA.",
            "**Alle:** Pause nach 45 Minuten, Wasser für jeden Platz und vor dem Aufbau etwas essen.",
          ],
        },
        "Ihr müsst die Leute erst finden? [So startest du eine Bluesband](/learn/play/start-a-blues-band) hat die Ratschläge, mit denen Bands halten.",
      ],
    },
    {
      id: "power",
      heading: "Strom und Sicherheit",
      blocks: [
        {
          list: [
            "Nehmt für alles geerdete Steckdosen. Nie die Erdung abkleben oder abschneiden, um ein Brummen loszuwerden.",
            "Versorgt die ganze Band aus demselben Stromkreis, wenn es geht. Das brummt weniger.",
            "Rollt die Kabeltrommel ganz ab. Eine volle Trommel wird heiß.",
            "Draußen: ein Dach über allem, was Strom führt, und ein FI-Schutzschalter. Regnet es hinein, erst abschalten, dann die Technik retten.",
            "Haltet den Notausgang frei, auch von Koffern.",
          ],
        },
      ],
    },
    {
      id: "bag",
      heading: "Der Koffer, der den Abend rettet",
      blocks: [
        {
          list: [
            "Zwei Klinkenkabel und zwei Mikrofonkabel extra",
            "Saiten, Plektren, Sticks, Stimmschlüssel",
            "Batterien in allen Größen und ein Ladegerät",
            "Gaffa, Filzstift, Schere, Taschenlampe",
            "Verlängerung mit mehreren Steckdosen",
            "Stimmgerät, Sicherungen, ein Multitool",
            "Ohrstöpsel, Pflaster, Wasser",
            "Eine Setlist für alle und eine extra fürs Mischpult",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Was ist die wichtigste gemeinsame Anschaffung für eine neue Bluesband?", a: "Ein gutes Gesangsmikrofon, zwei Aktivboxen und ein einfaches Mischpult. Wenn man den Gesang hört, klingt die ganze Band besser." },
    { q: "Wo steht der Bass auf der Bühne?", a: "Neben der Hi-Hat. Von dort sieht man den Fuß an der Bassdrum, und die beiden bleiben zusammen." },
    { q: "Brauchen wir in kleinen Läden Monitore?", a: "Oft nicht. Wenn ihr leise genug spielt und der Gesang sich selbst hört, geht es ohne. Sonst reicht einer vor dem Gesang." },
    { q: "Ist ein iPad mit Noten auf der Bühne in Ordnung?", a: "Ja. Stell es niedrig und seitlich, blättere mit einem Pedal und lern die Refrains auswendig. Das Publikum will deine Augen sehen." },
    { q: "Warum pfeift die PA?", a: "Das Mikrofon nimmt den Lautsprecher auf. Stellt die Lautsprecher weiter nach vorn, singt näher und dreht den Monitor etwas leiser." },
  ],
};

export default body;
