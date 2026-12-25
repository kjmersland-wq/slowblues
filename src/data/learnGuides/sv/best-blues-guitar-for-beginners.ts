import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Den bästa bluesgitarren för en nybörjare håller stämningen, gör inte ont att spela på och får dig att vilja plocka fram den. Vad som står på huvudet betyder mycket mindre. Så hittar du den för de pengar du har.",
  sections: [
    {
      heading: "Akustisk eller elektrisk?",
      blocks: [
        "Gå efter skivorna du älskar. Är det [Mississippi John Hurt](artist:mississippi-john-hurt) eller [Robert Johnson](artist:robert-johnson), köp akustiskt. Är det [B.B. King](artist:bb-king), [Buddy Guy](artist:buddy-guy) eller [Stevie Ray Vaughan](artist:stevie-ray-vaughan), köp elektriskt. Det finns ingen regel som säger att du måste plåga dig igenom en akustisk för att förtjäna den elektriska.",
        {
          table: {
            columns: ["", "Akustisk", "Elektrisk"],
            rows: [
              ["Ljud", "Delta, Piedmont, country blues", "Chicago, Texas, slow blues"],
              ["Fingertoppar", "Tuffare: tjockare strängar", "Lättare: tunnare strängar"],
              ["Bending", "Hårt arbete", "Det den är gjord för"],
              ["Extra kostnad", "Ingen", "Förstärkare och sladd, från ca 110 euro"],
              ["På natten", "Tyst plock", "Hörlurar"],
            ],
          },
        },
      ],
    },
    {
      heading: "Våra val i tre prisklasser",
      blocks: [
        "En ny gitarr för varje budget. Alla är så vanliga att de också går att hitta begagnade.",
        {
          gear: [
            {
              id: "harley-benton-te52",
              text: "Telecaster-formen har två mickar, en omkopplare och inget svaj att slåss med, så den är lätt att stämma. Med en liten förstärkare är du igång för runt 280 euro.",
            },
            {
              id: "yamaha-pacifica-112",
              text: "Två single coils och en humbucker, så den går från tunn och stickig till tjock och varm. En gitarr att behålla i många år.",
            },
            {
              id: "epiphone-es335",
              text: "Halvihålig, två humbuckers och en varm röst som älskar slow blues. Kroppen är stor: prova den sittande om du är liten.",
            },
          ],
        },
        "Vill du hellre ha akustiskt? [Yamaha F370](gear:yamaha-f370) för runt 180 euro är en bra första gitarr, och [Yamaha FG800](gear:yamaha-fg800) för runt 330 euro har massivt lock och mer klang.",
      ],
    },
    {
      heading: "Vad en bluesare bör lyssna efter",
      blocks: [
        {
          list: [
            "**Mickar.** Single coils är ljusa och kvicka. Humbuckers är tjockare och brummar mindre. Båda är blues: tänk på [Albert Collins](artist:albert-collins) med sin Telecaster och [Freddie King](artist:freddie-king) med sin Gibson.",
            "**Strängar.** Börja med ett 9- eller 10-set på elgitarr och tunna strängar på akustisk. Grova strängar ger dig ingen själ, bara blåsor.",
            "**Stränghöjd.** Alltså hur högt strängarna ligger över banden. För högt gör ont, för lågt skallrar. En gitarrmakare fixar det på en timme.",
            "**Sustain.** Slå an en ton och låt den ringa. I slow blues är det inne i den tonen du bor.",
          ],
        },
      ],
    },
    {
      heading: "Fem minuters koll i butiken",
      blocks: [
        {
          steps: [
            {
              title: "Stäm den",
              text: "Benda sedan en sträng hårt tio gånger och kolla igen. Lite drift är normalt med nya strängar. Mycket är det inte.",
            },
            {
              title: "Spela på varje band",
              text: "Långsamt, på alla strängar. Lyssna efter döda toner och skrammel, mest från band 5 till 12.",
            },
            {
              title: "Titta längs halsen",
              text: "Från kroppen mot huvudet. Den ska vara nästan rak och inte skev.",
            },
            {
              title: "Känn på kanterna",
              text: "Dra handen längs sidan av halsen. Vassa bandändar retar dig varenda dag.",
            },
            {
              title: "Vrid på alla rattar",
              text: "Spraket går ofta att bota med kontaktspray. Är det helt tyst väntar en räkning från verkstaden.",
            },
          ],
        },
        "Kan du inte spela än? Ta med en kompis som kan, eller be någon i butiken spela medan du lyssnar från andra sidan. En bra butik gör det gärna.",
      ],
    },
    {
      heading: "Misstag de flesta av oss gör",
      blocks: [
        {
          list: [
            "**Att lägga allt på gitarren.** Du behöver också stämapparat (en gratisapp duger fint), axelband, plektrum, extra strängar, och till elgitarren en förstärkare och en sladd. Räkna med 30 till 150 euro.",
            "**Att köpa hjältens gitarr.** Hjältens händer följer inte med.",
            "**Det billigaste kompletta paketet.** En del är okej, många har en förstärkare som får allt att låta som en geting i en konservburk. Välj gitarren först.",
            "**Att vänta på den perfekta.** [Hound Dog Taylor](artist:hound-dog-taylor) förde ett underbart oväsen på en billig japansk gitarr genom en förstärkare med trasiga högtalare.",
          ],
        },
      ],
    },
    {
      id: "amp-settings",
      heading: "Så ställer du förstärkaren för blues",
      blocks: [
        "Bluestonen bor precis där förstärkaren börjar ge efter: ren när du spelar mjukt, lite rufsig när du tar i. Det här är ett ställe att börja på, inget facit. Rummet, högtalaren och dina händer avgör resten.",
        { figure: "amp" },
        {
          steps: [
            { title: "Ställ allt i mitten först", text: "Bas, mellanregister och diskant rakt upp. Stäng av effekterna och hör vad du faktiskt har." },
            { title: "Vrid upp gain tills tonen spricker lite", text: "Stanna där. Det är mindre än du tror. Med för mycket gain låter varje ton likadant, vad handen än säger." },
            { title: "Höj mellanregistret innan du rör bas och diskant", text: "Det är där gitarren sjunger. För lite mellanregister låter fint ensamt och försvinner i ett band." },
            { title: "Ställ volymen sist", text: "En rörförstärkare vaknar när den får jobba lite. Därför är en liten förstärkare en vän hemma." },
          ],
        },
        {
          table: {
            columns: ["", "Single coil", "Humbucker"],
            rows: [
              ["Gain", "Lite mer", "Lite mindre, den trycker på hårdare redan"],
              ["Bas", "Ungefär mitt på", "Lite ner, mest på halsmikrofonen"],
              ["Diskant", "Lite ner om det sticker", "Lite upp om det är mörkt"],
            ],
          },
        },
        {
          list: [
            "**Mikrofonväljaren.** Halsmikrofonen är varm och rund, perfekt för slow blues. Stallmikrofonen är vassare och skär igenom när du vill höras.",
            "**Volymratten på gitarren.** Det är den bästa effektpedal du äger. Ner till 6 eller 7 medan någon sjunger, upp till 10 när det är din tur.",
            "**Tonratten.** Vrid ner den lite om tonen är spetsig. Den sitter inte där som prydnad.",
          ],
        },
        "Låter det tunt och surrigt har du nog för mycket gain och för lite mellanregister. Det händer oss alla.",
        "Saknar du förstärkare? Se [guiden till bluesförstärkare](/learn/instruments/blues-amp-buying-guide).",
      ],
    },
    {
      heading: "Första kvällen",
      blocks: [
        "Stäm gitarren med tonerna här under, sätt dig och slå en låg E långsamt medan foten stampar. Gå sedan till [första lektionen i gitarrkursen](/learn/play/guitar). Den kostar ingenting och börjar med hur du håller i den.",
        { tool: "tuner" },
      ],
    },
  ],
  faq: [
    {
      q: "Är Stratocaster eller Les Paul bäst för blues?",
      a: "Båda har gjort stora bluesskivor. En gitarr av Strat-typ är lättare och ljusare, en av Les Paul-typ är tyngre och tjockare i klangen. Prova båda och ta den som är skön att hålla i en halvtimme.",
    },
    {
      q: "Vilken gitarrstorlek behöver en tolvåring?",
      a: "De flesta tolvåringar klarar en elgitarr i full storlek. Måste armen sträckas över en stor akustisk kropp, välj en mindre kropp eller en trekvartsgitarr.",
    },
    {
      q: "Kan jag lära mig blues på en nylonsträngad gitarr?",
      a: "Ackord, rytm och 12-bar-formen går bra. Bending och slide funkar dåligt på nylon, så byt till en gitarr byggd för stålsträngar när du kan. Sätt aldrig stålsträngar på en nylonsträngad gitarr, halsen klarar kanske inte draget.",
    },
    {
      q: "Hur lång tid tar det innan jag kan spela en blueslåt?",
      a: "Med en kvart de flesta dagar är en långsam 12-bar med tre ackord inom räckhåll på ungefär två månader. Den blir långsam och lite skrovlig, och den blir blues.",
    },
  ],
};

export default body;
