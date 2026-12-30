import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "E-Bass oder Kontrabass, wie groß muss der Verstärker sein, und wie bringt man den Hals zur Ruhe? Hier steht, was du brauchst, um gleich richtig zu kaufen, den Bass selbst einzustellen und ihn nach Blues klingen zu lassen.",
  sections: [
    {
      id: "choose",
      heading: "E-Bass oder Kontrabass?",
      blocks: [
        {
          table: {
            columns: ["", "E-Bass", "Kontrabass"],
            rows: [
              ["Loslegen", "Noch am selben Abend", "Ein paar Wochen, bis der Ton sitzt"],
              ["Klang", "Rund und klar, verträgt Lautstärke", "Warm und kurz, Holz und Luft"],
              ["Platz", "Hinter einer Tür", "Eine Wohnzimmerecke und ein großes Auto"],
              ["Ohne Verstärker", "Fast lautlos", "Füllt einen Raum"],
              ["Passt zu", "Chicago, Texas, Soulblues, Bluesrock", "Frühes Chicago, Jump, akustischer Blues"],
            ],
          },
        },
        "Im Zweifel: E-Bass. Zum Kontrabass kannst du später immer noch, und dann kennst du die Töne schon.",
      ],
    },
    {
      id: "electric",
      heading: "Den E-Bass wählen",
      blocks: [
        { photo: "precision-bass", caption: "Ein Precision Bass im Koffer. Leo Fender verkaufte das Modell ab 1951, der geteilte Tonabnehmer kam 1957." },
        {
          list: [
            "**P-Bass:** ein geteilter Tonabnehmer in der Mitte. Dick, einfach und kaum falsch einzustellen. Das ist der Klang sehr vieler Bluesplatten.",
            "**J-Bass:** zwei Tonabnehmer und ein schlankerer Hals. Mehr Knurren, mehr Möglichkeiten.",
            "**PJ:** ein P- und ein J-Tonabnehmer auf demselben Bass. Gut, wenn du noch nicht weißt, was dir gefällt.",
            "**Short Scale (30 Zoll):** Die Bünde liegen enger. Freundlich zu Kindern, kleinen Händen und müden Schultern. Üblich sind 34 Zoll.",
          ],
        },
        {
          gear: [
            { id: "la-select-bass", text: "Ein ganzer Bass für wenig Geld. Steck das Gesparte in den Verstärker und eine Stunde Einstellarbeit." },
            { id: "squier-affinity-pj", text: "Zwei Tonabnehmer, also der dicke und der knurrige Klang. Der sicherste erste Bass auf der Liste." },
            { id: "fender-player-ii-p", text: "Der klassische P-Bass. Hält dreißig Jahre und lässt sich gut wieder verkaufen." },
          ],
        },
        "Ist der Hals zu lang, probier den hier:",
        {
          gear: [
            { id: "ibanez-tmb30", text: "Kurzer Hals, wenig Gewicht und zwei Tonabnehmer. Gut für Jugendliche und für alle, die im Sitzen spielen." },
          ],
        },
      ],
    },
    {
      id: "strings",
      heading: "Saiten: rund oder flach?",
      blocks: [
        "Saiten verändern den Klang mehr als ein neuer Bass.",
        {
          list: [
            "**Roundwound** haben Rillen, die du spürst. Klarer Ton mit etwas Schaben. Sie sind auf den meisten neuen Bässen.",
            "**Flatwound** sind glatt wie ein Lineal. Dunkler, kurzer Ton, nah am Kontrabass. Sie halten lange und schonen die Finger.",
          ],
        },
        {
          gear: [
            { id: "daddario-exl170", text: "Normale Roundwounds in 45 bis 100. Wechsle sie, wenn der Bass wie ein nasses Seil klingt." },
            { id: "daddario-chromes-ecb81", text: "Flatwounds für den alten Sound. Einmal aufgezogen, gehst du vielleicht nie zurück." },
          ],
        },
        "Wechsle eine Saite nach der anderen, dann behält der Hals seine Spannung.",
      ],
    },
    {
      id: "setup",
      heading: "Den E-Bass selbst einstellen",
      blocks: [
        "Du brauchst Inbusschlüssel, einen kleinen Schraubendreher, ein Stimmgerät, einen Kapodaster und ein Lineal mit halben Millimetern. Zuerst neue Saiten, dann alles in dieser Reihenfolge.",
        { figure: "bass-setup" },
        {
          steps: [
            { title: "Bass stimmen", text: "Alle Maße gelten nur bei gestimmten Saiten." },
            { title: "Halskrümmung messen", text: "Kapo an den 1. Bund. E-Saite am letzten Bund drücken. Am 8. Bund sollten etwa 0,3 mm Luft sein, ungefähr eine Visitenkarte." },
            { title: "Halsstab vorsichtig drehen", text: "Zu viel Luft: im Uhrzeigersinn. Zu wenig: dagegen. Eine Vierteldrehung, neu stimmen, neu messen. Sitzt er fest, hör auf und geh in die Werkstatt." },
            { title: "Saitenlage einstellen", text: "Am 17. Bund messen, ohne Kapo. Etwa 2,4 mm bei E und 2,0 mm bei G sind ein guter Anfang. Schnarrt es überall, etwas höher." },
            { title: "Tonabnehmer einstellen", text: "Saite am letzten Bund drücken. Etwa 2,8 mm unter E und 2,0 mm unter G. Zu nah macht den Klang ungleich und die Töne seltsam." },
            { title: "Oktave einstellen", text: "Vergleich den Oberton über dem 12. Bund mit dem gegriffenen Ton an derselben Stelle. Ist der gegriffene zu hoch, Saitenreiter nach hinten. Ist er zu tief, nach vorn." },
          ],
        },
        "Die Zahlen sind Fenders Ausgangswerte für einen üblichen Hals mit 9,5 bis 12 Zoll Radius. Wer hart spielt, mag die Saiten etwas höher. Keine Lust auf Schrauben? Bring den Bass einmal in die Gitarrenwerkstatt. Das verändert einen billigen Bass mehr als alles andere.",
      ],
    },
    {
      id: "knobs",
      heading: "Die Regler am Bass",
      blocks: [
        {
          list: [
            "**Volume:** Fang bei voll an und nimm etwas zurück, wenn es hart wird.",
            "**Tone:** Dreh die Hälfte weg. Für alten Blues fast alles.",
            "**Zwei Volume-Regler (J oder PJ):** Halstonabnehmer voll, der hintere halb.",
            "**Wo du zupfst:** Am Hals wird es warm, am Steg knurrt es. Das ist dein bester Klangregler, und er kostet nichts.",
          ],
        },
      ],
    },
    {
      id: "upright",
      heading: "Den Kontrabass wählen",
      blocks: [
        "Die meisten Erwachsenen spielen 3/4. Das klingt klein, ist aber die normale Größe. 4/4 ist selten.",
        {
          list: [
            "**Laminiertes Holz** verträgt trockene Luft, Autofahrten und Keller. Für Blues reicht das gut, und viele mögen den kurzen Ton lieber.",
            "**Eine massive Decke** gibt mehr Tiefe und Leben, reißt aber leichter bei trockener Luft. Halte 40 bis 60 Prozent Luftfeuchtigkeit.",
            "**Ein elektrischer Kontrabass** hat dieselbe Mensur und dasselbe Gefühl, passt aber in ein kleines Auto und heult nicht auf der Bühne.",
          ],
        },
        {
          gear: [
            { id: "electric-double-bass", text: "Schlanker Kontrabass mit Tonabnehmer, Vorverstärker und Kopfhörerausgang. Damit übst du mitten in der Nacht." },
            { id: "student-double-bass", text: "Akustischer 3/4 mit laminierter Decke, Bogen und Koffer. Hält das Leben auf Tour aus." },
            { id: "deluxe-double-bass", text: "Massive, geschnitzte Decke und wärmere Tiefen. Für alle, die wissen, dass es der Kontrabass wird." },
          ],
        },
        "Leg Geld für eine Geigenbauwerkstatt zurück. Ein neuer Kontrabass muss fast immer eingestellt werden, bevor er sich gut spielt.",
      ],
    },
    {
      id: "upright-setup",
      heading: "Den Kontrabass einstellen",
      blocks: [
        {
          list: [
            "**Der Steg** ist lose und wird von den Saiten gehalten. Er steht gerade, mit den Füßen flach auf der Decke, auf Höhe der Kerben in den F-Löchern. Kippt er zum Hals, Saiten etwas lockern und mit beiden Händen vorsichtig aufrichten.",
            "**Die Saitenlage** misst man am Ende des Griffbretts. Klassisch üblich sind etwa 10 mm bei E und 5 mm bei G. Viele, die Pizzicato spielen, liegen bei der Hälfte. Hat der Steg Stellräder, kannst du selbst drehen, auf beiden Seiten gleich.",
            "**Der Stimmstock** im Inneren ist tabu. Fällt er um, Saiten lockern und die Werkstatt anrufen.",
            "**Saiten:** Darm oder Kunstdarm gibt Wumms und kurzen Klang. Stahl klingt länger und lässt sich leichter verstärken.",
          ],
        },
        { photo: "alex-dixon-basses", caption: "Alex Dixon mit einem P-Bass und einem Kontrabass. Derselbe Job, zwei Temperamente." },
      ],
    },
    {
      id: "amps",
      heading: "Den Bassverstärker wählen",
      blocks: [
        "Tiefe Töne brauchen mehr Leistung als hohe. Ein Gitarrenverstärker mit 20 Watt ist laut. Ein Bassverstärker mit 20 Watt ist fürs Wohnzimmer. Spiel Bass nie laut über einen Gitarrenverstärker, dessen Lautsprecher ist dafür nicht gebaut.",
        { photo: "bass-and-amp", caption: "Ein Precision Bass und ein Fender Bassman. Der erste Bassman wurde für genau so einen Bass gebaut." },
        {
          table: {
            columns: ["Wo", "So viel brauchst du"],
            rows: [
              ["Zu Hause", "10 bis 40 Watt, 8-Zoll-Lautsprecher, oder Kopfhörer"],
              ["Probe ohne Schlagzeug", "40 bis 50 Watt"],
              ["Band mit Schlagzeug", "100 Watt oder mehr, 12 Zoll oder 2 x 10"],
              ["Größere Bühne", "300 bis 500 Watt, oder eine Leitung direkt in die PA"],
            ],
          },
        },
        "Zu Hause:",
        {
          gear: [
            { id: "vox-amplug-3-bass", text: "So groß wie eine Streichholzschachtel. Direkt in den Bass, Kopfhörer dran, und niemand hört dich." },
            { id: "fender-rumble-25", text: "Leicht und einfach, mit Kopfhörerausgang. Eine ganze Generation hat damit angefangen." },
            { id: "ampeg-rocket-bass-108", text: "30 Watt und der runde Ampeg-Klang, mit dem viele am Bass groß geworden sind." },
          ],
        },
        "Mit Band:",
        {
          gear: [
            { id: "orange-crush-bass-50", text: "12 Zoll und eingebautes Stimmgerät. Gut für Proben und kleine Läden." },
            { id: "fender-rumble-100", text: "Das Mindeste, was wir neben ein Schlagzeug stellen würden. Leicht zu tragen." },
            { id: "fender-rumble-500", text: "2 x 10 Zoll und Reserven. Wiegt weniger, als du denkst." },
          ],
        },
      ],
    },
    {
      id: "settings",
      heading: "Ein guter Bluessound in fünf Minuten",
      blocks: [
        {
          table: {
            columns: ["", "Bass", "Tiefe Mitten", "Hohe Mitten", "Höhen"],
            rows: [
              ["Altes Chicago", "5", "6", "4", "2"],
              ["Shuffle mit Band", "5", "7", "5", "4"],
              ["Slow Blues", "6", "5", "4", "3"],
              ["Bluesrock", "5", "6", "7", "5"],
            ],
          },
        },
        "Auf dieser Skala ist 5 die Mitte. Fang dort an und dreh immer nur an einem Regler. Gehst du in der Band unter, heb die Mitten an, nicht den Bass. Dröhnt der Raum, nimm Bass weg und heb den Verstärker vom Boden.",
      ],
    },
    {
      id: "pickup",
      heading: "Der Kontrabass über den Verstärker",
      blocks: [
        "Kontrabass und hohe Lautstärke, das ist ein Streit mit der Rückkopplung. So gewinnst du ihn:",
        {
          steps: [
            { title: "Tonabnehmer montieren", text: "Er nimmt den Klang im Holz ab statt in der Luft." },
            { title: "Vor und neben dem Verstärker stehen", text: "Er darf nicht direkt in die F-Löcher zeigen." },
            { title: "Die untersten Tiefen kappen", text: "Gibt es einen Filter mit HPF oder Low Cut, nutz ihn. Das Grummeln verschwindet, der Ton bleibt." },
            { title: "Die Phase drehen", text: "Mit einem Phasenschalter beide Stellungen testen und die nehmen, die weniger heult." },
          ],
        },
        {
          gear: [
            { id: "kna-db-1", text: "Wird in den Steg geklemmt, ohne den Bass zu verändern. Ein einfacher Anfang." },
            { id: "fishman-bp-100", text: "Zwei Elemente am Steg und ein kräftiger, klarer Ton, der sich durchsetzt." },
          ],
        },
      ],
    },
    {
      id: "used",
      heading: "Gebraucht kaufen?",
      blocks: [
        {
          list: [
            "Schau den Hals entlang. Er sollte fast gerade sein, ohne Verdrehung.",
            "Spiel jeden Bund auf jeder Saite. Achte auf Schnarren und tote Töne.",
            "Dreh an allen Reglern. Knistern ist billig zu beheben, ein schiefer Hals nicht.",
            "Beim Kontrabass: Risse in der Decke, offene Kanten und ein gelöster Hals.",
            "Nimm jemanden mit, der spielt. Das kostet dich einen Kaffee.",
          ],
        },
        "Dann fehlt nur noch der Anfang. [Bluesbass lernen](/learn/play/blues-bass) führt dich durch deinen ersten 12-Bar.",
      ],
    },
  ],
  faq: [
    { q: "Wie viel Watt brauche ich für Bass mit Schlagzeug?", a: "Rechne bei akustischem Schlagzeug mit mindestens 100 Watt. Hat der Laden eine PA, reicht dir ein kleinerer Verstärker für dich selbst und eine Leitung zum Mischpult." },
    { q: "Kann ich meinen Gitarrenverstärker für Bass nehmen?", a: "Sehr leise geht das. Laut kannst du den Lautsprecher zerstören. Ein kleiner Bassverstärker oder ein Kopfhörerverstärker ist sicherer." },
    { q: "Welcher Bass passt für Kinder?", a: "Einer mit kurzer Mensur, 30 Zoll. Er lässt sich leichter umgreifen und wiegt weniger. Viele Erwachsene behalten ihn auch." },
    { q: "Wie oft muss ich den Bass einstellen?", a: "Prüf ihn, wenn die Jahreszeit wechselt. Der Hals bewegt sich mit der Luftfeuchtigkeit. Oft genügt eine Vierteldrehung am Halsstab." },
  ],
};

export default body;
