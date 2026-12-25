import type { LearnGuideContent } from "./types";

export const BEGINNER_GUITAR: LearnGuideContent = {
  sources: [
    { name: "How to choose your first electric guitar, Thomann", url: "https://www.thomannmusic.com/blog/learn/how-to-choose-your-first-electric-guitar/" },
  ],
  text: {
    en: {
      lead: "The best blues guitar for a beginner stays in tune, does not hurt to play and makes you want to pick it up. The logo matters much less. Here is how to find that guitar for the money you have.",
      sections: [
        {
          heading: "Acoustic or electric?",
          blocks: [
            "Go by the records you love. If it is [Mississippi John Hurt](artist:mississippi-john-hurt) or [Robert Johnson](artist:robert-johnson), buy an acoustic. If it is [B.B. King](artist:bb-king), [Buddy Guy](artist:buddy-guy) or [Stevie Ray Vaughan](artist:stevie-ray-vaughan), buy an electric. There is no rule that says you must start on an acoustic to earn the electric.",
            {
              table: {
                columns: ["", "Acoustic", "Electric"],
                rows: [
                  ["Sound", "Delta, Piedmont, country blues", "Chicago, Texas, slow blues"],
                  ["Fingertips", "Harder: thicker strings", "Easier: thinner strings"],
                  ["Bending notes", "Hard work", "What it was made for"],
                  ["Extra cost", "Nothing", "Amp and cable, from about €110"],
                  ["At night", "Quiet picking", "Headphones"],
                ],
              },
            },
          ],
        },
        {
          heading: "Our picks at three prices",
          blocks: [
            "One new guitar for each budget, all common enough to find used as well.",
            {
              gear: [
                { id: "harley-benton-te52", text: "The Telecaster shape has two pickups, one switch and no spring bridge to fight with, so it is easy to tune. With a small amp you are playing for about €280." },
                { id: "yamaha-pacifica-112", text: "Two single coils and a humbucker, so it goes from thin and stinging to thick and warm. A guitar you can keep for years." },
                { id: "epiphone-es335", text: "Semi-hollow, two humbuckers, a warm voice that loves slow blues. The body is big: try it sitting down if you are small." },
              ],
            },
            "Prefer acoustic? The [Yamaha F370](gear:yamaha-f370) at about €180 is a sound first guitar, and the [Yamaha FG800](gear:yamaha-fg800) at about €330 has a solid top and more tone.",
          ],
        },
        {
          heading: "What a blues player should listen for",
          blocks: [
            {
              list: [
                "**Pickups.** Single coils are bright and snap back at you. Humbuckers are thicker and quieter. Both are blues: think [Albert Collins](artist:albert-collins) and his Telecaster against [Freddie King](artist:freddie-king) and his Gibson.",
                "**Strings.** Start with a set of 9s or 10s on an electric and light strings on an acoustic. Heavy strings do not give you soul, only blisters.",
                "**Action.** That is the height of the strings above the frets. Too high hurts, too low buzzes. A repairer can fix it in an hour.",
                "**Sustain.** Play one note and let it ring. In slow blues you live inside that one note.",
              ],
            },
          ],
        },
        {
          heading: "The five-minute check in the shop",
          blocks: [
            {
              steps: [
                { title: "Tune it", text: "Then bend a string hard ten times and check again. A small drift is normal on new strings. A big one is not." },
                { title: "Play every fret", text: "Slowly, on every string. Listen for dead notes and buzz, most of all from the 5th to the 12th fret." },
                { title: "Look down the neck", text: "From the body towards the head. It should be almost straight, with no twist." },
                { title: "Feel the edges", text: "Run your hand along the side of the neck. Sharp fret ends will annoy you every single day." },
                { title: "Turn every knob", text: "Crackling can often be cured with contact cleaner. Silence is a repair bill." },
              ],
            },
            "Cannot play yet? Bring a friend who does, or ask someone in the shop to play it while you listen from the other side. A good shop does that gladly.",
          ],
        },
        {
          heading: "Mistakes most of us make",
          blocks: [
            {
              list: [
                "**Spending it all on the guitar.** You also need a tuner (a free app is fine), a strap, picks, spare strings, and for electric an amp and a cable. Set aside €30 to €150.",
                "**Buying the hero's guitar.** The hero's hands are not included.",
                "**The cheapest full pack.** Some are fine, many have an amp that makes everything sound like a wasp in a tin. Choose the guitar first.",
                "**Waiting for the perfect one.** [Hound Dog Taylor](artist:hound-dog-taylor) made glorious noise on a cheap Japanese guitar through an amp with cracked speakers.",
              ],
            },
          ],
        },
        {
          heading: "The first evening",
          blocks: [
            "Tune up with the tones below, sit down, and play one low E slowly while your foot taps. Then go to [lesson one of the guitar course](/learn/play/guitar). It costs nothing and starts with how you hold the thing.",
            { tool: "tuner" },
          ],
        },
      ],
      faq: [
        { q: "Is a Stratocaster or a Les Paul better for blues?", a: "Both have made great blues records. A Strat-type guitar is lighter and brighter, a Les Paul type is heavier and thicker in tone. Try both, and take the one that is comfortable for half an hour." },
        { q: "What size guitar does a 12-year-old need?", a: "Most 12-year-olds manage a full-size electric. If the arm has to stretch over a big acoustic body, choose a smaller body or a three-quarter guitar." },
        { q: "Can I learn blues on a classical guitar with nylon strings?", a: "You can learn chords, rhythm and the 12-bar form on it. Bending and slide work badly on nylon, so change to steel strings on a steel-string guitar when you can. Never put steel strings on a classical guitar, because the neck may not take the pull." },
        { q: "How long before I can play a blues song?", a: "With fifteen minutes most days, a slow 12-bar with three chords is within reach in about two months. It will be slow and a bit rough, and it will be blues." },
      ],
    },
    no: {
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
    },
  },
};
