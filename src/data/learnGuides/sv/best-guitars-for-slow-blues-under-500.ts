import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Slow blues kräver ingen dyr gitarr. Den kräver en ton som kan hänga kvar i luften ett tag. Här är sex gitarrer i Strat-, Tele-, Les Paul- och 335-form, alla under 500 euro nya när vi kollade hos Gear4music i slutet av 2026.",
  sections: [
    {
      heading: "Vad slow blues kräver av gitarren",
      blocks: [
        "I långsamt tempo finns det ingenstans att gömma sig. Du spelar färre toner, och var och en måste bära mer.",
        {
          list: [
            "**En lång ton.** Slå an en på tredje strängen runt nionde bandet och räkna. Dör den innan du kommit till fyra, prova en annan gitarr.",
            "**Lätta bends.** Du kommer att trycka på strängarna i varenda fras. Ett 9- eller 10-set och en slät hals skonar fingrarna.",
            "**En bra halsmick.** Där bor den runda, varma rösten. Prova den innan du provar den vid stallet.",
            "**Stämning som håller.** Benda hårt tio gånger och kolla. I en långsam låt hinner alla höra det.",
          ],
        },
      ],
    },
    {
      heading: "Fyra former, fyra röster",
      blocks: [
        {
          table: {
            columns: ["Form", "Röst", "Lyssna på", "Tänk på"],
            rows: [
              [
                "Stratocaster",
                "Klar och glasig, med mellanlägen",
                "[Buddy Guy](artist:buddy-guy)",
                "Svajstallet kan dra ur stämningen. Låt armen ligga kvar i lådan i början.",
              ],
              [
                "Telecaster",
                "Torr och direkt",
                "[Albert Collins](artist:albert-collins)",
                "Den döljer inget slarv.",
              ],
              [
                "Les Paul",
                "Tjocka, långa toner",
                "[Freddie King](artist:freddie-king) i början, med en Goldtop från 1954",
                "Ofta tyngre på axeln.",
              ],
              [
                "335, halvihålig",
                "Varm och luftig",
                "[Freddie King](artist:freddie-king) senare, med en ES-345",
                "Stor kropp. Den kan börja tjuta om du står nära en hög förstärkare.",
              ],
            ],
          },
        },
        "De två första har lite längre strängar, runt 648 millimeter mot 628. Därför känns Fender-formerna en aning stramare och Gibson-formerna en aning mjukare.",
      ],
    },
    {
      heading: "Sex gitarrer under 500 euro",
      blocks: [
        {
          gear: [
            { id: "la-select-electric", text: "Tre single coils och den klassiska formen för en liten slant. Börja på halsmicken och vrid ner tonen lite." },
            { id: "knoxville-electric", text: "Två single coils, kropp i poppel och fast stall. Den lättaste här att hålla stämd." },
            { id: "epiphone-lp-special", text: "Två P-90-mickar: fetare än en Strat, strävare än en humbucker. Mycket gammal blues bor just där." },
            { id: "epiphone-es339", text: "Den dyraste av de sex. Två humbuckers och formen från ES-335, bara lite mindre och lättare, så den ligger skönt i soffan också. Vårt förstaval för slow blues i den här prisklassen." },
            { id: "yamaha-pacifica-112", text: "Två single coils och en humbucker. Den du köper när du ännu inte vet vilken sorts gitarrist du är." },
            { id: "squier-cv60-strat", text: "Tre alnico single coils och stall i gammal stil, för dig som redan vet att det måste vara en Strat." },
          ],
        },
        "Priserna rör sig och skiljer sig mellan länder, så kolla dagens pris innan du blir kär.",
      ],
    },
    {
      heading: "Vilken är din?",
      blocks: [
        {
          list: [
            "**Du vill ha en varm gitarr för slow blues:** ES-339.",
            "**Du vill ha så lite krångel som möjligt:** Knoxville.",
            "**Du vill spela lite av varje:** Pacifica.",
            "**Du ska köpa förstärkare också:** LA Select eller Knoxville, och lägg resten på [förstärkaren](/learn/instruments/blues-amp-buying-guide).",
          ],
        },
        "Svårt att välja mellan de två Fender-formerna? Vi har ställt [Telecaster och Stratocaster](/learn/instruments/telecaster-vs-stratocaster-for-blues) sida vid sida.",
      ],
    },
    {
      heading: "Vad de billiga sparar in på",
      blocks: [
        "En gitarr i den här prisklassen är mest byggd av maskiner, och det går utmärkt. Det de sparar in brukar märkas i det lilla: stämskruvar, sadel, bandändar och hur noga den är justerad. Allt det går att rätta till senare. En skev hals gör det inte, så [kolla halsen först](/learn/instruments/best-blues-guitar-for-beginners).",
      ],
    },
    {
      heading: "Få en billig gitarr att sjunga",
      blocks: [
        {
          steps: [
            { title: "Låt någon justera den", text: "En gitarrmakare ställer in hals, stränghöjd och intonation. Bättre kan du inte använda pengarna på en billig gitarr." },
            { title: "Sätt på nya strängar", text: "Ett nytt [10-set](gear:daddario-exl110) väcker en gitarr som har hängt på en butiksvägg." },
            { title: "Vrid ner volymen till 7", text: "Då har du något att ta av när solot kommer." },
            { title: "Spela en runda med fem toner", text: "Lämna resten tomt. [Så spelar du slow blues](/learn/play/how-to-play-slow-blues) visar hur." },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Duger en riktigt billig gitarr till blues?", a: "Ja, både att lära sig på och att spela ute med. LA Select och Knoxville här är Gear4musics egna märken, så du kan inte prova en i vilken butik som helst. Använd returtiden till att kolla hals, band och stämning ordentligt." },
    { q: "Vilka mickar är bäst för slow blues?", a: "De som får dig att spela färre toner. Humbuckers och P-90 ger en tjockare ton, single coils en klarare. För slow blues börjar du med micken vid halsen." },
    { q: "Får jag en riktig Fender eller Gibson för 500 euro?", a: "Ny, knappast. Begagnad, ibland en Fender. Squier hör till Fender och Epiphone till Gibson, och deras gitarrer följer samma former." },
  ],
};

export default body;
