import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Tre personer, tre ackord och ett rum där ni får föra oväsen. Mer behövs inte för att vara ett bluesband. Här är vägen från första meddelandet till första spelningen, för ett skolband och för ett band där alla har barnbarn.",
  sections: [
    {
      heading: "Vilka behöver ni?",
      blocks: [
        "Det minsta bandet som funkar är gitarr, bas och trummor, och en av er sjunger. Nästa att fråga är någon med munspel eller klaviatur. Ingen trummis? Börja som duo eller trio med gitarr, munspel och en fot mot golvet. Så gjorde bluesen i flera decennier.",
        "Välj folk ni gillar framför folk som är duktiga. Ni kommer att lägga mer tid på att bära grejer och dricka kaffe än på att spela solo. Den viktigaste frågan är inte ”hur bra är du?” utan ”kan du på tisdagar?”.",
      ],
    },
    {
      heading: "Var hittar ni dem?",
      blocks: [
        {
          list: [
            "**Skolan:** fråga musikläraren, sätt upp en lapp, spela på en rast. Någon kommer fram.",
            "**Jobbet:** en mening i lunchrummet. ”Är det någon här som spelar bas?” Varje arbetsplats har en hemlig gitarrist.",
            "**Trakten:** musikskolan, bluesföreningen, kyrkan, bygdegården, musikaffären. Gå på [jam](/learn/play/playing-blues-together) tre gånger, så vet du vem du vill spela med.",
            "**Nätet:** lokala musikgrupper och sajter där musiker söker varandra. Skriv vad ni gillar, ungefär hur gamla ni är, hur ofta ni vill spela och att nybörjare är välkomna.",
          ],
        },
        "En annons som funkar: *”Gitarr och munspel söker bas och trummor. Slow blues och shuffle, från Muddy till Kingfish. Vi är 45 och 61, repar på tisdagar och skrattar när det går fel. Alla åldrar välkomna.”*",
      ],
    },
    {
      heading: "Första repet",
      blocks: [
        {
          steps: [
            {
              title: "Bestäm två låtar i förväg",
              text: "Skicka länkar och tonarter till alla. Inte tio. Två.",
            },
            {
              title: "Ställ upp i ring",
              text: "Så att alla ser alla. Trummorna bestämmer volymen, och resten håller sig under dem.",
            },
            {
              title: "Börja med en långsam 12-bar i A",
              text: "Tio minuter utan stopp. Hitta varandra.",
            },
            {
              title: "Spela låt ett, dåligt, ända till slutet",
              text: "Prata sedan om en sak att göra bättre. Sedan en gång till.",
            },
            {
              title: "Öva på början och slutet",
              text: "Det är de två publiken minns. Mitten sköter sig själv.",
            },
            {
              title: "Bestäm nästa gång innan ni packar ihop",
              text: "Band spricker inte av bråk. De spricker för att ingen bokade nästa vecka.",
            },
          ],
        },
      ],
    },
    {
      heading: "Tio låtar för ett nytt bluesband",
      blocks: [
        "Alla de här går att spela med två eller tre ackord, och de är standardlåtar på jam över hela världen. Tonarterna är förslag. Låt den som sjunger bestämma.",
        {
          table: {
            columns: ["Låt", "Lyssna på", "Känsla", "Prova i"],
            rows: [
              ["Bright Lights, Big City", "[Jimmy Reed](artist:jimmy-reed)", "Lugn shuffle", "A"],
              [
                "Baby What You Want Me to Do",
                "[Jimmy Reed](artist:jimmy-reed)",
                "Lat shuffle",
                "E",
              ],
              [
                "Got My Mojo Working",
                "[Muddy Waters](artist:muddy-waters)",
                "Snabb, alla sjunger",
                "E",
              ],
              [
                "Hoochie Coochie Man",
                "[Muddy Waters](artist:muddy-waters)",
                "Stops, 16 takter",
                "A",
              ],
              ["Dust My Broom", "[Elmore James](artist:elmore-james)", "Slide-shuffle", "E"],
              ["Everyday I Have the Blues", "[B.B. King](artist:bb-king)", "Svängig shuffle", "A"],
              ["The Thrill Is Gone", "[B.B. King](artist:bb-king)", "Moll, rak rytm", "Am"],
              [
                "Hound Dog",
                "[Big Mama Thornton](artist:big-mama-thornton)",
                "Morrande, med glimten i ögat",
                "E",
              ],
              ["Born Under a Bad Sign", "[Albert King](artist:albert-king)", "Ett tungt riff", "A"],
              [
                "Sweet Home Chicago",
                "[Robert Johnson](artist:robert-johnson)",
                "Den alla kan",
                "E",
              ],
            ],
          },
        },
        "Avsluta med en slow blues där alla får ett varv. [Så spelar du slow blues](/learn/play/how-to-play-slow-blues) hjälper er med den.",
      ],
    },
    {
      heading: "Någonstans att repa",
      blocks: [
        {
          list: [
            "**Gratis eller billigt:** skolan efter skoltid, fritidsgården, bygdegården, församlingshemmet, lunchrummet på jobbet på kvällen.",
            "**Hyra per timme:** replokaler med trummor och förstärkare på plats. Delat på fyra är det ofta priset för en biobiljett.",
            "**Garage eller källare:** prata med grannarna före första kvällen, bestäm när ni slutar, och bjud in dem till första konserten.",
            "**Hemma hos någon, tyst:** eltrummor, små förstärkare och sång utan mikrofon. Bra träning i att lyssna.",
          ],
        },
      ],
    },
    {
      heading: "Utrustning för ett litet bluesband",
      blocks: [
        "Dela och låna det ni kan. Det här är hela listan för ett band på fyra.",
        {
          list: [
            "**Gitarr** med en förstärkare på 15 till 30 watt. Se [gitarrguiden](/learn/instruments/best-blues-guitar-for-beginners).",
            "**Bas** med en riktig basförstärkare, 100 watt eller mer om ni har akustiska trummor.",
            "**Trummor:** bastrumma, virvel, en eller två pukor, hi-hat och en ridecymbal.",
            "**Sång:** en mikrofon per sångare, stativ, sladd, en liten mixer och två högtalare. Många replokaler och scener har det.",
            "**Munspel:** [munspel i A, C, D och G](/learn/instruments/how-to-choose-a-blues-harmonica), och sångarens mikrofon.",
            "**Väskan som räddar kvällen:** extra strängar, två extra sladdar, batterier, gaffa, förlängningssladd, ficklampa, öronproppar och en penna.",
          ],
        },
        "Ska ni handla till bandet? [Välj ditt bluesinstrument](/learn/instruments) har tre prisklasser för varje instrument.",
      ],
    },
    {
      heading: "Första spelningen",
      blocks: [
        "Vänta inte tills ni är bra. Boka något litet om tre månader, så är ni bra nog då.",
        {
          list: [
            "**Välj en snäll scen:** ett födelsedagskalas, skolans aula, äldreboendet, sommarfesten på jobbet, öppen scen på bluesklubben.",
            "**Spela i 30 minuter.** Sju låtar. Den bästa sist, den näst bästa först.",
            "**Skriv låtlistan** med stora bokstäver och tonarter. En till var och en, på golvet.",
            "**Kom överens om det praktiska skriftligt:** när ni riggar, hur länge ni spelar, vad som finns på plats, vad ni får betalt och vem som sköter Stim. Oftast är det arrangören, men fråga.",
            "**Säg vad ni heter, och tacka.** Titta upp minst en gång per låt.",
            "**Spela in.** Lyssna efter en vecka, när nerverna har lagt sig.",
          ],
        },
        { figure: "stage" },
      ],
    },
    {
      heading: "Är ni ett ungdomsband",
      blocks: [
        {
          list: [
            "Be en vuxen vara roadie: skjuts, avtal och ett snack med grannarna. Inte för att välja låtar.",
            "Kom överens hemma om volym och klockslag, och håll det. Det köper er mycket frihet.",
            "Blanda in låtar kompisarna kan. En shuffle under en låt från i år är fortfarande en shuffle.",
            "Leta efter ungdomsscener, skolkonserter och bandtävlingar. Är ni mellan 13 och 26 och hungriga, läs om Little Steven's Blues School i Notodden. Den har hållit på sedan 1989.",
            "Läxorna först. Trist råd, men ett band där medlemmarna har utegångsförbud spelar inte.",
          ],
        },
      ],
    },
    {
      heading: "Är ni ett vuxenband",
      blocks: [
        {
          list: [
            "Bestäm en fast dag. Varannan tisdag slår ”när det passar alla”, som är aldrig.",
            "Säg öppet vad ni vill. Somliga drömmer om festivaler, andra vill ha en skön kväll ute. Båda är fint, men inte om ingen vet om det.",
            "Ta lätta grejer. Ryggen är med i bandet, och moderna förstärkare väger lite.",
            "Var generösa mot den som inte har spelat på trettio år, eller aldrig har gjort det. Om ett år är det bandets trognaste medlem.",
            "Blanda generationerna. En 17-årig trummis och en 70-årig sångare är inget problem. Det är ett bra band.",
          ],
        },
      ],
    },
    {
      id: "tips",
      heading: "Tolv råd för ett bluesband folk minns",
      blocks: [
        "Inget av dem kräver att ni är unga, gamla eller särskilt duktiga.",
        {
          list: [
            "**Spela svagare.** Ett band som kan viska kan också ryta. Öva en vers så lågt att ni hör fötterna.",
            "**Låt bas och trummor repa själva** en halvtimme. Resten av bandet blir bättre utan att vara där.",
            "**En solist i taget.** De andra ger plats. Är du osäker, ta en paus.",
            "**Titta på varandra.** Kom överens om en blick för solo, en för turnaround och en för slutet.",
            "**Börja och sluta ihop.** Publiken minns början och slutet, och förlåter mitten.",
            "**Lär er texten och refrängen utantill.** Noter är en hjälp, inte ett gömställe.",
            "**Spela in varje rep** på telefonen. Lyssna en gång, välj en sak, fixa den nästa gång.",
            "**Byt tempo och tonart.** Tre shuffles i E på raken låter som en enda lång låt.",
            "**Hitta ert eget sound.** Lär er originalet ordentligt, och spela det sedan som er själva.",
            "**En leder repet,** och ni kan turas om. Demokrati är fint, men inte mitt i en turnaround.",
            "**Kom i tid, och stämda.** Det slår talang oftare än folk tror.",
            "**Ta hand om varandra.** Öronproppar, pauser, mat och ett gott skratt. Det är därför band håller.",
          ],
        },
        "När låtarna sitter är scenen nästa steg. [Bluesband på scen](/learn/instruments/blues-band-stage-setup) visar platser, kablar, soundcheck och smarta hjälpmedel som notställ och iPad-hållare.",
      ],
    },
    {
      heading: "Vad som brukar gå snett",
      blocks: [
        {
          list: [
            "**För starkt.** Sänk tills alla hör sångaren. Sänk sedan lite till.",
            "**För många låtar.** Fem som sitter är bättre än tjugo som vinglar.",
            "**Alla spelar hela tiden.** Låt en vila i varje vers.",
            "**Tempot sticker iväg.** Spela in, och öva med metronom på slag två och fyra.",
            "**En gör allt.** Dela upp det: en bokar, en har kassan, en har kaffet.",
            "**Namnet tar tre månader.** Välj ett. Ni kan byta efter första spelningen. Det gör alla.",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: "Hur många behövs i ett bluesband?",
      a: "Två räcker för att börja, och tre är ett komplett litet band: gitarr, bas och trummor där en av er sjunger. Fyra eller fem ger plats för munspel, piano eller en gitarr till.",
    },
    {
      q: "Vad kostar det att starta ett bluesband?",
      a: "Har alla ett instrument går det nästan gratis: ett lånat rum och en lånad mikrofon. Köper ni allt räcker det med enkla grejer, gärna begagnade, och dela på sångarens mikrofon.",
    },
    {
      q: "Hur lång tid tar det innan ett nytt band kan spela live?",
      a: "Med ett rep i veckan tar det runt tre månader att få ihop ett kort set på sex eller sju låtar. Boka datumet först.",
    },
    {
      q: "Måste vi skriva egna låtar?",
      a: "Nej. Bluesband har alltid spelat varandras låtar. När ni är redo byter ni ut texten på en 12-bar så att den handlar om er egen stad. Då har ni skrivit en.",
    },
  ],
};

export default body;
