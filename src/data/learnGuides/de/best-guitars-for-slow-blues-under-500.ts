import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Slow Blues verlangt keine teure Gitarre. Er verlangt einen Ton, der eine Weile in der Luft stehen bleibt. Hier sind sechs Gitarren in Strat-, Tele-, Les-Paul- und 335-Form, alle neu unter 500 Euro, als wir Ende 2026 bei Thomann nachgesehen haben.",
  sections: [
    {
      heading: "Was Slow Blues von der Gitarre verlangt",
      blocks: [
        "Im langsamen Tempo kannst du dich nirgends verstecken. Du spielst weniger Töne, und jeder muss mehr tragen.",
        {
          list: [
            "**Ein langer Ton.** Schlag einen auf der 3. Saite um den 9. Bund an und zähl mit. Stirbt er, bevor du bei vier bist, probier eine andere Gitarre.",
            "**Leichte Bendings.** Du ziehst die Saiten in jeder einzelnen Phrase. Ein 9er- oder 10er-Satz und ein glatter Hals schonen die Finger.",
            "**Ein guter Halstonabnehmer.** Dort wohnt die runde, warme Stimme. Probier ihn, bevor du den am Steg probierst.",
            "**Eine Stimmung, die hält.** Zieh zehnmal kräftig und prüf nach. In einem langsamen Song haben alle Zeit, es zu hören.",
          ],
        },
      ],
    },
    {
      heading: "Vier Formen, vier Stimmen",
      blocks: [
        {
          table: {
            columns: ["Form", "Stimme", "Hör dir an", "Denk daran"],
            rows: [
              [
                "Stratocaster",
                "Klar und gläsern, mit Zwischentönen",
                "[Buddy Guy](artist:buddy-guy)",
                "Das Vibratosystem kann sich verstimmen. Lass den Hebel am Anfang im Koffer.",
              ],
              [
                "Telecaster",
                "Trocken und direkt",
                "[Albert Collins](artist:albert-collins)",
                "Sie deckt keinen schlampigen Finger zu.",
              ],
              [
                "Les Paul",
                "Dicke, lange Töne",
                "[Freddie King](artist:freddie-king) am Anfang, mit einer Goldtop von 1954",
                "Hängt oft schwerer an der Schulter.",
              ],
              [
                "335, halbhohl",
                "Warm und luftig",
                "[Freddie King](artist:freddie-king) später, mit einer ES-345",
                "Großer Korpus. Dicht vor einem lauten Verstärker kann sie pfeifen.",
              ],
            ],
          },
        },
        "Die ersten beiden haben etwas längere Saiten, rund 648 Millimeter gegen 628. Darum fühlen sich die Fender-Formen eine Spur straffer an und die Gibson-Formen eine Spur weicher.",
      ],
    },
    {
      heading: "Sechs Gitarren unter 500 Euro",
      blocks: [
        {
          gear: [
            { id: "harley-benton-st62", text: "Drei Single Coils und die klassische Form für kleines Geld. Fang mit dem Halstonabnehmer an und dreh die Höhen etwas zurück." },
            { id: "harley-benton-te52", text: "Zwei Single Coils, ein Korpus aus Esche und ein fester Steg. Keine hier lässt sich leichter in Stimmung halten." },
            { id: "harley-benton-sc450-p90", text: "Zwei P-90-Tonabnehmer: fetter als eine Strat, rauer als ein Humbucker. Viel alter Blues wohnt genau da." },
            { id: "harley-benton-hb35plus", text: "Halbhohl, mit einem massiven Block in der Mitte und zwei Humbuckern. Zieh den Volume-Regler hoch, dann werden sie zu Single Coils. Unsere erste Wahl für Slow Blues in dieser Preisklasse." },
            { id: "yamaha-pacifica-112", text: "Zwei Single Coils und ein Humbucker. Die richtige, wenn du noch nicht weißt, was für ein Gitarrist in dir steckt." },
            { id: "squier-cv60-strat", text: "Die teuerste der sechs. Drei Alnico-Single-Coils und ein Steg nach altem Vorbild, für alle, die schon wissen, dass es eine Strat sein muss." },
          ],
        },
        "Preise bewegen sich und sind von Land zu Land verschieden. Schau also nach dem aktuellen Preis, bevor du dich verliebst.",
      ],
    },
    {
      heading: "Welche ist deine?",
      blocks: [
        {
          list: [
            "**Du willst eine warme Gitarre für Slow Blues:** die HB-35Plus.",
            "**Du willst möglichst wenig Ärger:** die TE-52.",
            "**Du willst von allem etwas spielen:** die Pacifica.",
            "**Du brauchst auch noch einen Verstärker:** die ST-62 oder die SC-450, und der Rest geht in den [Verstärker](/learn/instruments/blues-amp-buying-guide).",
          ],
        },
        "Du kannst dich zwischen den beiden Fender-Formen nicht entscheiden? Wir haben [Telecaster und Stratocaster](/learn/instruments/telecaster-vs-stratocaster-for-blues) nebeneinandergestellt.",
      ],
    },
    {
      heading: "Woran die günstigen sparen",
      blocks: [
        "Eine Gitarre in dieser Preisklasse bauen größtenteils Maschinen, und das klappt gut. Gespart wird eher im Kleinen: bei Mechaniken, Sattel, Bundenden und der Sorgfalt beim Einstellen. Das alles lässt sich später richten. Ein verdrehter Hals nicht, also [prüf zuerst den Hals](/learn/instruments/best-blues-guitar-for-beginners).",
      ],
    },
    {
      heading: "So bringst du eine günstige Gitarre zum Singen",
      blocks: [
        {
          steps: [
            { title: "Lass sie einstellen", text: "Ein Gitarrenbauer stellt Hals, Saitenlage und Oktavreinheit ein. Besser kannst du Geld in eine günstige Gitarre nicht stecken." },
            { title: "Zieh frische Saiten auf", text: "Ein neuer [10er-Satz](gear:daddario-exl110) weckt eine Gitarre auf, die lange an der Ladenwand hing." },
            { title: "Dreh die Lautstärke auf 7 zurück", text: "Dann hast du noch Luft nach oben, wenn das Solo kommt." },
            { title: "Spiel einen Durchgang mit fünf Tönen", text: "Lass den Rest leer. [So spielst du Slow Blues](/learn/play/how-to-play-slow-blues) zeigt dir, wie das geht." },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Reicht eine Harley Benton für Blues?", a: "Ja, zum Lernen und auch für die Bühne. Harley Benton ist die Hausmarke von Thomann, du kannst sie also nicht in jedem Laden ausprobieren. Nutz die Rückgabefrist, um Hals, Bünde und Stimmung gründlich zu prüfen." },
    { q: "Welche Tonabnehmer passen am besten zu Slow Blues?", a: "Die, mit denen du weniger Töne spielst. Humbucker und P-90 geben einen dickeren Ton, Single Coils einen klareren. Fang für Slow Blues mit dem Tonabnehmer am Hals an." },
    { q: "Bekomme ich für 500 Euro eine echte Fender oder Gibson?", a: "Neu kaum. Gebraucht manchmal eine Fender. Squier gehört zu Fender und Epiphone zu Gibson, und ihre Gitarren folgen denselben Formen." },
  ],
};

export default body;
