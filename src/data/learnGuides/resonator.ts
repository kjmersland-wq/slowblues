import type { LearnGuideContent } from "./types";

export const RESONATOR_VS_ELECTRIC: LearnGuideContent = {
  sources: [
    { name: "Resonator guitar, Wikipedia", url: "https://en.wikipedia.org/wiki/Resonator_guitar" },
    { name: "Resonator Guitars 101, Premier Guitar", url: "https://www.premierguitar.com/gear/resonator-guitars-101" },
  ],
  text: {
    en: {
      lead: "If you want to play Delta blues at home, an ordinary acoustic you already own is enough. A resonator gives you the bark of the old records. An electric gives you the road from Clarksdale to Chicago. Here is how to choose without regret.",
      sections: [
        {
          heading: "What is a resonator?",
          blocks: [
            "It is a guitar with a thin metal cone inside, a bit like a loudspeaker. The strings shake the cone, and the cone throws the sound out. John Dopyera built the first ones in the 1920s because guitar players were drowned out by the rest of the band. Blues players heard something else in it: a guitar that could fill a room on its own, long before there was a socket in the wall.",
            "[Son House](artist:son-house), [Bukka White](artist:bukka-white) and [Tampa Red](artist:tampa-red) all played Nationals. Put on Son House, and you hear why. It is half guitar, half blacksmith.",
          ],
        },
        {
          heading: "Side by side",
          blocks: [
            {
              table: {
                columns: ["", "Resonator", "Wooden acoustic", "Electric"],
                rows: [
                  ["Sound", "Metallic, loud, short notes", "Warm, round, even", "Long notes, anything from clean to dirty"],
                  ["Slide", "Its home ground", "Fine", "Very good, sings longest"],
                  ["Fingerpicking", "Good, with bite", "Best", "Good"],
                  ["Bending", "Heavy", "Heavy", "Easy"],
                  ["Weight", "Metal bodies are heavy", "Light", "Medium"],
                  ["Decent from", "about €220", "about €180", "about €280 with amp"],
                  ["Listen to", "[Son House](artist:son-house)", "[Mississippi John Hurt](artist:mississippi-john-hurt)", "[Muddy Waters](artist:muddy-waters)"],
                ],
              },
            },
          ],
        },
        {
          heading: "Choose this one if",
          blocks: [
            {
              list: [
                "**You are just starting:** a wooden acoustic. It does everything, and you can put it in open tuning and play slide tonight.",
                "**You already play and dream of slide:** a resonator with a round neck.",
                "**You want to play in a band:** an electric. A resonator is hard to amplify next to drums without howling.",
                "**You live in a flat with thin walls:** an electric with headphones. A metal resonator is made to be loud, and it is.",
                "**You have stiff or sore hands:** an electric with thin strings, or slide in open tuning, where one finger can do the work of three.",
              ],
            },
          ],
        },
        {
          heading: "The trap: round neck or square neck",
          blocks: [
            "There are two kinds of resonator, and the shops do not always make it clear. **Round neck** is held and played like any guitar. That is the blues one. **Square neck** lies flat on your lap, with the strings high above the neck, and is mostly used in bluegrass and country.",
            "Do not trust the name. At the time of writing there is a guitar on sale with \"Delta Blues\" in its name and a square neck. Read the line that says neck shape before you pay.",
            "Next, the cone. **Biscuit** (one cone, National style) gives the hard Delta bark. **Spider** (Dobro style) is sweeter and more nasal. **Tricone** has three small cones and a longer, silkier note. For Delta blues, biscuit is the usual choice.",
          ],
        },
        {
          heading: "Our picks at three prices",
          blocks: [
            {
              gear: [
                { id: "yamaha-f370", text: "Not a resonator at all, and that is the point. With a slide and an open tuning you find out if this is for you." },
                { id: "harley-benton-n150ce", text: "An affordable resonator you can hold like a guitar, with a pickup for small gigs. Have it set up." },
                { id: "gretsch-honey-dipper", text: "Metal body, round neck, one cone. It is often out of stock, so ask before you travel." },
              ],
            },
            "New National guitars start at more than €3,000. They are wonderful, and you do not need one.",
            "The cheapest upgrade of all is a slide. A [glass slide](gear:dunlop-202-slide) costs little more than a set of strings. Glass is smooth and soft in tone, steel is brighter and harder. It should sit snugly on your ring finger or little finger without falling off when you shake your hand.",
          ],
        },
        {
          heading: "Try open G tonight",
          blocks: [
            {
              steps: [
                { title: "Tune down three strings", text: "Lowest E down to D, A down to G, and the highest E down to D. From low to high you now have D G D G B D." },
                { title: "Strum without touching anything", text: "That is a G chord. The guitar already knows the blues." },
                { title: "Lay the slide over the 5th fret", text: "Right above the metal, not behind it, and hardly press. That is your second chord, C. The 7th fret is the third, D." },
                { title: "Let the other fingers rest behind the slide", text: "They keep the rattle away." },
                { title: "Slide up to the 12th fret slowly", text: "Stop when your ear says so, not your eye. Shake your hand a little. There it is." },
              ],
            },
            "Tuning down is safe for the guitar. There is a [slide lesson in the guitar course](/learn/play/guitar) for the next step, and [Delta blues against Chicago blues](/guides/delta-blues-vs-chicago-blues) explains where the sound went afterwards.",
          ],
        },
      ],
      faq: [
        { q: "Do I need a resonator to play Delta blues?", a: "No. Charley Patton and Robert Johnson recorded on wooden guitars. A resonator adds volume and a metallic edge, but the style is in the right hand." },
        { q: "Can I play an ordinary guitar with a slide?", a: "Yes. If the slide knocks against the frets, press less or have the strings raised a little. A second, cheap guitar set up only for slide is a good use of an old instrument." },
        { q: "Is a resonator good for beginners?", a: "It can be, if it has a round neck and is set up well. But it is louder, heavier and less forgiving than a wooden acoustic, so most people are happier with one as their second guitar." },
      ],
    },
    no: {
      lead: "Vil du spille delta blues hjemme, holder det med den akustiske gitaren du kanskje alt har. En resonator gir deg bjeffet fra de gamle platene. En elektrisk gir deg veien fra Clarksdale til Chicago. Slik velger du uten å angre.",
      sections: [
        {
          heading: "Hva er en resonator?",
          blocks: [
            "Det er en gitar med en tynn metallkjegle inni, litt som en høyttaler. Strengene rister kjeglen, og kjeglen kaster lyden ut. John Dopyera bygde de første på 1920-tallet fordi gitaristene druknet i resten av orkesteret. Bluesfolk hørte noe annet i den: en gitar som kunne fylle et rom alene, lenge før det var stikkontakt i veggen.",
            "[Son House](artist:son-house), [Bukka White](artist:bukka-white) og [Tampa Red](artist:tampa-red) spilte alle på National. Sett på Son House, så hører du hvorfor. Det er halvt gitar, halvt smie.",
          ],
        },
        {
          heading: "Side om side",
          blocks: [
            {
              table: {
                columns: ["", "Resonator", "Akustisk i tre", "Elektrisk"],
                rows: [
                  ["Lyd", "Metallisk, høy, korte toner", "Varm, rund, jevn", "Lange toner, fra ren til skitten"],
                  ["Slide", "Hjemmebane", "Fint", "Veldig bra, synger lengst"],
                  ["Fingerspill", "Bra, med bitt", "Best", "Bra"],
                  ["Bending", "Tungt", "Tungt", "Lett"],
                  ["Vekt", "Metallkropp er tung", "Lett", "Middels"],
                  ["Brukbar fra", "ca. 220 euro", "ca. 180 euro", "ca. 280 euro med forsterker"],
                  ["Hør på", "[Son House](artist:son-house)", "[Mississippi John Hurt](artist:mississippi-john-hurt)", "[Muddy Waters](artist:muddy-waters)"],
                ],
              },
            },
          ],
        },
        {
          heading: "Velg denne hvis",
          blocks: [
            {
              list: [
                "**Du er helt fersk:** en akustisk i tre. Den klarer alt, og du kan stemme den om og spille slide i kveld.",
                "**Du spiller allerede og drømmer om slide:** en resonator med rund hals.",
                "**Du vil spille i band:** en elektrisk. En resonator er vanskelig å forsterke ved siden av trommer uten at det hyler.",
                "**Du bor i leilighet med tynne vegger:** en elektrisk med hodetelefoner. En resonator i metall er laget for å være høy, og det er den.",
                "**Du har stive eller vonde hender:** en elektrisk med tynne strenger, eller slide i åpen stemming, der én finger gjør jobben til tre.",
              ],
            },
          ],
        },
        {
          heading: "Fella: rund eller firkantet hals",
          blocks: [
            "Det finnes to typer resonator, og butikkene sier det ikke alltid tydelig. **Rund hals** (round neck) holdes og spilles som en vanlig gitar. Det er den til blues. **Firkantet hals** (square neck) ligger flatt i fanget med strengene høyt over halsen, og brukes mest i bluegrass og country.",
            "Ikke stol på navnet. I skrivende stund selges det en gitar med «Delta Blues» i navnet og firkantet hals. Les linja om halsform før du betaler.",
            "Så er det kjeglen. **Biscuit** (én kjegle, National-stil) gir det harde delta-bjeffet. **Spider** (Dobro-stil) er søtere og mer nasal. **Tricone** har tre små kjegler og en lengre, silkemyk tone. Til delta blues er biscuit det vanlige valget.",
          ],
        },
        {
          heading: "Våre valg i tre prisklasser",
          blocks: [
            {
              gear: [
                { id: "yamaha-f370", text: "Slett ikke en resonator, og det er hele poenget. Med en slide og åpen stemming finner du ut om dette er noe for deg." },
                { id: "harley-benton-n150ce", text: "En rimelig resonator du kan holde som en gitar, med mikrofon til små spillejobber. Få den justert." },
                { id: "gretsch-honey-dipper", text: "Metallkropp, rund hals, én kjegle. Den er ofte utsolgt, så spør før du reiser." },
              ],
            },
            "Nye National-gitarer starter på over 3000 euro. De er nydelige, og du trenger ingen.",
            "Den billigste oppgraderingen av alle er en slide. En [glass-slide](gear:dunlop-202-slide) koster lite mer enn et strengesett. Glass er glatt og mykt i klangen, stål er lysere og hardere. Den skal sitte godt på ringfingeren eller lillefingeren uten å falle av når du rister på hånda.",
          ],
        },
        {
          heading: "Prøv åpen G i kveld",
          blocks: [
            {
              steps: [
                { title: "Stem ned tre strenger", text: "Den laveste E-en ned til D, A ned til G, og den høyeste E-en ned til D. Fra lav til høy har du nå D G D G H D. (På engelsk heter H-strengen B.)" },
                { title: "Slå an uten å røre noe", text: "Det er en G-akkord. Gitaren kan allerede blues." },
                { title: "Legg sliden over 5. bånd", text: "Rett over metallet, ikke bak det, og nesten uten å trykke. Det er den andre akkorden, C. På 7. bånd ligger den tredje, D." },
                { title: "La de andre fingrene hvile bak sliden", text: "De holder raslingen unna." },
                { title: "Skli sakte opp til 12. bånd", text: "Stopp når øret sier fra, ikke øyet. Rist litt på hånda. Der er den." },
              ],
            },
            "Det er trygt for gitaren å stemme ned. I [gitarkurset](/learn/play/guitar) er det en slide-leksjon som er neste skritt, og [Delta blues mot Chicago blues](/guides/delta-blues-vs-chicago-blues) forteller hvor lyden tok veien etterpå.",
          ],
        },
      ],
      faq: [
        { q: "Må jeg ha resonator for å spille delta blues?", a: "Nei. Charley Patton og Robert Johnson spilte inn på tregitarer. En resonator gir volum og en metallisk kant, men stilen sitter i høyrehånda." },
        { q: "Kan jeg spille slide på en vanlig gitar?", a: "Ja. Slår sliden mot båndene, trykk mindre eller få hevet strengene litt. En ekstra, billig gitar satt opp bare for slide er god bruk av et gammelt instrument." },
        { q: "Passer en resonator for nybegynnere?", a: "Den kan gjøre det, hvis den har rund hals og er godt justert. Men den er høyere, tyngre og mindre tilgivende enn en akustisk i tre, så de fleste er gladere for den som gitar nummer to." },
      ],
    },
  },
};
