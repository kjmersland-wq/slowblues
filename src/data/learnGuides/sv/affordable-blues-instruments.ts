import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Bluesen skapades av folk med väldigt lite pengar, på det de kom över. Du behöver inte skuldsätta dig för att vara med. Här är hela budgetar, en checklista för begagnade instrument och vad som passar små händer, stora händer och trötta händer.",
  sections: [
    {
      heading: "Tre budgetar som håller",
      blocks: [
        {
          list: [
            "**Den minsta budgeten: munspel.** Ett [Hohner Special 20](gear:hohner-special-20-a), ett glas vatten och [vår gratiskurs](/learn/play/harmonica). Sedan har du allt. Inget annat i musiken är så billigt.",
            "**Den mellersta: akustisk gitarr.** En [Yamaha F370](gear:yamaha-f370), en gratis stämapp, några plektrum och en extra uppsättning strängar.",
            "**Den största av de tre: elgitarr.** En [Harley Benton TE-52](gear:harley-benton-te52), en [Boss Katana Mini](gear:boss-katana-mini), en sladd och ett axelband. Bas landar på ungefär detsamma med en [PB-50](gear:harley-benton-pb50).",
          ],
        },
        "Finns det mer i burken? Lägg ungefär tre fjärdedelar på instrumentet och spara resten till en justering och två eller tre timmar med en levande människa. En timme med en bra lärare sparar dig månader med en dålig vana.",
      ],
    },
    {
      heading: "Begagnat är bra",
      blocks: [
        "Gitarrer surnar inte som mjölk. Världen är full av instrument som köptes i januari och glömdes före påsk, och många av dem kostar hälften av nypriset. Titta på Blocket, i musikaffärer med begagnathörna, och fråga på jobbet. Någon har en under sängen.",
        {
          steps: [
            {
              title: "Titta på halsen",
              text: "Sikta längs den. En svag båge går att justera, en skev hals gör det inte.",
            },
            {
              title: "Kolla fogarna",
              text: "Sprickor där halsen möter kroppen, eller ett stall som släpper från locket på en akustisk, blir dyrt. Repor är bara historia.",
            },
            {
              title: "Spela eller knacka på varje ton",
              text: "Alla band, alla strängar. Ta med någon som spelar om du inte gör det själv.",
            },
            {
              title: "Plugga in den",
              text: "Vrid på alla rattar och vicka på sladden. Be att få höra den genom säljarens förstärkare.",
            },
            {
              title: "Räkna med det som tillkommer",
              text: "Nya strängar, och för det mesta en justering. Då vet du vad priset egentligen är.",
            },
            {
              title: "Kolla att säljaren äger den",
              text: "Fråga efter kvittot eller historien. Är priset för bra och historien för kort, gå därifrån.",
            },
          ],
        },
        "Det enda du bör köpa nytt är munspel, av skäl du kan gissa.",
        "Att låna är ännu billigare. Fråga på musikskolan, i skolorkestern, på biblioteket eller i den lokala bluesföreningen. Många har instrument som gärna vill ut.",
      ],
    },
    {
      heading: "Bluesinstrument för barn och tonåringar",
      blocks: [
        {
          list: [
            "**Under ungefär 11 år:** en trekvartsgitarr, en short scale-bas eller ett munspel. Låt dem hålla i det innan du köper.",
            "**Från ungefär 12 år:** de flesta klarar elgitarr och elbas i full storlek. En smal hals och tunna strängar hjälper mer än en liten kropp.",
            "**Låt dem välja färgen.** På riktigt. En röd gitarr blir spelad på. En förnuftig brun blir dammig.",
            "**Det får låta.** Bestäm en timme när det är okej, och kör hörlurar resten av tiden. Håll volymen nere i lurarna också.",
            "**Till föräldrar:** säg ”spela något för mig” i stället för ”har du övat?”. Det är samma fråga, och bara den ena fungerar.",
          ],
        },
      ],
    },
    {
      heading: "När händerna inte är vad de var",
      blocks: [
        {
          list: [
            "**Tunna strängar och låg stränghöjd.** Ett 9-set på en elgitarr kräver nästan ingen kraft.",
            "**Slide i öppen stämning.** Ett finger med ett glasrör kan spela ett helt ackord. [Elmore James](artist:elmore-james) byggde ett liv på det.",
            "**Munspel** begär ingenting av knän, rygg eller fingertoppar.",
            "**Digitalpiano** kräver inte att du trycker mot stål, och du kan höja volymen om hörseln inte är på topp.",
            "**Tio minuter två gånger** slår tjugo minuter en gång. Värm händerna i varmt vatten först. Gör det ont, sluta, och fråga läkare eller fysioterapeut om det inte ger sig.",
          ],
        },
      ],
    },
    {
      heading: "Här ska du inte snåla",
      blocks: [
        {
          list: [
            "**Stämningen.** Ett instrument som inte håller tonen får dig att låta illa när du spelar bra.",
            "**Justeringen.** En billig gitarr som är väl justerad slår en dyrare som inte är det.",
            "**Dina öron.** Öronproppar gjorda för musik kostar mindre än en middag ute.",
          ],
        },
        "Och om någon ler åt din billiga gitarr, berätta om [Hound Dog Taylor](artist:hound-dog-taylor). Han köpte en billig japansk gitarr, pluggade in den i en förstärkare med trasiga högtalare, och folk dansar fortfarande.",
      ],
    },
  ],
  faq: [
    {
      q: "Vilket är det billigaste instrumentet för riktig blues?",
      a: "Ett bra munspel i rätt tonart. Tvåa kommer din egen röst och en fot mot golvet.",
    },
    {
      q: "Är startpaket värda pengarna?",
      a: "Ibland. Titta på gitarren först och räkna resten som bonus. Står det inte vilken gitarr som ligger i paketet, välj något annat.",
    },
    {
      q: "Är det smartare att hyra?",
      a: "För trummor, piano och barn som växer, ofta ja. Fråga om en del av hyran räknas av ifall du bestämmer dig för att köpa.",
    },
  ],
};

export default body;
