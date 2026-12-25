import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Den beste bluesgitaren for en nybegynner holder stemmingen, gjør ikke vondt å spille på og gir deg lyst til å ta den fram. Logoen betyr mye mindre. Slik finner du den gitaren for pengene du har.",
  sections: [
    {
      heading: "Akustisk eller elektrisk?",
      blocks: [
        "Gå etter platene du er glad i. Er det [Mississippi John Hurt](artist:mississippi-john-hurt) eller [Robert Johnson](artist:robert-johnson), kjøp akustisk. Er det [B.B. King](artist:bb-king), [Buddy Guy](artist:buddy-guy) eller [Stevie Ray Vaughan](artist:stevie-ray-vaughan), kjøp elektrisk. Ingen regel sier at du må gjennom en akustisk for å gjøre deg fortjent til den elektriske.",
        {
          table: {
            columns: ["", "Akustisk", "Elektrisk"],
            rows: [
              ["Lyd", "Delta, Piedmont, country blues", "Chicago, Texas, slow blues"],
              ["Fingertupper", "Tyngre: tykkere strenger", "Lettere: tynnere strenger"],
              ["Bending", "Hardt arbeid", "Det den er laget for"],
              ["Ekstra kostnad", "Ingenting", "Forsterker og kabel, fra ca. 110 euro"],
              ["Om natta", "Stille plukking", "Hodetelefoner"],
            ],
          },
        },
      ],
    },
    {
      heading: "Våre valg i tre prisklasser",
      blocks: [
        "Én ny gitar til hvert budsjett. Alle er så vanlige at du også finner dem brukt.",
        {
          gear: [
            { id: "harley-benton-te52", text: "Telecaster-formen har to mikrofoner, én bryter og ingen fjærstol å slåss med, så den er lett å stemme. Med en liten forsterker spiller du for rundt 280 euro." },
            { id: "yamaha-pacifica-112", text: "To single coils og en humbucker, så den går fra tynn og stikkende til tykk og varm. En gitar du kan beholde i årevis." },
            { id: "epiphone-es335", text: "Halvhul, to humbuckere og en varm stemme som elsker slow blues. Kroppen er stor: prøv den sittende hvis du er liten." },
          ],
        },
        "Vil du heller ha akustisk? [Yamaha F370](gear:yamaha-f370) til rundt 180 euro er en god førstegitar, og [Yamaha FG800](gear:yamaha-fg800) til rundt 330 euro har heltre lokk og mer klang.",
      ],
    },
    {
      heading: "Dette bør en bluesmusiker lytte etter",
      blocks: [
        {
          list: [
            "**Mikrofoner.** Single coils er lyse og svarer kjapt. Humbuckere er tykkere og støyer mindre. Begge er blues: tenk på [Albert Collins](artist:albert-collins) med Telecasteren og [Freddie King](artist:freddie-king) med Gibsonen.",
            "**Strenger.** Begynn med 9- eller 10-sett på elektrisk og tynne strenger på akustisk. Tykke strenger gir deg ikke sjel, bare vannblemmer.",
            "**Strengehøyde.** Altså hvor høyt strengene ligger over båndene. For høyt gjør vondt, for lavt gir surring. En reparatør ordner det på en time.",
            "**Sustain.** Spill én tone og la den stå. I slow blues er det inni den ene tonen du bor.",
          ],
        },
      ],
    },
    {
      heading: "Fem minutters sjekk i butikken",
      blocks: [
        {
          steps: [
            { title: "Stem den", text: "Bend så en streng hardt ti ganger og sjekk igjen. Litt drift er normalt med nye strenger. Mye er det ikke." },
            { title: "Spill hvert bånd", text: "Sakte, på alle strengene. Lytt etter døde toner og surring, mest fra 5. til 12. bånd." },
            { title: "Se langs halsen", text: "Fra kroppen mot hodet. Den skal være nesten rett og ikke vridd." },
            { title: "Kjenn på kantene", text: "Dra hånda langs siden av halsen. Skarpe båndender irriterer deg hver eneste dag." },
            { title: "Vri på alle knottene", text: "Spraking kan ofte kureres med kontaktspray. Er det helt stille, får du en reparasjonsregning." },
          ],
        },
        "Kan du ikke spille ennå? Ta med en venn som kan, eller be noen i butikken spille mens du lytter fra den andre siden. En god butikk gjør det med glede.",
      ],
    },
    {
      heading: "Feil de fleste av oss gjør",
      blocks: [
        {
          list: [
            "**Å bruke alt på gitaren.** Du trenger også stemmeapparat (en gratis app er fin), reim, plekter, ekstra strenger, og til elektrisk en forsterker og en kabel. Sett av 30 til 150 euro.",
            "**Å kjøpe gitaren til helten.** Hendene til helten følger ikke med.",
            "**Den billigste komplette pakka.** Noen er greie, mange har en forsterker som får alt til å låte som en veps i en blikkboks. Velg gitaren først.",
            "**Å vente på den perfekte.** [Hound Dog Taylor](artist:hound-dog-taylor) laget herlig bråk på en billig japansk gitar gjennom en forsterker med sprukne høyttalere.",
          ],
        },
      ],
    },
    {
      id: "amp-settings",
      heading: "Slik stiller du forsterkeren til blues",
      blocks: [
        "Bluestonen bor akkurat der forsterkeren begynner å gi etter: ren når du spiller mykt, litt rufsete når du tar i. Dette er et sted å begynne, ikke en fasit. Rommet, høyttaleren og hendene dine bestemmer resten.",
        { figure: "amp" },
        {
          steps: [
            { title: "Sett alt på midten først", text: "Bass, mellomtone og diskant rett opp. Skru av effektene, og hør hva du faktisk har." },
            { title: "Skru opp gain til tonen sprekker litt", text: "Stopp der. Mindre enn du tror. For mye gain gjør at hver tone låter likt, uansett hva hånda sier." },
            { title: "Løft mellomtonen før du rører bass og diskant", text: "Det er der gitaren synger. For lite mellomtone låter flott alene og blir borte i et band." },
            { title: "Sett volumet til slutt", text: "En rørforsterker våkner når den får jobbe litt. Hjemme er en liten forsterker derfor en venn." },
          ],
        },
        {
          table: {
            columns: ["", "Single coil", "Humbucker"],
            rows: [
              ["Gain", "Litt mer", "Litt mindre, den dytter hardere fra før"],
              ["Bass", "Omtrent midt på", "Litt ned, særlig på halsmikrofonen"],
              ["Diskant", "Litt ned hvis det stikker", "Litt opp hvis det er mørkt"],
            ],
          },
        },
        {
          list: [
            "**Mikrofonvelgeren.** Halsmikrofonen er varm og rund, perfekt til slow blues. Stallmikrofonen er skarpere og skjærer gjennom når du vil bli hørt.",
            "**Volumknotten på gitaren.** Den er den beste effektpedalen du eier. Skru ned til 6 eller 7 mens noen synger, og opp til 10 når det er din tur.",
            "**Toneknotten.** Skru den litt ned hvis tonen er spiss. Den er ikke der til pynt.",
          ],
        },
        "Låter det tynt og surrete, har du trolig for mye gain og for lite mellomtone. Det gjelder oss alle en gang i blant.",
        "Mangler du forsterkeren? Se [guiden til bluesforsterkere](/learn/instruments/blues-amp-buying-guide).",
      ],
    },
    {
      heading: "Den første kvelden",
      blocks: [
        "Stem gitaren med tonene under, sett deg ned, og spill én lav E sakte mens foten tramper. Gå så til [første leksjon i gitarkurset](/learn/play/guitar). Det koster ingenting og begynner med hvordan du holder den.",
        { tool: "tuner" },
      ],
    },
  ],
  faq: [
    { q: "Er Stratocaster eller Les Paul best til blues?", a: "Begge har laget store bluesplater. En gitar av Strat-typen er lettere og lysere, en av Les Paul-typen er tyngre og tykkere i klangen. Prøv begge, og ta den som er god å holde i en halvtime." },
    { q: "Hvilken gitarstørrelse trenger en 12-åring?", a: "De fleste 12-åringer klarer en elektrisk gitar i full størrelse. Må armen strekkes over en stor akustisk kropp, velg en mindre kropp eller en trekvart gitar." },
    { q: "Kan jeg lære blues på en klassisk gitar med nylonstrenger?", a: "Du kan lære akkorder, rytme og 12-bar-formen på den. Bending og slide fungerer dårlig på nylon, så bytt til en gitar bygd for stålstrenger når du kan. Sett aldri stålstrenger på en klassisk gitar, for halsen tåler kanskje ikke draget." },
    { q: "Hvor lang tid tar det før jeg kan spille en blueslåt?", a: "Med et kvarter de fleste dager er en langsom 12-bar med tre akkorder innen rekkevidde på rundt to måneder. Den blir langsom og litt ru, og den blir blues." },
  ],
};

export default body;
