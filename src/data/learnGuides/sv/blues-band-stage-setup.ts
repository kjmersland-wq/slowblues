import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Vem står var, vilken kabel går vart, och vad ska ligga i väskan? Det här är scenreceptet för ett litet bluesband, från vardagsrummet till festivalen, för folk på 15 och folk på 75.",
  sections: [
    {
      id: "stage",
      heading: "Vem står var?",
      blocks: [
        { figure: "stage-plan" },
        "En regel är viktigare än alla andra: **alla ska se trummisen, och trummisen ska se alla.** Resten följer av den.",
        {
          list: [
            "**Trummor** längst bak i mitten, på en matta.",
            "**Bas** på trummornas hi-hatsida. Då ser basisten trummisens fot, och de två låter som en.",
            "**Gitarr** på andra sidan, med förstärkaren lite snett bakom sig.",
            "**Tangenter** ytterst, halvt vända mot bandet, så händer och blickar syns.",
            "**Sång** längst fram i mitten. **Munspel** bredvid, i en egen liten ficka.",
          ],
        },
        "Är det trångt, stå tätt. Ett band som måste ropa till varandra spelar sämre än ett band som snubblar ibland.",
        { photo: "blues-band-stage", caption: "Geoff Garbow Band på Ealing Blues Festival i London. Titta på monitorerna framför, förstärkarna bakom och avståndet mellan folk." },
      ],
    },
    {
      id: "sizes",
      heading: "Hur mycket behöver ni?",
      blocks: [
        {
          table: {
            columns: ["Var", "Det här går i PA:t", "Resten"],
            rows: [
              ["Vardagsrum och replokal", "Bara sången", "Förstärkarna klarar sig själva"],
              ["Pub, 30 till 80 personer", "Sång, munspel, tangenter", "Gitarr, bas och trummor rakt ut i rummet"],
              ["Sal, 80 till 200 personer", "Allt ovan, plus bas och bastrumma", "En mikrofon framför gitarrförstärkaren"],
              ["Festival", "Allt", "Ljudteknikern bestämmer. Var trevliga"],
            ],
          },
        },
        "De flesta bluesband använder för mycket utrustning, inte för lite. Börja med sången och lägg bara till det som saknas.",
      ],
    },
    {
      id: "wiring",
      heading: "Så kopplar ni ihop allt",
      blocks: [
        { figure: "stage-wiring" },
        {
          steps: [
            { title: "Mikrofoner", text: "Mikrofonkabel (XLR) från varje mikrofon till mixern, eller till en scenbox." },
            { title: "Bas", text: "Telekabel till en DI-box. Därifrån går en kabel till basförstärkaren och en mikrofonkabel till mixern." },
            { title: "Tangenter", text: "Telekabel till DI-box, mikrofonkabel vidare." },
            { title: "Gitarr", text: "Ställ en mikrofon ett par centimeter framför högtalaren, lite vid sidan av mitten." },
            { title: "Huvudhögtalare", text: "Från utgången märkt MAIN eller STEREO OUT på mixern." },
            { title: "Monitorer", text: "Från utgången märkt AUX. Varje AUX är en egen mix, så sångaren kan få mer sång utan att publiken märker det." },
          ],
        },
        "Slå på mixern först och högtalarna sist. Slå av högtalarna först. Då slipper ni smällen.",
      ],
    },
    {
      id: "channels",
      heading: "Kanallista för ett band på fem",
      blocks: [
        {
          table: {
            columns: ["Kanal", "Vad", "Hur"],
            rows: [
              ["1", "Sång", "Mikrofon på stativ"],
              ["2", "Munspel och kör", "Mikrofon på stativ"],
              ["3", "Gitarr", "Mikrofon framför förstärkaren"],
              ["4", "Bas", "DI-box"],
              ["5 och 6", "Tangenter", "En eller två DI-boxar"],
              ["7", "Bastrumma", "Mikrofon framför skinnet"],
              ["8", "Virvel och cymbaler", "En mikrofon ovanför setet"],
            ],
          },
        },
        "Skicka listan till stället en vecka innan. Bara det gör er till en av de tio procent som ljudfolk gillar.",
      ],
    },
    {
      id: "cables",
      heading: "Kablar på vanlig svenska",
      blocks: [
        { photo: "stage-box", caption: "En scenbox. Alla kablar på scenen går hit, och en tjock kabel går vidare till mixern." },
        {
          list: [
            "**Tele:** från instrument till förstärkare. Håll den under sex meter, för långa kablar tar toppen av ljudet.",
            "**XLR:** till mikrofoner och allt som ska långt. Klarar avstånd utan att brumma.",
            "**Högtalarkabel:** ser ut som tele men är något annat. Använd aldrig instrumentkabel från förstärkare till högtalare.",
            "**DI-box:** gör om instrumentets signal till något mixern gillar. Brummar det, prova knappen märkt ”ground lift”.",
            "**Märk båda ändarna** med färgad tejp, en färg per person. Ni sparar tio minuter varenda gång.",
          ],
        },
        {
          gear: [
            { id: "xlr-cable-6m", text: "Köp en mer än ni behöver. Det är alltid någon som dör." },
            { id: "jack-cable-6m", text: "Reservkabeln som räddar spelningen." },
            { id: "stage-box-8", text: "Åtta ingångar och 15 meter. Städar scenen på ett ögonblick." },
            { id: "behringer-di100", text: "Till bas och tangenter. Går på batteri eller ström från mixern." },
          ],
        },
      ],
    },
    {
      id: "monitors",
      heading: "Monitorer utan tjut",
      blocks: [
        "Tjutet kommer när mikrofonen hör sin egen högtalare.",
        {
          steps: [
            { title: "Huvudhögtalarna framför mikrofonerna", text: "Så långt fram som möjligt, och aldrig bakom sångaren." },
            { title: "Lyft dem", text: "Diskanten ska gå över huvudena på första raden, runt två meter upp." },
            { title: "Monitorn precis bakom mikrofonen", text: "En vanlig sångmikrofon hör minst bakifrån. Lägg monitorn där." },
            { title: "Sjung nära", text: "Läpparna nästan emot. Då kan alla sänka." },
            { title: "Håll inte om mikrofonhuvudet", text: "Det ser tufft ut och tjuter direkt. Munspelare måste göra det, så de får en egen monitornivå." },
          ],
        },
        "Hör ni inte sången, sänk förstärkarna innan ni höjer sången.",
      ],
    },
    {
      id: "pa",
      heading: "Välj PA",
      blocks: [
        "Mixer:",
        {
          gear: [
            { id: "yamaha-mg10", text: "Fyra mikrofoningångar och en monitorutgång. Så enkel att alla i bandet lär sig den." },
            { id: "behringer-xr16", text: "Åtta mikrofoningångar och fyra monitorutgångar, styrd från surfplatta. Ni sparar ljudet till nästa gång." },
          ],
        },
        "Högtalare, två likadana:",
        {
          gear: [
            { id: "alto-tx410", text: "10 tum och sex kilo. Kan ligga på golvet som monitor också." },
            { id: "yamaha-dbr10", text: "Mer tryck och tydligare sång. Håller i många år." },
          ],
        },
        "Resten:",
        {
          gear: [
            { id: "active-floor-monitor-10", text: "Monitor med egen förstärkare och mikrofoningång. Sångaren kommer att älska er." },
            { id: "speaker-stands", text: "Två stativ i väska. Aldrig högtalare på stolar." },
            { id: "shure-sm58", text: "Sångmikrofonen som överlever allt, även den sista halvtimmen." },
            { id: "boom-mic-stand", text: "Ett till var och en som sjunger, och ett till gitarrförstärkaren." },
          ],
        },
      ],
    },
    {
      id: "soundcheck",
      heading: "Soundcheck på tio minuter",
      blocks: [
        {
          steps: [
            { title: "Trummorna först, utan mikrofon", text: "De bestämmer volymen i rummet." },
            { title: "Basen upp till bastrumman", text: "Lika starkt. Varken mer eller mindre." },
            { title: "Gitarr och tangenter", text: "Höj tills ni hör dem, inte tills ni känner dem." },
            { title: "Sången överst", text: "Den ska ligga tydligt över allt." },
            { title: "Spela den starkaste låten", text: "En vers och ett solo. En av er går ut i salen och lyssnar." },
            { title: "Sänk lite till", text: "Rummet blir annorlunda när det är fullt av folk." },
          ],
        },
        "Ladda telefonen och spela in provet från mitten av salen. Den ljuger aldrig.",
      ],
    },
    {
      id: "helpers",
      heading: "Smarta hjälpmedel",
      blocks: [
        "Noter är tillåtet. Att stirra på dem i två timmar är det inte.",
        "**Notställ och surfplatta**",
        {
          gear: [
            { id: "music-stand", text: "Lätt och hopfällbart. Bra på rep." },
            { id: "conductor-music-stand", text: "Stadigt, med plats för flera ark. Blåser inte omkull lika lätt utomhus." },
            { id: "music-stand-light", text: "Liten lampa med klämma. Scener är mörkare än ni minns." },
            { id: "km-19790-tablet-holder", text: "Håller iPaden på ett mikrofonstativ, med en klämma som passar de flesta surfplattor." },
            { id: "tablet-tripod", text: "Eget stativ för surfplatta eller telefon. Också bra för att filma repet." },
            { id: "page-turner-pedal", text: "Vänd blad med foten via Bluetooth, så stannar händerna på instrumentet." },
            { id: "pageflip-butterfly", text: "Två stora pedaler, framåt och bakåt. För dig som spelar många spelningar." },
          ],
        },
        "Så slipper ni strul med surfplattan:",
        {
          list: [
            "Ladda ner allt i förväg. Lita aldrig på nätet på stället.",
            "Slå på ”stör ej” och förläng tiden innan skärmen släcks.",
            "Ladda till hundra och ha ström i närheten.",
            "Sänk ljusstyrkan, annars ser ditt ansikte ut som ett spökes.",
            "Ställ stativet lågt och åt sidan, aldrig framför ansiktet.",
            "Ha låtlistan på papper också. Papper får aldrig slut på batteri.",
          ],
        },
        "**Det som gör kvällen lättare**",
        {
          gear: [
            { id: "musician-earplugs", text: "Till alla i bandet, varje gång." },
            { id: "gaffer-tape", text: "Tejpa alla kablar där folk går. Svart och matt, och golvet klarar sig." },
            { id: "equipment-trolley", text: "Rulla utrustningen, bär den inte. Ryggen är också med i bandet." },
          ],
        },
      ],
    },
    {
      id: "ages",
      heading: "Oavsett ålder",
      blocks: [
        {
          list: [
            "**Under 18:** kolla åldersgräns, hämtningstid och vuxen kontaktperson innan ni säger ja. Skolor och fritidsgårdar har ofta ett PA ni kan låna.",
            "**Onda knän eller rygg:** sitt. En hög pall ser proffsig ut, och många av de stora satt.",
            "**Dålig syn:** låtlista med stora bokstäver, en rad per låt, svart på vitt.",
            "**Hörapparat:** fråga audionomen om ett musikprogram och prova det på rep först.",
            "**Lite krafter:** ett tungt lyft per person. Välj små förstärkare och skicka ljudet genom PA:t.",
            "**Alla:** paus efter 45 minuter, vatten till var och en, och något att äta innan ni riggar.",
          ],
        },
        "Behöver ni hitta folket först? [Så startar du ett bluesband](/learn/play/start-a-blues-band) har råden som får band att hålla.",
      ],
    },
    {
      id: "power",
      heading: "Ström och säkerhet",
      blocks: [
        {
          list: [
            "Använd jordade uttag till allt. Klipp eller tejpa aldrig bort jorden för att bli av med brum.",
            "Ta ström till hela bandet från samma säkring om ni kan. Det brummar mindre.",
            "Rulla ut kabelvindan helt. En full vinda blir varm.",
            "Utomhus: tak över allt med ström i, och jordfelsbrytare. Regnar det in, stäng av först och rädda utrustningen sedan.",
            "Håll nödutgången fri, även från väskor.",
          ],
        },
      ],
    },
    {
      id: "bag",
      heading: "Väskan som räddar kvällen",
      blocks: [
        {
          list: [
            "Två telekablar och två mikrofonkablar extra",
            "Strängar, plektrum, stockar, trumnyckel",
            "Batterier i alla storlekar, och en laddare",
            "Gaffatejp, tuschpenna, sax, ficklampa",
            "Skarvsladd med flera uttag",
            "Stämapparat, säkringar, ett multiverktyg",
            "Öronproppar, plåster, vatten",
            "Låtlista till alla, och en extra till ljudteknikern",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Vilken är den viktigaste utrustningen ett nytt bluesband kan köpa ihop?", a: "En bra sångmikrofon, två aktiva högtalare och en enkel mixer. När folk hör sången låter hela bandet bättre." },
    { q: "Var ska basisten stå på scenen?", a: "Bredvid trummisens hi-hat. Där ser basisten foten på bastrumman, och de två håller ihop." },
    { q: "Behöver vi monitorer på små ställen?", a: "Ofta inte. Hör sångaren sig själv när ni spelar tillräckligt svagt klarar ni er utan. Annars räcker det med en framför sångaren." },
    { q: "Är det okej att använda iPad med noter på scenen?", a: "Ja. Ställ den lågt och åt sidan, vänd blad med pedal och lär dig refrängerna utantill. Publiken vill se dina ögon." },
    { q: "Varför tjuter PA:t?", a: "Mikrofonen fångar upp högtalaren. Flytta fram högtalarna, sjung närmare och sänk monitorn lite." },
  ],
};

export default body;
