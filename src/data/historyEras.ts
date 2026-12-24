import type { ArtistLocale } from "@/lib/locale";
import { IMG } from "./images";

type EraText = { years?: string; title: string; body: string };
export type Era = { years: string; img: string; text: Record<ArtistLocale, EraText> };

export const ERAS: Era[] = [
  {
    years: "1865 — 1890",
    img: IMG.cottonField,
    text: {
      en: { title: "Emancipation & the Field Holler", body: "After abolition, African-American workers carry call-and-response work songs, spirituals and African scale memory into the Mississippi Delta. The blues form begins to crystallise as a personal lament rather than a communal song." },
      no: { title: "Frigjøringen og field holler", body: "Etter at slaveriet er avskaffet, tar afroamerikanske arbeidere med seg arbeidssanger med rop og svar, spirituals og minnet om afrikanske skalaer inn i Mississippi-deltaet. Bluesen begynner å ta form, mer som én persons klage enn som en sang for fellesskapet." },
      sv: { title: "Frigörelsen och field holler", body: "Efter att slaveriet avskaffats tar afroamerikanska arbetare med sig arbetssånger med rop och svar, spirituals och minnet av afrikanska skalor in i Mississippideltat. Bluesen börjar ta form, mer som en enda människas klagan än som en sång för gemenskapen." },
      de: { title: "Befreiung und Field Holler", body: "Nach dem Ende der Sklaverei bringen afroamerikanische Arbeiter Arbeitslieder mit Ruf und Antwort, Spirituals und die Erinnerung an afrikanische Tonleitern ins Mississippi-Delta. Der Blues nimmt Gestalt an, eher als Klage eines Einzelnen denn als Lied der Gemeinschaft." },
      pl: { title: "Zniesienie niewolnictwa i field holler", body: "Po zniesieniu niewolnictwa afroamerykańscy robotnicy przynoszą do Delty Missisipi pieśni pracy z zawołaniem i odpowiedzią, spirituals i pamięć o afrykańskich skalach. Blues zaczyna nabierać kształtu, bardziej jako skarga jednego człowieka niż pieśń wspólnoty." },
    },
  },
  {
    years: "1903",
    img: IMG.delta,
    text: {
      en: { title: "W.C. Handy hears it on a train", body: "Bandleader W.C. Handy is asleep on a platform in Tutwiler, Mississippi when a ragged guitarist plays slide with a knife and sings about \"goin' where the Southern cross the Dog.\" Handy later calls it \"the weirdest music I had ever heard\" — one of the earliest written accounts of what a blues song actually sounded like." },
      no: { title: "W.C. Handy hører den på en stasjon", body: "Orkesterlederen W.C. Handy sover på perrongen i Tutwiler, Mississippi, da en fillete gitarist spiller slide med en kniv og synger om «goin' where the Southern cross the Dog». Handy kalte det siden den underligste musikken han noen gang hadde hørt. Det er en av de tidligste skriftlige skildringene av hvordan en blueslåt faktisk lød." },
      sv: { title: "W.C. Handy hör den på en station", body: "Orkesterledaren W.C. Handy sover på perrongen i Tutwiler, Mississippi, när en trasig gitarrist spelar slide med en kniv och sjunger om ”goin' where the Southern cross the Dog”. Handy kallade det senare den märkligaste musik han någonsin hört. Det är en av de tidigaste skriftliga skildringarna av hur en blueslåt faktiskt lät." },
      de: { title: "W.C. Handy hört ihn am Bahnhof", body: "Der Orchesterleiter W.C. Handy schläft auf dem Bahnsteig in Tutwiler, Mississippi, als ein zerlumpter Gitarrist mit einem Messer Slide spielt und „goin' where the Southern cross the Dog“ singt. Handy nannte es später die seltsamste Musik, die er je gehört habe. Es ist eine der frühesten schriftlichen Schilderungen, wie ein Bluessong wirklich klang." },
      pl: { title: "W.C. Handy słyszy go na stacji", body: "Kapelmistrz W.C. Handy śpi na peronie w Tutwiler w stanie Missisipi, gdy obdarty gitarzysta gra slide nożem i śpiewa „goin' where the Southern cross the Dog”. Handy nazwał to później najdziwniejszą muzyką, jaką kiedykolwiek słyszał. To jeden z najwcześniejszych pisanych opisów tego, jak naprawdę brzmiał blues." },
    },
  },
  {
    years: "1920",
    img: IMG.microphone,
    text: {
      en: { title: "First blues record", body: "Mamie Smith's \"Crazy Blues\" on Okeh reportedly sells around 75,000 copies in its first month and proves there is a vast Black record-buying public. The \"race records\" industry is born overnight." },
      no: { title: "Den første bluesplaten", body: "Mamie Smiths «Crazy Blues» på Okeh skal ha solgt rundt 75 000 eksemplarer den første måneden, og beviser at det finnes et enormt svart publikum som kjøper plater. Industrien rundt «race records» blir til over natten." },
      sv: { title: "Den första bluesskivan", body: "Mamie Smiths ”Crazy Blues” på Okeh ska ha sålt runt 75 000 exemplar den första månaden och bevisar att det finns en enorm svart publik som köper skivor. Industrin kring ”race records” föds över en natt." },
      de: { title: "Die erste Bluesplatte", body: "Mamie Smiths „Crazy Blues“ auf Okeh soll sich im ersten Monat rund 75.000-mal verkauft haben und beweist, dass es ein riesiges schwarzes Plattenpublikum gibt. Über Nacht entsteht das Geschäft mit den „Race Records“." },
      pl: { title: "Pierwsza płyta bluesowa", body: "„Crazy Blues” Mamie Smith w wytwórni Okeh miało się sprzedać w pierwszym miesiącu w około 75 000 egzemplarzy i dowodzi, że istnieje ogromna czarna publiczność kupująca płyty. Z dnia na dzień rodzi się rynek „race records”." },
    },
  },
  {
    years: "1926 — 1932",
    img: IMG.guitar,
    text: {
      en: { title: "Country blues on wax", body: "Field-recording teams travel south with portable disc cutters. Blind Lemon Jefferson, Charley Patton, Son House and a young Robert Johnson make the first generation of Delta recordings that we still listen to today." },
      no: { title: "Countryblues på plate", body: "Opptaksteam reiser sørover med bærbart utstyr. Blind Lemon Jefferson, Charley Patton og Son House er blant dem som spiller inn den første generasjonen countryblues, plater vi fortsatt hører på i dag." },
      sv: { title: "Countryblues på skiva", body: "Inspelningsteam reser söderut med bärbar utrustning. Blind Lemon Jefferson, Charley Patton och Son House hör till dem som spelar in den första generationen countryblues, skivor vi fortfarande lyssnar på i dag." },
      de: { title: "Country Blues auf Platte", body: "Aufnahmeteams reisen mit tragbarer Technik in den Süden. Blind Lemon Jefferson, Charley Patton und Son House gehören zu denen, die die erste Generation des Country Blues einspielen, Platten, die wir bis heute hören." },
      pl: { title: "Country blues na płytach", body: "Ekipy nagraniowe jeżdżą na Południe z przenośnym sprzętem. Blind Lemon Jefferson, Charley Patton i Son House należą do tych, którzy nagrywają pierwsze pokolenie country bluesa, płyty słuchane do dziś." },
    },
  },
  {
    years: "1936 — 1937",
    img: IMG.robertJohnson,
    text: {
      en: { title: "Robert Johnson sessions", body: "In two short sessions (San Antonio and Dallas) Johnson cuts 29 songs that would become the most influential body of work in the music's history. He dies the next year at 27." },
      no: { title: "Robert Johnsons innspillinger", body: "I to korte omganger, i San Antonio og Dallas, spiller Johnson inn 29 låter som skulle bli noe av det mest innflytelsesrike i musikkens historie. Året etter dør han, 27 år gammel." },
      sv: { title: "Robert Johnsons inspelningar", body: "I två korta omgångar, i San Antonio och Dallas, spelar Johnson in 29 låtar som skulle bli något av det mest inflytelserika i musikens historia. Året därpå dör han, 27 år gammal." },
      de: { title: "Robert Johnsons Aufnahmen", body: "In zwei kurzen Sessions, in San Antonio und Dallas, nimmt Johnson 29 Songs auf, die zum Einflussreichsten der Musikgeschichte werden sollten. Im Jahr darauf stirbt er mit 27." },
      pl: { title: "Nagrania Roberta Johnsona", body: "Podczas dwóch krótkich sesji, w San Antonio i Dallas, Johnson nagrywa 29 utworów, które miały się stać jednym z najbardziej wpływowych dorobków w historii muzyki. Rok później umiera w wieku 27 lat." },
    },
  },
  {
    years: "1940s",
    img: IMG.jukeJoint,
    text: {
      en: { title: "The Great Migration plugs in", body: "Hundreds of thousands of Black Mississippians move north to Chicago for factory work and take the Delta blues with them. To be heard over a loud crowd in a South-Side bar, the guitar gets an amplifier." },
      no: { years: "1940-årene", title: "Den store migrasjonen får strøm", body: "Hundretusener av svarte fra Mississippi flytter nordover til Chicago for å jobbe i fabrikkene, og tar deltabluesen med seg. For å bli hørt over et høylytt publikum i en bar på South Side får gitaren en forsterker." },
      sv: { years: "1940-talet", title: "Den stora migrationen får ström", body: "Hundratusentals svarta från Mississippi flyttar norrut till Chicago för att jobba i fabrikerna och tar deltabluesen med sig. För att höras över en högljudd publik i en bar på South Side får gitarren en förstärkare." },
      de: { years: "1940er", title: "Die Great Migration bekommt Strom", body: "Hunderttausende Schwarze aus Mississippi ziehen für die Fabrikarbeit nach Chicago und nehmen den Delta Blues mit. Damit man sie in einer lauten Bar auf der South Side hört, bekommt die Gitarre einen Verstärker." },
      pl: { years: "Lata 40. XX w.", title: "Wielka Migracja podłącza się do prądu", body: "Setki tysięcy czarnych mieszkańców Missisipi przenosi się na północ, do fabryk Chicago, i zabiera ze sobą blues z Delty. Żeby było ją słychać ponad gwarem baru na South Side, gitara dostaje wzmacniacz." },
    },
  },
  {
    years: "1947",
    img: IMG.chessRecords,
    text: {
      en: { title: "Chess Records, Chicago", body: "Two Polish-Jewish immigrant brothers, Leonard and Phil Chess, take over a small Chicago label called Aristocrat. A few years later they rename it Chess, and over the next two decades they record Muddy Waters, Howlin' Wolf, Little Walter, Sonny Boy Williamson II, Bo Diddley, Chuck Berry, Etta James and dozens more." },
      no: { title: "Chess Records, Chicago", body: "Brødrene Leonard og Phil Chess, polsk-jødiske innvandrere, går inn i et lite plateselskap i Chicago som heter Aristocrat. Noen år senere døper de det om til Chess, og de neste to tiårene spiller de inn Muddy Waters, Howlin' Wolf, Little Walter, Sonny Boy Williamson II, Bo Diddley, Chuck Berry, Etta James og mange flere." },
      sv: { title: "Chess Records, Chicago", body: "Bröderna Leonard och Phil Chess, polsk-judiska invandrare, går in i ett litet skivbolag i Chicago som heter Aristocrat. Några år senare döper de om det till Chess, och under de följande två decennierna spelar de in Muddy Waters, Howlin' Wolf, Little Walter, Sonny Boy Williamson II, Bo Diddley, Chuck Berry, Etta James och många fler." },
      de: { title: "Chess Records, Chicago", body: "Die Brüder Leonard und Phil Chess, polnisch-jüdische Einwanderer, steigen bei einem kleinen Label in Chicago namens Aristocrat ein. Einige Jahre später nennen sie es Chess, und in den folgenden zwei Jahrzehnten nehmen sie Muddy Waters, Howlin' Wolf, Little Walter, Sonny Boy Williamson II, Bo Diddley, Chuck Berry, Etta James und viele andere auf." },
      pl: { title: "Chess Records, Chicago", body: "Bracia Leonard i Phil Chess, polsko-żydowscy imigranci, wchodzą do małej chicagowskiej wytwórni Aristocrat. Kilka lat później zmieniają jej nazwę na Chess i przez kolejne dwie dekady nagrywają Muddy'ego Watersa, Howlin' Wolfa, Little Waltera, Sonny'ego Boya Williamsona II, Bo Diddleya, Chucka Berry'ego, Ettę James i wielu innych." },
    },
  },
  {
    years: "1958",
    img: IMG.amp,
    text: {
      en: { title: "Muddy shocks Britain", body: "Muddy Waters tours Britain with a Telecaster turned up loud. Folk critics are appalled, but a generation of teenagers — including the future Rolling Stones, Yardbirds and Cream — never recovers." },
      no: { title: "Muddy sjokkerer britene", body: "Muddy Waters turnerer i Storbritannia med en Telecaster på høyt volum. Folkemusikkritikerne er rystet, men en generasjon tenåringer, blant dem de som skulle bli Rolling Stones, Yardbirds og Cream, kommer aldri over det." },
      sv: { title: "Muddy chockar britterna", body: "Muddy Waters turnerar i Storbritannien med en Telecaster på hög volym. Folkmusikkritikerna är förfärade, men en generation tonåringar, bland dem de blivande Rolling Stones, Yardbirds och Cream, kommer aldrig över det." },
      de: { title: "Muddy schockiert die Briten", body: "Muddy Waters tourt mit einer laut aufgedrehten Telecaster durch Großbritannien. Die Folk-Kritiker sind entsetzt, aber eine Generation von Teenagern, darunter die späteren Rolling Stones, Yardbirds und Cream, erholt sich nie davon." },
      pl: { title: "Muddy szokuje Brytyjczyków", body: "Muddy Waters jeździ po Wielkiej Brytanii z głośno rozkręconym Telecasterem. Krytycy folkowi są oburzeni, ale pokolenie nastolatków, w tym przyszli Rolling Stonesi, Yardbirds i Cream, nigdy się z tego nie otrząśnie." },
    },
  },
  {
    years: "1962 — 1969",
    img: IMG.stage,
    text: {
      en: { title: "British invasion of the blues", body: "The Stones (named after a Muddy song), John Mayall's Bluesbreakers, Cream, Fleetwood Mac, Led Zeppelin — British rock is essentially Chicago blues louder and longer. Many of the original Chess artists tour Europe for the first time." },
      no: { title: "Britene tar bluesen tilbake", body: "Stones, oppkalt etter en Muddy-låt, John Mayalls Bluesbreakers, Cream, Fleetwood Mac og Led Zeppelin: Britisk rock er i bunn og grunn Chicago-blues, høyere og lengre. Mange av de opprinnelige Chess-artistene turnerer i Europa for første gang." },
      sv: { title: "Britterna tar bluesen tillbaka", body: "Stones, döpta efter en Muddy-låt, John Mayalls Bluesbreakers, Cream, Fleetwood Mac och Led Zeppelin: brittisk rock är i grunden Chicagoblues, högre och längre. Många av de ursprungliga Chess-artisterna turnerar i Europa för första gången." },
      de: { title: "Die britische Invasion des Blues", body: "Die Stones, benannt nach einem Muddy-Song, John Mayalls Bluesbreakers, Cream, Fleetwood Mac, Led Zeppelin: Britischer Rock ist im Kern Chicago Blues, nur lauter und länger. Viele der ursprünglichen Chess-Künstler touren zum ersten Mal durch Europa." },
      pl: { title: "Brytyjska inwazja bluesa", body: "Stonesi, nazwani od utworu Muddy'ego, Bluesbreakers Johna Mayalla, Cream, Fleetwood Mac, Led Zeppelin: brytyjski rock to w gruncie rzeczy blues z Chicago, tylko głośniejszy i dłuższy. Wielu pierwszych artystów Chess po raz pierwszy jedzie w trasę po Europie." },
    },
  },
  {
    years: "1980s — today",
    img: IMG.crowd,
    text: {
      en: { title: "Living tradition", body: "Stevie Ray Vaughan, Robert Cray, Bonnie Raitt and Buddy Guy keep the music in arenas. A new generation — Gary Clark Jr., Larkin Poe, Christone \"Kingfish\" Ingram, Joanne Shaw Taylor — proves the blues is not a museum piece." },
      no: { years: "1980-årene — i dag", title: "En levende tradisjon", body: "Stevie Ray Vaughan, Robert Cray, Bonnie Raitt og Buddy Guy holder musikken på de store scenene. En ny generasjon, med Gary Clark Jr., Larkin Poe, Christone «Kingfish» Ingram og Joanne Shaw Taylor, viser at bluesen ikke hører hjemme på museum." },
      sv: { years: "1980-talet — i dag", title: "En levande tradition", body: "Stevie Ray Vaughan, Robert Cray, Bonnie Raitt och Buddy Guy håller musiken kvar på de stora scenerna. En ny generation, med Gary Clark Jr., Larkin Poe, Christone ”Kingfish” Ingram och Joanne Shaw Taylor, visar att bluesen inte hör hemma på museum." },
      de: { years: "1980er — heute", title: "Lebendige Tradition", body: "Stevie Ray Vaughan, Robert Cray, Bonnie Raitt und Buddy Guy halten die Musik auf den großen Bühnen. Eine neue Generation mit Gary Clark Jr., Larkin Poe, Christone „Kingfish“ Ingram und Joanne Shaw Taylor beweist, dass der Blues kein Museumsstück ist." },
      pl: { years: "Lata 80. XX w. — dziś", title: "Żywa tradycja", body: "Stevie Ray Vaughan, Robert Cray, Bonnie Raitt i Buddy Guy utrzymują tę muzykę na wielkich scenach. Nowe pokolenie, z Garym Clarkiem Jr., Larkin Poe, Christone'em „Kingfishem” Ingramem i Joanne Shaw Taylor, udowadnia, że blues to nie eksponat muzealny." },
    },
  },
];
