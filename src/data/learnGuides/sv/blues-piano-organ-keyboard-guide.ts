import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Piano, orgel eller båda i ett? Hur många tangenter, vilken förstärkare, och vad gör alla reglage? Här är det du behöver för att köpa rätt och ställa in ett äkta bluesljud.",
  sections: [
    {
      id: "choose",
      heading: "Vad vill du spela?",
      blocks: [
        {
          table: {
            columns: ["", "Digitalpiano", "Orgel eller ”klon”", "Scenkeyboard"],
            rows: [
              ["Tangenter", "88, tunga, med hammare", "61, lätta, snabba", "61 till 88, mittemellan"],
              ["Styrkor", "Pianokänsla, övning hemma", "Hammondljud och Leslie", "Allt i en låda på spelningen"],
              ["Svaghet", "Orgeltrick går trögt", "Dåligt för pianostycken", "Dyrare, fler menyer"],
              ["Passar", "Dig som vill bli pianist", "Dig som drömmer om en B-3", "Dig som spelar i band"],
            ],
          },
        },
        "Tvekar du, välj digitalpiano. Fingrar som är vana vid tunga tangenter klarar lätta. Tvärtom gör ont.",
      ],
    },
    {
      id: "piano",
      heading: "Piano till hemmet",
      blocks: [
        "Leta efter 88 vägda tangenter, pedalingång och hörlursutgång. Antalet ljud betyder nästan ingenting. Du kommer att använda tre.",
        {
          gear: [
            { id: "casio-cdp-s110", text: "88 tangenter med hammarmekanik i ett smalt hölje. Allt du behöver de första åren." },
            { id: "roland-fp-10", text: "Ett steg upp i hur tangenterna känns under fingrarna." },
            { id: "roland-fp-40", text: "Bättre högtalare och fler ljud, för hemmet och små scener." },
          ],
        },
        "**Har du ett gammalt akustiskt piano?** Låt stämma det en eller två gånger om året, och håll det borta från element, yttervägg och sol. Lite sliten klang är inget fel i blues. Det är en egenskap.",
      ],
    },
    {
      id: "organ",
      heading: "Orgelljudet",
      blocks: [
        { photo: "hammond-b3", caption: "En Hammond B-3 från 1958 på instrumentmuseet i Phoenix. En sådan väger gott och väl över hundra kilo. Det är därför ”kloner” finns." },
        "Hammond byggde B-3 från 1955 till 1974. Inuti snurrar 96 små metallhjul framför magneter, och drawbars blandar dem. Bredvid står en Leslie, en låda där ljudet bokstavligen går runt. I dag får du det i något du kan bära under armen.",
        {
          gear: [
            { id: "yamaha-reface-yc", text: "37 små tangenter, nio drawbars, roterande högtalareffekt och inbyggda högtalare. Går på batteri. En leksak som inte är en leksak." },
            { id: "nord-electro-7-61", text: "Orgel med riktiga drawbars, piano och fler ljud i samma lätta låda. Gjord för folk som spelar ute." },
            { id: "crumar-mojo", text: "Byggd som en riktig tonhjulsorgel, med orgeltangenter och drawbars. Bara nio kilo." },
          ],
        },
      ],
    },
    {
      id: "drawbars",
      heading: "Ställ in orgeln",
      blocks: [
        { figure: "drawbars" },
        {
          steps: [
            { title: "Börja med 888000000", text: "De tre första drawbars helt ute, resten inne." },
            { title: "Slå på percussion", text: "Tredje övertonen, kort och mjuk. Den ger ploppet framför varje ton." },
            { title: "Vibrato/chorus", text: "Av för tydligt ljud, C-3 för det stora, varma." },
            { title: "Leslie", text: "Långsamt först. Snabbt bara när det ska lyfta." },
            { title: "Distorsion", text: "Lite. Det ska morra när pedalen är i botten, inte hela tiden." },
          ],
        },
        "**Ingen Leslieeffekt på instrumentet?** Leta efter ”rotary” i menyn eller på förstärkaren. Använd långsamt läge och lite av den.",
      ],
    },
    {
      id: "sound",
      heading: "Ställ in pianoljudet",
      blocks: [
        {
          table: {
            columns: ["Känsla", "Ljud", "Inställning"],
            rows: [
              ["Chicago", "Akustiskt piano, gärna ”upright”", "Ta bort lite bas, lyft mellanregistret, lite klang"],
              ["Soul och slow", "Elpiano", "Långsamt tremolo, lite distorsion"],
              ["Balladen", "Flygel", "Rumsklang, och spela svagt"],
              ["Boogie", "Piano med hård anslagskurva", "Ingen klang, tydlig diskant"],
            ],
          },
        },
        "Leta upp ”touch” eller ”velocity” i menyn. Spelar du svagt och allt låter dött, välj lättare. Skriker allt, välj tyngre. Det tar en minut och förändrar instrumentet.",
      ],
    },
    {
      id: "setup",
      heading: "Ställ upp det rätt",
      blocks: [
        {
          list: [
            "**Höjden:** underarmarna ska vara vågräta när fingrarna vilar på tangenterna.",
            "**Stående:** samma regel. Böj inte handlederna uppåt för att nå.",
            "**Orgel och piano ihop:** orgeln överst, lite lutad mot dig.",
            "**Pedalen:** lägg den på en gummimatta eller tejpa fast den. Annars rymmer den i takt fem.",
            "**Fungerar pedalen baklänges?** Stäng av instrumentet, sätt i pedalen, och slå på igen utan att trampa på den.",
          ],
        },
        {
          gear: [
            { id: "keyboard-stand", text: "X-stativ som går att fälla ihop. Hitta rätt höjd och märk hålet med tejp." },
            { id: "sustain-pedal", text: "En pedal med pianokänsla. De små fyrkanterna som följer med glider alltid iväg." },
          ],
        },
      ],
    },
    {
      id: "amps",
      heading: "Förstärkare till tangenter",
      blocks: [
        "Använd inte gitarrförstärkare till piano. Den är gjord för att färga ljudet och gör pianot grumligt. Till orgel kan det däremot låta fantastiskt.",
        {
          gear: [
            { id: "dka-80-amp", text: "80 watt, 10 tums högtalare och Bluetooth. För hemmet och små rep." },
            { id: "vox-vx50-kb", text: "50 watt med tre kanaler och mikrofoningång i en låda du bär i en hand." },
            { id: "roland-kc-400", text: "150 watt, 12 tums högtalare och fyra kanaler. Hänger med en trummis." },
          ],
        },
        "Spelar du genom ett PA behöver du bara en liten förstärkare som egen monitor, eller ingen alls.",
      ],
    },
    {
      id: "connect",
      heading: "Koppla in",
      blocks: [
        {
          steps: [
            { title: "Mono eller stereo", text: "Har du bara en kabel, sätt den i utgången märkt L/MONO. Tar du R tappar du halva pianot." },
            { title: "Till förstärkare", text: "Vanlig telekabel, helst under sex meter." },
            { title: "Till PA", text: "Telekabel till en DI-box och mikrofonkabel därifrån till mixern. Då slipper du brum." },
            { title: "Volym", text: "Runt tre fjärdedelar på instrumentet, och resten på förstärkaren." },
            { title: "Ordning", text: "Slå på instrumentet först och förstärkaren sist. Av i omvänd ordning." },
          ],
        },
        {
          gear: [
            { id: "behringer-di100", text: "DI-boxen som ligger i hälften av alla kabelväskor i världen." },
          ],
        },
        "[Scenguiden](/learn/instruments/blues-band-stage-setup) visar hela bandet ihopkopplat.",
      ],
    },
    {
      id: "used",
      heading: "Köper du begagnat?",
      blocks: [
        {
          list: [
            "Tryck ner varenda tangent, svagt och hårt. Alla ska svara lika.",
            "Dra i alla drawbars och vrid på alla rattar medan det låter. Lyssna efter knaster.",
            "Kolla att strömförsörjningen följer med. Den är ofta det som saknas.",
            "Äkta Hammond: fråga när den senast fick olja, och ta med tre starka vänner.",
          ],
        },
        "Redo? [Lär dig bluespiano och orgel](/learn/play/blues-piano-and-organ) börjar med två fingrar.",
      ],
    },
  ],
  faq: [
    { q: "Hur många tangenter behöver jag till blues?", a: "88 om du vill lära dig piano, 61 om du vill spela orgel eller stå på en liten scen. Med färre än 49 får vänsterhanden snabbt slut på plats." },
    { q: "Måste tangenterna vara vägda?", a: "Till piano ja, helst med hammarmekanik. Till orgel nej. Orgelspel bygger på snabba, lätta tangenter." },
    { q: "Vad är en Leslie?", a: "En högtalarlåda där horn och trumma roterar, så ljudet svävar runt i rummet. De flesta moderna orglar har en digital version inbyggd." },
    { q: "Kan jag använda gitarrförstärkare till keyboard?", a: "Till orgel kan det vara underbart. Till piano blir det grumligt. En keyboardförstärkare eller en aktiv högtalare är rätt verktyg." },
  ],
};

export default body;
