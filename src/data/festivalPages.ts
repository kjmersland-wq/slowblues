import type { ArtistLocale } from "@/lib/locale";
import { IMG } from "./images";

export type FestivalPage = {
  slug: string;
  image: string;
  /** Lead, then one paragraph each. */
  text: Record<ArtistLocale, [string, string, string]>;
  sources: { name: string; url: string }[];
  /** Artists mentioned or playing here who have a profile on SlowBlues. */
  artists?: { name: string; slug: string }[];
};

/** Texts for /festivals/<slug>. Name, place and dates come from FESTIVALS in blues.ts. */
export const FESTIVAL_PAGES: FestivalPage[] = [
  {
    slug: "notodden-blues-festival",
    image: IMG.crowd,
    text: {
      en: [
        "In the first days of August a small industrial town in Telemark turns into a blues town. Ask a Norwegian where the blues lives, and this is the answer you get.",
        "It began in 1988, when local enthusiasts stood surety for a bank loan themselves. About 2,000 tickets were sold that first year. In 2011 around 18,000 people bought one.",
        "The festival has won the Keeping the Blues Alive Award from the Blues Foundation in Memphis, and young players get a seminar of their own, which ends with a concert.",
      ],
      no: [
        "De første dagene i august blir en liten industriby i Telemark til en bluesby. Spør en nordmann hvor bluesen bor, og dette er svaret du får.",
        "Det begynte i 1988, da lokale ildsjeler selv garanterte for et banklån. Rundt 2000 billetter ble solgt det første året. I 2011 kjøpte omtrent 18 000 mennesker billett.",
        "Festivalen har fått Keeping the Blues Alive-prisen fra Blues Foundation i Memphis, og unge musikere har sitt eget seminar som ender med en konsert.",
      ],
      sv: [
        "De första dagarna i augusti förvandlas en liten industristad i Telemark till en bluesstad. Fråga en norrman var bluesen bor, så är det här svaret du får.",
        "Det började 1988, när lokala eldsjälar själva gick i borgen för ett banklån. Omkring 2 000 biljetter såldes det första året. 2011 köpte ungefär 18 000 personer biljett.",
        "Festivalen har fått priset Keeping the Blues Alive av Blues Foundation i Memphis, och unga musiker har ett eget seminarium som avslutas med en konsert.",
      ],
      de: [
        "In den ersten Augusttagen wird aus einer kleinen Industriestadt in der Telemark eine Bluesstadt. Frag in Norwegen, wo der Blues wohnt, und du bekommst diese Antwort.",
        "Angefangen hat es 1988, als Enthusiasten aus dem Ort selbst für einen Bankkredit bürgten. Rund 2.000 Karten wurden im ersten Jahr verkauft. 2011 kauften etwa 18.000 Menschen eine Karte.",
        "Das Festival hat den Keeping the Blues Alive Award der Blues Foundation in Memphis bekommen, und junge Musiker haben ein eigenes Seminar, das mit einem Konzert endet.",
      ],
      pl: [
        "W pierwszych dniach sierpnia małe przemysłowe miasto w Telemarku zmienia się w miasto bluesa. Zapytaj w Norwegii, gdzie mieszka blues, a usłyszysz właśnie tę nazwę.",
        "Zaczęło się w 1988 roku, gdy miejscowi entuzjaści sami poręczyli kredyt w banku. W pierwszym roku sprzedano około 2000 biletów. W 2011 roku bilet kupiło mniej więcej 18 000 osób.",
        "Festiwal otrzymał nagrodę Keeping the Blues Alive od Blues Foundation w Memphis, a młodzi muzycy mają własne warsztaty zakończone koncertem.",
      ],
    },
    sources: [
      { name: "Notodden Blues Festival", url: "https://www.bluesfest.no/" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Notodden_Blues_Festival" },
    ],
    artists: [{ name: "Knut Reiersrud", slug: "knut-reiersrud" }, { name: "The Zac Schulze Gang", slug: "zac-schulze-gang" }],
  },
  {
    slug: "skanevik-bluesfestival",
    image: IMG.stage,
    text: {
      en: [
        "Skånevik is a small village by the fjord in Etne, in the west of Norway. For three days in July it fills up with people who came for the music.",
        "The programme mixes blues with rock 'n' roll and soul. Joe Bonamassa, Shemekia Copeland and Louisiana Red were all on the bill in 2007, together with Paul Rodgers and The Waterboys.",
        "Getting here is part of the trip: about an hour and a half by car from Haugesund, and a little under four hours from Bergen. There is camping for people with a festival pass.",
      ],
      no: [
        "Skånevik er ei lita bygd ved fjorden i Etne på Vestlandet. I tre dager i juli fylles den av folk som har kommet for musikken.",
        "Programmet blander blues med rock 'n' roll og soul. I 2007 sto både Joe Bonamassa, Shemekia Copeland og Louisiana Red på plakaten, sammen med Paul Rodgers og The Waterboys.",
        "Veien hit er en del av turen: rundt halvannen time med bil fra Haugesund, og litt under fire timer fra Bergen. Har du festivalpass, kan du bo på camping.",
      ],
      sv: [
        "Skånevik är en liten by vid fjorden i Etne i västra Norge. Under tre dagar i juli fylls den av folk som har kommit för musikens skull.",
        "Programmet blandar blues med rock 'n' roll och soul. 2007 stod både Joe Bonamassa, Shemekia Copeland och Louisiana Red på affischen, tillsammans med Paul Rodgers och The Waterboys.",
        "Vägen dit är en del av resan: ungefär en och en halv timme med bil från Haugesund och knappt fyra timmar från Bergen. Med festivalpass kan du bo på camping.",
      ],
      de: [
        "Skånevik ist ein kleines Dorf am Fjord in der Gemeinde Etne im Westen Norwegens. Drei Tage im Juli füllt es sich mit Menschen, die wegen der Musik gekommen sind.",
        "Das Programm mischt Blues mit Rock 'n' Roll und Soul. 2007 standen Joe Bonamassa, Shemekia Copeland und Louisiana Red auf dem Plakat, zusammen mit Paul Rodgers und The Waterboys.",
        "Schon die Anfahrt gehört dazu: etwa anderthalb Stunden mit dem Auto von Haugesund, knapp vier Stunden von Bergen. Wer einen Festivalpass hat, kann campen.",
      ],
      pl: [
        "Skånevik to mała wioska nad fiordem w gminie Etne, na zachodzie Norwegii. Przez trzy lipcowe dni wypełniają ją ludzie, którzy przyjechali dla muzyki.",
        "Program łączy bluesa z rock 'n' rollem i soulem. W 2007 roku na plakacie byli Joe Bonamassa, Shemekia Copeland i Louisiana Red, a obok nich Paul Rodgers i The Waterboys.",
        "Sama droga jest częścią wyprawy: około półtorej godziny samochodem z Haugesund i niecałe cztery godziny z Bergen. Z karnetem festiwalowym można nocować na kempingu.",
      ],
    },
    sources: [
      { name: "Skånevik Bluesfestival", url: "https://www.skaanevik-blues.com/" },
      { name: "Fjord Norway", url: "https://www.fjordnorway.com/en/events/skanevik-bluesfestival-" },
    ],
    artists: [{ name: "Joe Bonamassa", slug: "joe-bonamassa" }, { name: "Shemekia Copeland", slug: "shemekia-copeland" }],
  },
  {
    slug: "memphis-in-may",
    image: IMG.beale,
    text: {
      en: [
        "Memphis has thrown its own party every May since 1977, and that first year gave the city the Beale Street Music Festival too, at the corner of Beale and Third.",
        "Check before you book. The music festival was put on pause, and the organiser said in 2025 that it planned to bring it back in the summer of 2026. We have not found it on the organiser's calendar for 2027.",
        "Memphis in May itself goes on. The World Championship Barbecue Cooking Contest is listed for 12 to 15 May 2027 at Liberty Park. And Beale Street is there all year round.",
      ],
      no: [
        "Memphis har holdt sin egen fest hver mai siden 1977, og det første året ga også byen Beale Street Music Festival, på hjørnet av Beale og Third.",
        "Sjekk før du bestiller. Musikkfestivalen ble satt på pause, og arrangøren sa i 2025 at planen var å ta den tilbake sommeren 2026. Vi har ikke funnet den i arrangørens kalender for 2027.",
        "Selve Memphis in May fortsetter. VM i barbecue står oppført 12.–15. mai 2027 i Liberty Park. Og Beale Street ligger der hele året.",
      ],
      sv: [
        "Memphis har haft sin egen fest varje maj sedan 1977, och det första året gav också staden Beale Street Music Festival, i hörnet av Beale och Third.",
        "Kolla innan du bokar. Musikfestivalen pausades, och arrangören sa 2025 att planen var att ta tillbaka den sommaren 2026. Vi har inte hittat den i arrangörens kalender för 2027.",
        "Själva Memphis in May fortsätter. VM i barbecue är inplanerat 12–15 maj 2027 i Liberty Park. Och Beale Street finns där året om.",
      ],
      de: [
        "Seit 1977 feiert Memphis jeden Mai sein eigenes Fest, und schon das erste Jahr brachte der Stadt auch das Beale Street Music Festival, an der Ecke Beale und Third.",
        "Schau nach, bevor du buchst. Das Musikfestival wurde ausgesetzt, und der Veranstalter erklärte 2025, es solle im Sommer 2026 zurückkommen. Im Kalender des Veranstalters für 2027 haben wir es nicht gefunden.",
        "Memphis in May selbst geht weiter. Die Barbecue-Weltmeisterschaft ist für den 12. bis 15. Mai 2027 im Liberty Park angekündigt. Und die Beale Street ist das ganze Jahr da.",
      ],
      pl: [
        "Memphis od 1977 roku ma w maju własne święto, a już pierwszy rok dał miastu także Beale Street Music Festival, na rogu Beale i Third.",
        "Sprawdź, zanim zarezerwujesz. Festiwal muzyczny został zawieszony, a organizator zapowiadał w 2025 roku, że chce go przywrócić latem 2026. W kalendarzu organizatora na 2027 rok go nie znaleźliśmy.",
        "Samo Memphis in May trwa dalej. Mistrzostwa świata w barbecue zapowiedziano na 12–15 maja 2027 w Liberty Park. A Beale Street czeka przez cały rok.",
      ],
    },
    sources: [
      { name: "Memphis in May", url: "https://memphisinmay.org/about/history" },
      { name: "Memphis Flyer", url: "https://www.memphisflyer.com/beale-street-music-fest-on-pause-this-year/" },
    ],
  },
  {
    slug: "chicago-blues-festival",
    image: IMG.crowd,
    text: {
      en: [
        "Free blues in the middle of the city that plugged it in. No ticket, no gate, just find yourself a seat.",
        "The first one was held in Grant Park in 1984, the year after Muddy Waters died, and it was held in his memory. Later the festival moved a few blocks to Millennium Park.",
        "The city runs it and puts it on early in June. In 2026 the music also reached the Ramova Theatre in Bridgeport and Maxwell Street Market. Seats at the Jay Pritzker Pavilion go to whoever comes first.",
      ],
      no: [
        "Gratis blues midt i byen som satte strøm på den. Ingen billett, ingen port, bare finn deg en plass.",
        "Den første ble holdt i Grant Park i 1984, året etter at Muddy Waters døde, og den ble holdt til minne om ham. Senere flyttet festivalen noen kvartaler, til Millennium Park.",
        "Det er byen selv som arrangerer, tidlig i juni. I 2026 nådde musikken også Ramova Theatre i Bridgeport og Maxwell Street Market. På Jay Pritzker Pavilion gjelder førstemann til setene.",
      ],
      sv: [
        "Gratis blues mitt i staden som satte ström på den. Ingen biljett, ingen grind, leta bara upp en plats.",
        "Den första hölls i Grant Park 1984, året efter att Muddy Waters dog, och den hölls till hans minne. Senare flyttade festivalen några kvarter, till Millennium Park.",
        "Det är staden själv som arrangerar, i början av juni. 2026 nådde musiken också Ramova Theatre i Bridgeport och Maxwell Street Market. På Jay Pritzker Pavilion gäller först till kvarn.",
      ],
      de: [
        "Blues umsonst, mitten in der Stadt, die ihn unter Strom gesetzt hat. Kein Ticket, kein Einlass, such dir einfach einen Platz.",
        "Das erste Festival fand 1984 im Grant Park statt, ein Jahr nach dem Tod von Muddy Waters und ihm zum Gedenken. Später zog es ein paar Blocks weiter in den Millennium Park.",
        "Veranstalter ist die Stadt selbst, Termin ist Anfang Juni. 2026 gab es auch Musik im Ramova Theatre in Bridgeport und auf dem Maxwell Street Market. Im Jay Pritzker Pavilion gilt: Wer zuerst kommt, sitzt.",
      ],
      pl: [
        "Darmowy blues w samym środku miasta, które podłączyło go do prądu. Bez biletu i bez bramek, wystarczy znaleźć sobie miejsce.",
        "Pierwszy festiwal odbył się w Grant Park w 1984 roku, rok po śmierci Muddy'ego Watersa, i był poświęcony jego pamięci. Później przeniósł się kilka przecznic dalej, do Millennium Park.",
        "Organizuje go samo miasto, na początku czerwca. W 2026 roku muzyka dotarła też do Ramova Theatre w Bridgeport i na Maxwell Street Market. W Jay Pritzker Pavilion siada ten, kto pierwszy przyjdzie.",
      ],
    },
    sources: [
      { name: "City of Chicago", url: "https://www.chicago.gov/city/en/depts/dca/supp_info/chicago_blues_festival1.html" },
      { name: "Choose Chicago", url: "https://choosechicago.com/articles/festivals-special-events/chicago-blues-festival" },
    ],
    artists: [{ name: "Muddy Waters", slug: "muddy-waters" }],
  },
  {
    slug: "king-biscuit-blues-festival",
    image: IMG.delta,
    text: {
      en: [
        "Helena, Arkansas, sits right on the bank of the Mississippi. Come here in October and you hear the blues in a town that helped send it out over the radio.",
        "The name comes from King Biscuit Time, first broadcast on KFFA in 1941, with Sonny Boy Williamson II and Robert Lockwood Jr. playing live. The first festival came in 1986. It lasted one day, drew about 500 people, and early shows were played from a flatbed truck by the old train depot.",
        "Now it lasts three days. From 2005 it had to go by another name for some years because of a dispute over the rights, but the Biscuit came home.",
      ],
      no: [
        "Helena i Arkansas ligger helt nede ved bredden av Mississippi. Kom hit i oktober, så hører du bluesen i en by som var med på å sende den ut på radio.",
        "Navnet kommer fra King Biscuit Time, første gang på lufta på KFFA i 1941, med Sonny Boy Williamson II og Robert Lockwood Jr. live i studio. Den første festivalen kom i 1986. Den varte én dag, trakk rundt 500 mennesker, og de tidlige konsertene ble spilt fra et lasteplan ved den gamle jernbanestasjonen.",
        "Nå varer den i tre dager. Fra 2005 måtte den bruke et annet navn i noen år på grunn av en strid om rettighetene, men så kom Biscuit hjem igjen.",
      ],
      sv: [
        "Helena i Arkansas ligger alldeles vid Mississippis strand. Kom hit i oktober, så hör du bluesen i en stad som var med och sände ut den i radio.",
        "Namnet kommer från King Biscuit Time, som först sändes på KFFA 1941, med Sonny Boy Williamson II och Robert Lockwood Jr. live. Den första festivalen kom 1986. Den varade en dag, drog omkring 500 personer, och de tidiga konserterna spelades från ett lastbilsflak vid den gamla järnvägsstationen.",
        "Nu varar den i tre dagar. Från 2005 fick den heta något annat under några år på grund av en tvist om rättigheterna, men sedan kom Biscuit hem igen.",
      ],
      de: [
        "Helena in Arkansas liegt direkt am Ufer des Mississippi. Wer im Oktober herkommt, hört den Blues in einer Stadt, die ihn mit ins Radio gebracht hat.",
        "Der Name kommt von King Biscuit Time, 1941 zum ersten Mal auf KFFA zu hören, live mit Sonny Boy Williamson II und Robert Lockwood Jr. Das erste Festival gab es 1986. Es dauerte einen Tag, etwa 500 Leute kamen, und die frühen Konzerte wurden von der Ladefläche eines Lastwagens am alten Bahnhof gespielt.",
        "Heute dauert es drei Tage. Ab 2005 musste es wegen eines Streits um die Rechte einige Jahre anders heißen, aber dann kam der Biscuit wieder nach Hause.",
      ],
      pl: [
        "Helena w Arkansas leży tuż nad brzegiem Missisipi. Przyjedź tu w październiku, a usłyszysz bluesa w mieście, które pomogło wysłać go w świat przez radio.",
        "Nazwa pochodzi od audycji King Biscuit Time, nadawanej w KFFA od 1941 roku, z Sonnym Boyem Williamsonem II i Robertem Lockwoodem Jr. grającymi na żywo. Pierwszy festiwal odbył się w 1986 roku. Trwał jeden dzień, przyszło około 500 osób, a wczesne koncerty grano z platformy ciężarówki przy starym dworcu.",
        "Dziś trwa trzy dni. Od 2005 roku przez kilka lat musiał nosić inną nazwę z powodu sporu o prawa, ale potem Biscuit wrócił do domu.",
      ],
    },
    sources: [
      { name: "King Biscuit Blues Festival", url: "https://kingbiscuitfestival.com/" },
      { name: "Encyclopedia of Arkansas", url: "https://encyclopediaofarkansas.net/entries/king-biscuit-blues-festival-599/" },
    ],
  },
  {
    slug: "cognac-blues-passions",
    image: IMG.stage,
    text: {
      en: [
        "Four summer evenings in the town that gave the brandy its name. The big concerts are held in the Jardin Public, the town park.",
        "Michel Rolland started the festival in 1994. These days the bill stretches well beyond the blues, so read the programme with your blues ears on: the names you are looking for are often on the smaller stages.",
        "There are free concerts on Place François Ier and sessions at the Château de Cognac, and in 2027 the opening night is on Île Madame in neighbouring Jarnac.",
      ],
      no: [
        "Fire sommerkvelder i byen som ga brennevinet navnet sitt. De store konsertene holdes i Jardin Public, byparken.",
        "Michel Rolland startet festivalen i 1994. I dag strekker plakaten seg langt utenfor bluesen, så les programmet med bluesørene på: navnene du leter etter, står ofte på de mindre scenene.",
        "Det er gratiskonserter på Place François Ier og sessions på Château de Cognac, og i 2027 er åpningskvelden på Île Madame i nabobyen Jarnac.",
      ],
      sv: [
        "Fyra sommarkvällar i staden som gav konjaken dess namn. De stora konserterna hålls i Jardin Public, stadsparken.",
        "Michel Rolland startade festivalen 1994. I dag sträcker sig affischen långt utanför bluesen, så läs programmet med bluesöronen på: namnen du letar efter finns ofta på de mindre scenerna.",
        "Det är gratiskonserter på Place François Ier och sessions på Château de Cognac, och 2027 hålls öppningskvällen på Île Madame i grannstaden Jarnac.",
      ],
      de: [
        "Vier Sommerabende in der Stadt, die dem Weinbrand seinen Namen gab. Die großen Konzerte finden im Jardin Public statt, dem Stadtpark.",
        "Michel Rolland hat das Festival 1994 gegründet. Heute reicht das Programm weit über den Blues hinaus, also lies es mit Bluesohren: Die Namen, die du suchst, stehen oft auf den kleineren Bühnen.",
        "Auf der Place François Ier gibt es Konzerte bei freiem Eintritt, im Château de Cognac Sessions, und 2027 findet der Eröffnungsabend auf der Île Madame im benachbarten Jarnac statt.",
      ],
      pl: [
        "Cztery letnie wieczory w mieście, od którego koniak wziął nazwę. Duże koncerty odbywają się w Jardin Public, parku miejskim.",
        "Festiwal założył Michel Rolland w 1994 roku. Dziś program wykracza daleko poza bluesa, więc czytaj go bluesowym uchem: nazwiska, których szukasz, często grają na mniejszych scenach.",
        "Na Place François Ier są darmowe koncerty, w Château de Cognac sesje, a w 2027 roku wieczór otwarcia odbędzie się na Île Madame w sąsiednim Jarnac.",
      ],
    },
    sources: [
      { name: "Cognac Blues Passions", url: "https://bluespassions.com/" },
      { name: "The Blues Magazine", url: "https://www.thebluesmagazine.com/cognac-blues-passions-2027-lineup/" },
    ],
    artists: [{ name: "Gaëlle Buswel", slug: "gaelle-buswel" }],
  },
  {
    slug: "mississippi-valley-blues-festival",
    image: IMG.delta,
    text: {
      en: [
        "The Mississippi runs past Davenport, Iowa, too, and here the blues is played right beside it, in LeClaire Park.",
        "The Mississippi Valley Blues Society was founded in 1984 and held its first festival the year after, with local and regional bands. The Blues Foundation has honoured the society several times.",
        "The festival used to be a July party. In 2026 it was held on 18 and 19 September, so look at the society's own page before you plan the trip.",
      ],
      no: [
        "Mississippi renner forbi Davenport i Iowa også, og her spilles bluesen rett ved elva, i LeClaire Park.",
        "Mississippi Valley Blues Society ble stiftet i 1984 og holdt sin første festival året etter, med lokale og regionale band. Blues Foundation har hedret foreningen flere ganger.",
        "Før var dette en julifest. I 2026 ble den holdt 18. og 19. september, så ta en titt på foreningens egen side før du planlegger turen.",
      ],
      sv: [
        "Mississippi rinner förbi Davenport i Iowa också, och här spelas bluesen alldeles intill floden, i LeClaire Park.",
        "Mississippi Valley Blues Society bildades 1984 och höll sin första festival året därpå, med lokala och regionala band. Blues Foundation har hedrat föreningen flera gånger.",
        "Förr var det här en julifest. 2026 hölls den 18 och 19 september, så titta på föreningens egen sida innan du planerar resan.",
      ],
      de: [
        "Auch an Davenport in Iowa fließt der Mississippi vorbei, und hier wird der Blues direkt am Fluss gespielt, im LeClaire Park.",
        "Die Mississippi Valley Blues Society wurde 1984 gegründet und veranstaltete im Jahr darauf ihr erstes Festival, mit Bands aus der Stadt und der Region. Die Blues Foundation hat den Verein mehrfach ausgezeichnet.",
        "Früher wurde im Juli gefeiert. 2026 fand das Festival am 18. und 19. September statt, also schau auf die Seite des Vereins, bevor du die Reise planst.",
      ],
      pl: [
        "Missisipi płynie także obok Davenport w stanie Iowa, a bluesa gra się tu tuż nad rzeką, w LeClaire Park.",
        "Mississippi Valley Blues Society powstało w 1984 roku, a rok później zorganizowało pierwszy festiwal, z zespołami z miasta i okolicy. Blues Foundation kilka razy nagradzała to stowarzyszenie.",
        "Dawniej świętowano w lipcu. W 2026 roku festiwal odbył się 18 i 19 września, więc zajrzyj na stronę stowarzyszenia, zanim zaplanujesz podróż.",
      ],
    },
    sources: [
      { name: "Mississippi Valley Blues Society", url: "https://www.mvbs.org/preserve/" },
      { name: "Blues Fest 2026", url: "https://mvbs.org" },
    ],
  },
  {
    slug: "moulin-blues-ospel",
    image: IMG.crowd,
    text: {
      en: [
        "Two days in May in Ospel, a village in the south of the Netherlands. This is a festival made by people who love it: around 500 volunteers from the area help run it.",
        "It started in 1986 as a weekend of blues and roots, and has kept to that. After two years lost to the pandemic, 2027 brings the 40th edition.",
        "Kim Wilson, King King, Patrick Sweany and the Luke Winslow-King Band are among the names announced for the anniversary.",
      ],
      no: [
        "To dager i mai i Ospel, en landsby sør i Nederland. Dette er en festival laget av folk som er glad i den: rundt 500 frivillige fra området hjelper til.",
        "Den startet i 1986 som en helg med blues og roots, og har holdt seg til det. Etter to år som forsvant i pandemien, kommer den 40. utgaven i 2027.",
        "Kim Wilson, King King, Patrick Sweany og Luke Winslow-King Band er blant navnene som er klare for jubileet.",
      ],
      sv: [
        "Två dagar i maj i Ospel, en by i södra Nederländerna. Det här är en festival gjord av folk som älskar den: omkring 500 volontärer från trakten hjälper till.",
        "Den startade 1986 som en helg med blues och roots och har hållit fast vid det. Efter två år som försvann i pandemin kommer den 40:e upplagan 2027.",
        "Kim Wilson, King King, Patrick Sweany och Luke Winslow-King Band är bland namnen som är klara för jubileet.",
      ],
      de: [
        "Zwei Tage im Mai in Ospel, einem Dorf im Süden der Niederlande. Dieses Festival machen Leute, die es lieben: Rund 500 Freiwillige aus der Gegend helfen mit.",
        "1986 begann es als Wochenende mit Blues und Roots, und dabei ist es geblieben. Nach zwei Jahren Pause wegen der Pandemie steht 2027 die 40. Ausgabe an.",
        "Kim Wilson, King King, Patrick Sweany und die Luke Winslow-King Band gehören zu den Namen, die für das Jubiläum feststehen.",
      ],
      pl: [
        "Dwa majowe dni w Ospel, wsi na południu Holandii. Ten festiwal robią ludzie, którzy go kochają: pomaga około 500 wolontariuszy z okolicy.",
        "Zaczął się w 1986 roku jako weekend z bluesem i muzyką roots i tego się trzyma. Po dwóch latach przerwy w pandemii w 2027 roku odbędzie się 40. edycja.",
        "Wśród ogłoszonych wykonawców jubileuszu są Kim Wilson, King King, Patrick Sweany i Luke Winslow-King Band.",
      ],
    },
    sources: [
      { name: "Moulin Blues", url: "https://www.moulinblues.nl/en/" },
      { name: "Nederweert24", url: "https://www.nederweert24.nl/2026/12/01/kaartverkoop-40e-editie-moulin-blues-van-start/" },
    ],
    artists: [{ name: "King King", slug: "king-king" }],
  },
  {
    slug: "european-blues-challenge",
    image: IMG.stage,
    text: {
      en: [
        "Bands from all over Europe, one stage, and a new city every time. If you want to know who you will be hearing at the festivals in a few years, start here.",
        "The European Blues Union held the first challenge in Berlin in 2011. Since then it has travelled to Toulouse, Riga, Brussels, Hell in Norway, Malmö, Chorzów and Split, among other places.",
        "The 15th edition is in Vila do Conde, on the coast north of Porto in Portugal, at the Municipal Theatre. There are semi-finals, a grand final and a blues market.",
      ],
      no: [
        "Band fra hele Europa, én scene og en ny by hver gang. Vil du vite hvem du får høre på festivalene om noen år, er dette stedet å begynne.",
        "European Blues Union holdt den første konkurransen i Berlin i 2011. Siden har den blant annet vært i Toulouse, Riga, Brussel, Hell i Trøndelag, Malmö, Chorzów og Split.",
        "Den 15. utgaven holdes i Vila do Conde, på kysten nord for Porto i Portugal, i byens teater. Det blir semifinaler, finale og bluesmarked.",
      ],
      sv: [
        "Band från hela Europa, en scen och en ny stad varje gång. Vill du veta vilka du får höra på festivalerna om några år är det här du ska börja.",
        "European Blues Union höll den första tävlingen i Berlin 2011. Sedan dess har den bland annat varit i Toulouse, Riga, Bryssel, Hell i Norge, Malmö, Chorzów och Split.",
        "Den 15:e upplagan hålls i Vila do Conde, på kusten norr om Porto i Portugal, i stadens teater. Det blir semifinaler, final och bluesmarknad.",
      ],
      de: [
        "Bands aus ganz Europa, eine Bühne und jedes Mal eine neue Stadt. Wer wissen will, wen man in ein paar Jahren auf den Festivals hört, fängt hier an.",
        "Die European Blues Union veranstaltete den ersten Wettbewerb 2011 in Berlin. Seitdem war er unter anderem in Toulouse, Riga, Brüssel, Hell in Norwegen, Malmö, Chorzów und Split.",
        "Die 15. Ausgabe findet in Vila do Conde statt, an der Küste nördlich von Porto in Portugal, im Stadttheater. Es gibt Halbfinale, Finale und einen Bluesmarkt.",
      ],
      pl: [
        "Zespoły z całej Europy, jedna scena i za każdym razem inne miasto. Jeśli chcesz wiedzieć, kogo za kilka lat usłyszysz na festiwalach, zacznij tutaj.",
        "European Blues Union zorganizowała pierwszy konkurs w Berlinie w 2011 roku. Od tego czasu gościł między innymi w Tuluzie, Rydze, Brukseli, norweskim Hell, Malmö, Chorzowie i Splicie.",
        "15. edycja odbędzie się w Vila do Conde, na wybrzeżu na północ od Porto w Portugalii, w teatrze miejskim. W programie są półfinały, wielki finał i targi bluesowe.",
      ],
    },
    sources: [
      { name: "European Blues Union: EBC 2027", url: "https://europeanbluesunion.com/experience-ebc2027-in-vila-do-conde-portugal-official-visitor-event-guide/" },
      { name: "European Blues Union", url: "https://europeanbluesunion.com/?p=11000" },
    ],
  },
  {
    slug: "rawa-blues-festival",
    image: IMG.crowd,
    text: {
      en: [
        "One long Saturday of blues under the roof of Spodek, the arena in Katowice that looks like a flying saucer. They call it the world's largest indoor blues festival.",
        "Irek Dudek started it in 1981 and named it after the river that runs through the city. The first one drew about 500 people and some 20 Polish bands. The first guest from abroad came in 1992.",
        "The day begins on the small stage, where new bands play and the audience votes one of them up onto the big one. After a year's break the festival is back in Spodek with its 45th edition. Tickets go on sale in March 2027.",
      ],
      no: [
        "En lang lørdag med blues under taket i Spodek, arenaen i Katowice som ser ut som en flygende tallerken. Selv kaller de det verdens største innendørs bluesfestival.",
        "Irek Dudek startet den i 1981 og ga den navn etter elva som renner gjennom byen. Den første trakk rundt 500 mennesker og omtrent 20 polske band. Den første gjesten fra utlandet kom i 1992.",
        "Dagen begynner på den lille scenen, der nye band spiller og publikum stemmer ett av dem opp på den store. Etter et års pause er festivalen tilbake i Spodek med sin 45. utgave. Billettsalget starter i mars 2027.",
      ],
      sv: [
        "En lång lördag med blues under taket i Spodek, arenan i Katowice som ser ut som ett flygande tefat. Själva kallar de det världens största bluesfestival inomhus.",
        "Irek Dudek startade den 1981 och gav den namn efter floden som rinner genom staden. Den första drog omkring 500 personer och ett tjugotal polska band. Den första gästen från utlandet kom 1992.",
        "Dagen börjar på den lilla scenen, där nya band spelar och publiken röstar upp ett av dem på den stora. Efter ett års uppehåll är festivalen tillbaka i Spodek med sin 45:e upplaga. Biljetterna släpps i mars 2027.",
      ],
      de: [
        "Ein langer Samstag voller Blues unter dem Dach des Spodek, der Arena in Katowice, die wie eine fliegende Untertasse aussieht. Dort nennt man es das größte Indoor-Bluesfestival der Welt.",
        "Irek Dudek gründete es 1981 und benannte es nach dem Fluss, der durch die Stadt fließt. Zum ersten kamen etwa 500 Leute und rund 20 polnische Bands. Der erste Gast aus dem Ausland trat 1992 auf.",
        "Der Tag beginnt auf der kleinen Bühne, wo neue Bands spielen und das Publikum eine davon auf die große wählt. Nach einem Jahr Pause ist das Festival mit der 45. Ausgabe zurück im Spodek. Der Vorverkauf startet im März 2027.",
      ],
      pl: [
        "Jedna długa bluesowa sobota pod dachem Spodka, katowickiej hali, która wygląda jak latający talerz. Sami mówią o nim: największy na świecie festiwal bluesowy pod dachem.",
        "Irek Dudek założył go w 1981 roku i nazwał od rzeki płynącej przez miasto. Na pierwszy przyszło około 500 osób i zagrało mniej więcej 20 polskich zespołów. Pierwszy gość z zagranicy wystąpił w 1992 roku.",
        "Dzień zaczyna się na małej scenie, gdzie grają nowe zespoły, a publiczność głosem wysyła jeden z nich na dużą. Po rocznej przerwie festiwal wraca do Spodka z 45. edycją. Bilety trafią do sprzedaży w marcu 2027.",
      ],
    },
    sources: [
      { name: "Spodek Katowice", url: "https://www.spodekkatowice.pl/en/events/45th-rawa-blues-festival,4201.html" },
      { name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Rawa_Blues_Festival" },
    ],
  },
];
