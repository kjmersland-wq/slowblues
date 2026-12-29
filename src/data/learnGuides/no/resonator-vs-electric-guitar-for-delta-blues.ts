import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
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
              ["For å komme i gang", "Midt imellom", "Billigst", "Dyrest, siden du trenger forsterker"],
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
            { id: "hartwood-electro-resonator", text: "En rimelig resonator du kan holde som en gitar, med mikrofon til små spillejobber. Få den justert." },
            { id: "gretsch-honey-dipper", text: "Metallkropp, rund hals, én kjegle. Den er ofte utsolgt, så spør før du reiser." },
          ],
        },
        "Nye National-gitarer koster mange ganger så mye. De er nydelige, og du trenger ingen.",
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
        { figure: "slide" },
      ],
    },
  ],
  faq: [
    { q: "Må jeg ha resonator for å spille delta blues?", a: "Nei. Charley Patton og Robert Johnson spilte inn på tregitarer. En resonator gir volum og en metallisk kant, men stilen sitter i høyrehånda." },
    { q: "Kan jeg spille slide på en vanlig gitar?", a: "Ja. Slår sliden mot båndene, trykk mindre eller få hevet strengene litt. En ekstra, billig gitar satt opp bare for slide er god bruk av et gammelt instrument." },
    { q: "Passer en resonator for nybegynnere?", a: "Den kan gjøre det, hvis den har rund hals og er godt justert. Men den er høyere, tyngre og mindre tilgivende enn en akustisk i tre, så de fleste er gladere for den som gitar nummer to." },
  ],
};

export default body;
