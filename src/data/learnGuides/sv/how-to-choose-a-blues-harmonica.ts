import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Du behöver ett diatoniskt munspel med tio hål i dur, tätt och från ett känt märke. Det är ett av de billigaste riktiga instrumenten du kan köpa, och samma sorts instrument som de stora använde. Den enda kluriga frågan är tonarten.",
  sections: [
    {
      heading: "Kort svar",
      blocks: [
        "Köp ett [Hohner Special 20 i A](gear:hohner-special-20-a) om du vill följa [vår gratis munspelskurs](/learn/play/harmonica), som spelas på A-munspel. Köp [samma i C](gear:hohner-special-20-c) om du ska använda andra lektioner, för de flesta är gjorda för C. Förr eller senare har du båda.",
      ],
    },
    {
      heading: "Vilken sorts munspel?",
      blocks: [
        {
          list: [
            "**Diatoniskt, tio hål, ”richter”-stämt.** Det är bluesmunspelet. Köp det.",
            "**Tremolo.** Två tungor per ton ger ett darrande visljud. Fint, men det går inte att benda ordentligt på.",
            "**Kromatiskt.** Det med knapp på sidan. [Little Walter](artist:little-walter) spelade det också, men som instrument nummer två.",
            "**Mini- och leksaksmunspel.** Roliga på en nyckelknippa.",
          ],
        },
        "Hohner har gjort Marine Band sedan 1896. Det är munspelet du hör på otaliga gamla bluesskivor, från [Sonny Boy Williamson II](artist:sonny-boy-williamson-ii) till [Big Walter Horton](artist:big-walter-horton) och [Jimmy Reed](artist:jimmy-reed).",
      ],
    },
    {
      heading: "Därför väljer bluesare ”fel” tonart",
      blocks: [
        "Ett C-munspel är gjort för melodier i C. Bluesare använder det för att spela i G. Det kallas cross harp, eller andra positionen. Då kommer de starka tonerna när du andas in, och det är dem du kan benda tills de låter som en röst.",
        "Regeln: räkna fem bokstäver upp från munspelets tonart, med den som nummer ett. C, D, E, F, G. Eller titta bara i tabellen.",
        {
          table: {
            columns: ["Bandet spelar i", "Du tar ett munspel i"],
            rows: [
              ["E", "A"],
              ["A", "D"],
              ["G", "C"],
              ["D", "G"],
              ["C", "F"],
              ["F", "Bb"],
              ["Bb", "Eb"],
            ],
          },
        },
        "Gitarrister älskar E och A. Vill du spela med en gitarrist är därför A och D de två första munspelen att äga. Sedan kommer C och G.",
        "Prova här. Det här är ett A-munspel: välj ”sug” och tryck på hål 1 till 4, så hör du hemackordet i blues i E.",
        { tool: "harp" },
      ],
    },
    {
      heading: "Våra val i tre prisklasser",
      blocks: [
        {
          gear: [
            {
              id: "hohner-special-20-a",
              text: "Plastkam som aldrig sväller, runda kanter, och tätt nog för din första bend. Många går aldrig vidare från det.",
            },
            {
              id: "seydel-session-steel",
              text: "Ståltungor som tål stryk. Länken går till C, men det finns i alla vanliga tonarter.",
            },
            {
              id: "hohner-crossover-a",
              text: "Bambukam och skruvar i stället för spik, så du kan öppna det, göra rent det och laga det.",
            },
          ],
        },
        "[Lee Oskar](gear:lee-oskar-c) är en annan god vän, och du kan köpa nya tungplattor till det när de gamla är slut.",
        "Och leksaksmunspelen då? De låter, och ett barn kan ha jättekul med ett. Men de läcker, och ett munspel som läcker går inte att benda på. Har du försökt i veckor utan att något händer kan det mycket väl vara munspelets fel.",
      ],
    },
    {
      heading: "Innan du skyller på dig själv",
      blocks: [
        {
          list: [
            "**Hål 2 på sug är dött eller piper.** Det händer nästan alla de första veckorna. Öppna halsen som när du gäspar, och andas mjukt, som genom ett sugrör.",
            "**Flera toner på en gång.** Gör öppningen mellan läpparna mindre, och tippa upp bakkanten av munspelet lite.",
            "**Det värker i kinderna.** Du håller för hårt. Sänk axlarna och ta en paus.",
            "**Du blir yr.** Du andas för mycket. Ta en paus, sätt dig och spela svagare. Har du problem med lungor eller hjärta, fråga läkaren först och ta det lugnt.",
          ],
        },
      ],
    },
    {
      heading: "Skötsel",
      blocks: [
        {
          list: [
            "Skölj munnen innan du spelar. Socker och smulor tar död på tungorna.",
            "Knacka ur saliven mot handflatan efteråt, med hålen nedåt, och låt det torka innan du stänger asken.",
            "Låna inte ut det utan att göra rent det. Det har varit i din mun.",
            "Ett munspel blir utslitet. När en ton blir sur och förblir sur har det gjort sitt.",
          ],
        },
        "Munspel är det enda vi inte rekommenderar att köpa begagnat.",
      ],
    },
  ],
  faq: [
    {
      q: "Vilken tonart ska en nybörjare köpa?",
      a: "C om du följer lektioner på nätet, för de flesta använder det. A om du följer kursen här på SlowBlues eller spelar med en gitarrist i E.",
    },
    {
      q: "Är blues harp samma sak som munspel?",
      a: "Blues harp är spelarnas smeknamn på det diatoniska munspelet med tio hål. Det är också ett modellnamn hos Hohner. Vilket bra diatoniskt munspel med tio hål som helst gör jobbet.",
    },
    {
      q: "Hur lång tid tar det att lära sig benda?",
      a: "Från några dagar till några månader. De flesta behöver några veckor innan det händer över huvud taget, och längre innan det händer med flit.",
    },
    {
      q: "Kan jag spela munspel med löständer eller tandställning?",
      a: "Många gör det. Börja mjukt, ta ett munspel med släta kanter och spela korta stunder. Gör det ont, sluta och fråga tandläkaren.",
    },
  ],
};

export default body;
