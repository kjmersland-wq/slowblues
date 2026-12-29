import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Die Gitarre ist nur die halbe Einkaufsliste. Die andere Hälfte ist klein, billig und fällt dir meist erst ein, wenn der Laden zu hat. Hier steht, was du für Blues brauchst, was warten kann und was du dir leihen kannst.",
  sections: [
    {
      heading: "Die ganze Liste",
      blocks: [
        {
          table: {
            columns: ["Was", "Brauchst du es?", "Warum"],
            rows: [
              [
                "Gitarre",
                "Ja",
                "Siehe [sechs Gitarren unter 500 Euro](/learn/instruments/best-guitars-for-slow-blues-under-500)",
              ],
              ["Stimmgerät", "Ja", "Eine kostenlose App reicht. Ein Clip hilft, wenn es im Raum laut ist."],
              ["Kabel", "Nur elektrisch", "Drei Meter genügen zu Hause"],
              ["Übungsverstärker", "Nur elektrisch", "Klein, mit Kopfhörerausgang"],
              ["Plektren", "Ja", "Kauf eine Handvoll. Sie verschwinden."],
              ["Ersatzsaiten", "Ja", "Eine reißt immer am Sonntag"],
              ["Gurt", "Ja, wenn du stehst", "Und im Sitzen hält er die Gitarre ruhig"],
              ["Slide", "Ab Lektion sechs", "Glas klingt weicher, Metall heller"],
              ["Kapodaster", "Kann warten", "Praktisch, wenn du singst"],
            ],
          },
        },
      ],
    },
    {
      heading: "Die Kleinigkeiten, die wir kaufen würden",
      blocks: [
        {
          gear: [
            { id: "korg-pitchclip-2", text: "Klemmt an der Kopfplatte und spürt den Ton durchs Holz. Der laufende Fernseher ist ihm egal." },
            { id: "daddario-exl110", text: "Nickelsaiten von 10 bis 46. Ein gängiger Satz, dünn genug zum Ziehen und dick genug, um etwas zurückzugeben." },
            { id: "dunlop-tortex-088", text: "Zwölf Plektren mit 0,88 mm. Steif genug für einzelne Töne, weich genug für einen Shuffle." },
            { id: "boss-cable-3m", text: "Drei Meter mit geradem Stecker an beiden Enden. Nicht aufregend, und genau darum geht es." },
          ],
        },
      ],
    },
    {
      heading: "Dein erster Verstärker",
      blocks: [
        "Zu Hause brauchst du wenig Leistung und einen Kopfhörerausgang. Der [Boss Katana Mini](gear:boss-katana-mini) läuft mit Batterien und hat beides. Willst du lieber eine echte Röhre, schau dir den [Marshall DSL5CR](gear:marshall-dsl5cr) an. Er kostet mehr, lässt sich auf ein halbes Watt drosseln und hat auch einen Kopfhörerausgang. Der Rest steht in unserer [Kaufberatung für Bluesverstärker](/learn/instruments/blues-amp-buying-guide).",
      ],
    },
    {
      heading: "Saiten: welche für Blues?",
      blocks: [
        {
          list: [
            "**Elektrisch:** Ein 9er-Satz lässt sich am leichtesten ziehen, 10er geben dir etwas mehr Widerstand. Für Blues geht beides.",
            "**Akustisch:** Frag nach dünnen Saiten. Sie sind netter, solange deine Fingerkuppen noch Hornhaut bilden.",
            "**Slide:** Nimm eine Stufe dicker, damit das Glas die Saite nicht auf die Bünde drückt.",
            "**Wechsle sie,** wenn sie sich rau anfühlen oder die Stimmung nicht halten. Wer täglich spielt, wechselt etwa alle ein bis zwei Monate.",
          ],
        },
      ],
    },
    {
      heading: "Brauchst du einen Kapodaster?",
      blocks: [
        "Am Anfang nicht. Unser Kurs steht in E, mit leeren Saiten, und braucht nichts am Hals. Ein Kapodaster hilft, wenn du singst und die Tonart nicht zu deiner Stimme passt: Du behältst die leichten Griffe und schiebst alles nach oben. [Albert Collins](artist:albert-collins) hatte einen weit oben am Hals, und niemand nannte das Schummeln. Der [Dunlop Trigger Fly](gear:dunlop-trigger-fly) passt auf elektrische und akustische Gitarren.",
      ],
    },
    {
      heading: "Was warten kann",
      blocks: [
        {
          list: [
            "**Pedale.** Spiel erst ein paar Monate. Lies dann über [Hall und Overdrive](/learn/instruments/blues-amp-buying-guide#pedals).",
            "**Eine zweite Gitarre.** Du wirst eine wollen. Warte trotzdem.",
            "**Ein Koffer.** Eine gepolsterte Tasche reicht, bis du auf Reisen gehst.",
            "**Ein Looper.** Macht großen Spaß, sobald du den Takt hältst, und ist ein Spiegel, der nie lügt.",
          ],
        },
      ],
    },
    {
      heading: "Lieber Harp?",
      blocks: [
        "Dann hat die Liste eine Zeile: eine diatonische Mundharmonika in A. Sie passt zu unserem ganzen [Harp-Kurs](/learn/play/harmonica). Mit der [Hohner Special 20](gear:hohner-special-20-a) fängst du gut an.",
      ],
    },
    {
      heading: "Vor dem ersten Abend",
      blocks: [
        {
          steps: [
            { title: "Stimm die Gitarre", text: "Mit dem Clip oder mit den Tönen auf unserer [Gitarrenseite](/learn/instruments/best-blues-guitar-for-beginners)." },
            { title: "Dreh den Verstärker leise, bevor du einsteckst", text: "Deine Ohren und die Nachbarn danken es dir." },
            { title: "Lass die Gitarre draußen", text: "Auf einem Ständer oder am Haken, nicht in der Tasche unterm Bett. Eine Gitarre, die du siehst, wird gespielt." },
            { title: "Öffne Lektion eins", text: "Der [Gitarrenkurs](/learn/play/guitar) ist kostenlos und fängt bei null an." },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Was braucht ein Anfänger für Bluesgitarre?", a: "Eine Gitarre, die die Stimmung hält, ein Stimmgerät, ein paar Plektren und Ersatzsaiten. Elektrisch kommen ein kleiner Verstärker und ein Kabel dazu. Alles andere kann warten." },
    { q: "Sind Einsteigersets eine gute Idee?", a: "Manche schon. Schau zuerst, welche Gitarre drin ist. Steht es nicht auf dem Karton, such dir die Teile selbst aus. Mit der Liste oben dauert das zehn Minuten." },
    { q: "Kann ich E-Gitarre ohne Verstärker spielen?", a: "Ein paar Abende lang ja, in einem stillen Zimmer. Aber du hörst nicht, was deine Hand mit dem Ton macht, und das ist im Blues die halbe Lektion." },
  ],
};

export default body;
