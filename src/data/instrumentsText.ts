import type { ArtistLocale } from "@/lib/locale";

/** The texts of ./instruments.ts in the other languages. `notes` is keyed by the name in famousUsers. */
export type InstrumentText = { name?: string; description: string; bluesSignificance: string; notes: Record<string, string> };

export const INSTRUMENT_TEXT: Record<Exclude<ArtistLocale, "en">, Record<string, InstrumentText>> = {
  no: {
    "national-resonator": {
      description: "En National har metallkonusser inni kroppen som kaster lyden ut, og klangen blir lys, hard og metallisk. Tricone og enkeltkonus ble redningen for bluesfolk som skulle høres i bråkete juke joints lenge før noen hadde strøm i veggen.",
      bluesSignificance: "Før forsterkeren kom, var det resonatoren som lot en mann alene fylle et fullt rom. Stållyden ble selve lyden av Delta og country blues, og slideteknikken som vokste fram på den, lever i bluesen den dag i dag.",
      notes: { "Son House": "Spilte slide så det sved, på en National i stål", "Bukka White": "National Duolian og en høyrehånd som slo som en tromme", "Tampa Red": "«Gitartrollmannen» med sin gullbelagte National", "Blind Boy Fuller": "Resonator på mange av Piedmont-innspillingene" },
    },
    "gibson-es-150": {
      description: "ES-150 var en av de første elgitarene som virkelig solgte. Den fikk kallenavnet etter jazzgitaristen Charlie Christian, som gjorde den kjent, og mikrofonen heter fortsatt «Charlie Christian-mikrofonen». Tonen er varm og klar, og gitaren ble broen mellom det akustiske og det elektriske.",
      bluesSignificance: "Med ES-150 fikk bluesen kabel. Den fulle, myke tonen pekte mot det som skulle bli Chicago-lyden, og den viste at en elgitar var et ordentlig instrument og ikke et påfunn.",
      notes: { "T-Bone Walker": "Pioneren på elektrisk bluesgitar", "Eddie Durham": "Tidlig ute med strøm i både blues og jazz", "Lonnie Johnson": "Virtuosen midt mellom blues og jazz" },
    },
    "fender-telecaster": {
      description: "Telecasteren, som først het Broadcaster, var den første elgitaren med hel kropp som ble masseprodusert. To single coils, en påskrudd hals og ferdig med det. Tonen er lys og skjærer gjennom alt, og den hele kroppen hyler ikke når du skrur opp.",
      bluesSignificance: "Den skarpe tonen ble en del av Chicago-bluesen. Telecasteren tålte både volum og vreng uten å hyle, og det var akkurat det som trengtes da den elektriske bluesen ble høyere og røffere på 1950- og 60-tallet.",
      notes: { "Muddy Waters": "Den røde Telecasteren hans er blitt et ikon", "Albert Collins": "«The Master of the Telecaster»", "Jimmy Rogers": "Muddy Waters' høyre hånd på gitar" },
    },
    "fender-stratocaster": {
      description: "Stratocasteren kom med tre mikrofoner, en kropp som følger din egen, og en svai som holder stemmingen brukbart. Den går fra glassklar til syngende, og passer nesten uansett hva slags blues du spiller. Bryteren, først med tre stillinger og senere fem, ga klanger ingen hadde hatt før.",
      bluesSignificance: "Fra 1960-tallet ble Stratocasteren bluesgitaren mange så for seg. Med bending og svaiarm kunne den nesten snakke, og den satte tonen for flere generasjoner som ville spille blues med rock i blodet.",
      notes: { "Buddy Guy": "Prikkete Strat og null respekt for fartsgrensa", "Otis Rush": "Venstrehendt, med en tone som brenner", "Stevie Ray Vaughan": "«Number One» er blitt en legende i seg selv", "Jimi Hendrix": "Kjent for rock, men røttene sto dypt i bluesen" },
    },
    "gibson-les-paul": {
      description: "Les Paul har hel mahognikropp og lønnetopp, og tonen er tykk og lang. Fra 1957 kom de doble humbuckerne, som tok bort brummingen og ga en fetere og varmere lyd enn single coils.",
      bluesSignificance: "Den tykke, lange tonen ble selve bluesrocken. Skru opp forsterkeren, og Les Paulen svarer med en vreng som er både rik og rå. Den ble valget for dem som ville ha bluesen tyngre.",
      notes: { "Freddie King": "Goldtop-en ga ham tonen", "B.B. King": "Hadde en Les Paul Custom før han gikk over til ES-modellene", "John Lee Hooker": "Senere i karrieren", "Gary Moore": "Bluesrockens store ildsjel" },
    },
    "gibson-es-335": {
      description: "ES-335 var den første halvhule gitaren som ble en suksess. Midt inni ligger en hel blokk, og på sidene er den hul. Dermed får du sustain og ro fra en hel kropp, og litt av luften fra en hul.",
      bluesSignificance: "Det er denne familien vi forbinder med B.B. King og «Lucille». Den varme, syngende tonen passet som hånd i hanske til én tone om gangen, og nesten alle bluesgitarister etter ham har lært av det.",
      notes: { "B.B. King": "«Lucille», hans ES-335 og ES-355", "Eric Clapton": "Mye brukt i Cream" },
    },
    "hohner-marine-band": {
      description: "Marine Band er bluesmunnspillet framfor noe. Kam av tre, stemmetunger av messing og en klang som ble selve målestokken. Det finnes i alle tolv tonearter og gir den rå, nære lyden vi kaller blues harp.",
      bluesSignificance: "Det var Marine Band som formet lyden av bluesmunnspill. Fra enslige melodier på landet til forsterket munnspill i Chicago har dette lille instrumentet vært med på alt som er verdt å høre.",
      notes: { "Little Walter": "Snudde opp ned på forsterket munnspill", "Sonny Boy Williamson I": "Mesteren fra før krigen", "Sonny Boy Williamson II": "Rice Miller" },
    },
    "hohner-special-20": {
      description: "Special 20 fikk plastkam. Den er snillere mot leppene, tåler fukt og er god å spille på i timevis. Hohner-klangen er der fortsatt.",
      bluesSignificance: "Med Special 20 ble det lettere å begynne, uten at proffene måtte gi slipp på noe. Mange av dagens munnspillere velger det fordi det oppfører seg likt i alle tonearter.",
      notes: { "Charlie Musselwhite": "Mester på munnspill siden 1960-tallet", "Kim Wilson": "Fabulous Thunderbirds", "Rod Piazza": "Munnspill fra vestkysten" },
    },
    "fender-bassman": {
      description: "Den ble laget for bass, men gitaristene ville ha den for seg selv. 1959-modellen i tweed, med fire tiere, gir en varm og naturlig vreng som folk fortsatt jakter på. Den ble også malen for den første Marshallen.",
      bluesSignificance: "Bassman begynner å knurre før den blir for høy, og det er gull i blues. Spill mykt, og den er ren. Slå hardt, og den biter. Alt sitter i fingrene.",
      notes: { "Buddy Guy": "Bassman i tweed bak den rasende tonen", "Stevie Ray Vaughan": "En del av det legendariske oppsettet" },
    },
    "fender-super-reverb": {
      description: "Super Reverb har fire ti-tommere og Fenders egen romklang og vibrato. Den låter fullt og jevnt, er en fryd å ta opp, og fyller en klubb uten å blåse folk ut av den.",
      bluesSignificance: "Dette ble klubbforsterkeren i bluesen. Rik romklang og kremet vreng på scenevolum gjorde den til en venn for gitarister som trengte én forsterker til alt.",
      notes: { "Stevie Ray Vaughan": "Brukte flere Super Reverb", "Anson Funderburgh": "En av bærebjelkene i Texas-bluesen" },
    },
    "fender-deluxe-reverb": {
      description: "Lillebroren til Super Reverb, med én tolv-tommer og 22 watt. Den begynner å synge på lavere volum, så den er perfekt i studio og på små steder. Lett å bære er den også, og derfor står den overalt.",
      bluesSignificance: "Få forsterkere har vært med på flere bluesinnspillinger. Den gir kremet vreng uten at naboen ringer, og det er akkurat det du vil ha i et studio eller en liten klubb.",
      notes: { "Larry Carlton": "Studiolegende", "Robben Ford": "Jazz og blues i samme hånd", "Joe Bonamassa": "Bluesrock i vår tid" },
    },
    "astatic-jt30": {
      name: "Astatic JT-30-mikrofon",
      description: "En krystallmikrofon som var tenkt til samband og høyttaleranlegg. Når den blir presset, klemmer den lyden sammen på en måte munnspillere elsker. Kuleformen ligger perfekt i to hender.",
      bluesSignificance: "JT-30 og de andre kulemikrofonene ga oss lyden av forsterket munnspill. Hold den tett rundt et Marine Band, kjør den gjennom en gitarforsterker på bristepunktet, og der har du Chicago: vrengt, menneskelig og nær.",
      notes: { "Little Walter": "Først ute med den forsterkede lyden" },
    },
    "shure-green-bullet": {
      description: "Shure 520, «Green Bullet», var laget for folk som ropte opp meldinger. I stedet ble den bluesens andre store munnspillmikrofon. Grønn, solid og litt rundere i mellomtonen enn JT-30, og noen foretrekker den nettopp derfor.",
      bluesSignificance: "Sammen med JT-30 er Green Bullet selve munnspillmikrofonen i blues. Den er jevn, tåler juling, og blir med på turné år etter år.",
      notes: {},
    },
    "glass-slide": {
      name: "Flaskehals i glass",
      description: "Ofte var det bokstavelig talt halsen av en vinflaske eller medisinflaske. På lillefingeren eller ringfingeren glir den langs strengene og finner tonene mellom båndene. Det er den gråtende lyden Delta-bluesen ikke kan være foruten.",
      bluesSignificance: "Slide er grunnmuren i Delta-bluesen. Teknikken har trolig røtter i afrikanske instrumenter med én streng. De første brukte knivblad, bein eller flaskehalser, og glass er fortsatt det vanligste.",
      notes: { "Robert Johnson": "Mester i slide og grep på samme tid", "Son House": "Slide med hele kroppen og hele sjelen", "Elmore James": "«King of the Slide Guitar»", "Muddy Waters": "Slide på de tidlige akustiske opptakene" },
    },
  },
  sv: {
    "national-resonator": {
      description: "En National har metallkoner inne i kroppen som kastar ut ljudet, och klangen blir ljus, hård och metallisk. Tricone och enkelkon blev räddningen för bluesfolk som skulle höras på stökiga juke joints långt innan någon hade ström i väggen.",
      bluesSignificance: "Innan förstärkaren kom var det resonatorn som lät en ensam man fylla ett fullt rum. Stålljudet blev själva ljudet av Delta och country blues, och slidetekniken som växte fram på den lever i bluesen än i dag.",
      notes: { "Son House": "Spelade slide så det sved, på en National i stål", "Bukka White": "National Duolian och en högerhand som slog som en trumma", "Tampa Red": "”Gitarrtrollkarlen” med sin guldpläterade National", "Blind Boy Fuller": "Resonator på många av Piedmont-inspelningarna" },
    },
    "gibson-es-150": {
      description: "ES-150 var en av de första elgitarrerna som verkligen sålde. Den fick sitt smeknamn efter jazzgitarristen Charlie Christian, som gjorde den känd, och micken kallas fortfarande ”Charlie Christian-micken”. Tonen är varm och klar, och gitarren blev bron mellan det akustiska och det elektriska.",
      bluesSignificance: "Med ES-150 fick bluesen sladd. Den fylliga, mjuka tonen pekade fram mot det som skulle bli Chicagoljudet, och den visade att en elgitarr var ett riktigt instrument och inget påhitt.",
      notes: { "T-Bone Walker": "Pionjären på elektrisk bluesgitarr", "Eddie Durham": "Tidigt ute med ström i både blues och jazz", "Lonnie Johnson": "Virtuosen mitt emellan blues och jazz" },
    },
    "fender-telecaster": {
      description: "Telecastern, som först hette Broadcaster, var den första elgitarren med solid kropp som massproducerades. Två single coils, en påskruvad hals och klart. Tonen är ljus och skär genom allt, och den solida kroppen tjuter inte när du vrider upp.",
      bluesSignificance: "Den vassa tonen blev en del av Chicagobluesen. Telecastern tålde både volym och dist utan att börja tjuta, och det var precis vad som behövdes när den elektriska bluesen blev högre och tuffare på 1950- och 60-talet.",
      notes: { "Muddy Waters": "Hans röda Telecaster har blivit en ikon", "Albert Collins": "”The Master of the Telecaster”", "Jimmy Rogers": "Muddy Waters högra hand på gitarr" },
    },
    "fender-stratocaster": {
      description: "Stratocastern kom med tre mickar, en kropp som följer din egen och ett svaj som håller stämningen hyfsat. Den går från glasklar till sjungande och passar nästan vilken blues du än spelar. Omkopplaren, först med tre lägen och senare fem, gav klanger som ingen hade haft förut.",
      bluesSignificance: "Från 1960-talet blev Stratocastern bluesgitarren som många såg framför sig. Med bending och svajarm kunde den nästan prata, och den satte tonen för flera generationer som ville spela blues med rock i blodet.",
      notes: { "Buddy Guy": "Prickig Strat och noll respekt för hastighetsgränsen", "Otis Rush": "Vänsterhänt, med en ton som bränns", "Stevie Ray Vaughan": "”Number One” är en legend i sig själv", "Jimi Hendrix": "Känd för rock, men rötterna satt djupt i bluesen" },
    },
    "gibson-les-paul": {
      description: "Les Paul har solid kropp i mahogny och lock i lönn, och tonen är tjock och lång. 1957 kom de dubbla humbuckrarna, som tog bort brummet och gav ett fetare och varmare ljud än single coils.",
      bluesSignificance: "Den tjocka, långa tonen blev själva bluesrocken. Vrid upp förstärkaren, och Les Paulen svarar med en dist som är både rik och rå. Den blev valet för dem som ville ha bluesen tyngre.",
      notes: { "Freddie King": "Hans goldtop gav honom tonen", "B.B. King": "Hade en Les Paul Custom innan han gick över till ES-modellerna", "John Lee Hooker": "Senare i karriären", "Gary Moore": "Bluesrockens stora eldsjäl" },
    },
    "gibson-es-335": {
      description: "ES-335 var den första halvihåliga gitarren som blev en framgång. I mitten sitter ett solitt block, och på sidorna är den ihålig. Då får du sustain och lugn från en solid kropp och lite av luften från en ihålig.",
      bluesSignificance: "Det är den här familjen vi förknippar med B.B. King och ”Lucille”. Den varma, sjungande tonen passade som hand i handske för en ton i taget, och nästan alla bluesgitarrister efter honom har lärt sig av det.",
      notes: { "B.B. King": "”Lucille”, hans ES-335 och ES-355", "Eric Clapton": "Flitigt använd i Cream" },
    },
    "hohner-marine-band": {
      description: "Marine Band är bluesmunspelet framför alla andra. Kam av trä, tungor av mässing och en klang som blev själva måttstocken. Det finns i alla tolv tonarter och ger det råa, nära ljud vi kallar blues harp.",
      bluesSignificance: "Det var Marine Band som formade ljudet av bluesmunspel. Från ensamma melodier på landet till förstärkt munspel i Chicago har det här lilla instrumentet varit med om allt som är värt att höra.",
      notes: { "Little Walter": "Vände upp och ner på förstärkt munspel", "Sonny Boy Williamson I": "Mästaren från före kriget", "Sonny Boy Williamson II": "Rice Miller" },
    },
    "hohner-special-20": {
      description: "Special 20 fick kam av plast. Den är snällare mot läpparna, tål fukt och är skön att spela på i timmar. Hohnerklangen finns kvar.",
      bluesSignificance: "Med Special 20 blev det lättare att börja, utan att proffsen behövde ge upp något. Många av dagens munspelare väljer det för att det beter sig likadant i alla tonarter.",
      notes: { "Charlie Musselwhite": "Mästare på munspel sedan 1960-talet", "Kim Wilson": "Fabulous Thunderbirds", "Rod Piazza": "Munspel från västkusten" },
    },
    "fender-bassman": {
      description: "Den byggdes för bas, men gitarristerna ville ha den för sig själva. 1959 års modell i tweed, med fyra tior, ger en varm och naturlig dist som folk fortfarande jagar. Den blev också mallen för den första Marshallen.",
      bluesSignificance: "Bassman börjar morra innan den blir för stark, och det är guld i blues. Spela mjukt, och den är ren. Slå hårt, och den biter. Allt sitter i fingrarna.",
      notes: { "Buddy Guy": "Bassman i tweed bakom den rasande tonen", "Stevie Ray Vaughan": "En del av den legendariska riggen" },
    },
    "fender-super-reverb": {
      description: "Super Reverb har fyra tiotummare och Fenders eget reverb och vibrato. Den låter fullt och jämnt, är en fröjd att spela in, och fyller en klubb utan att blåsa ut folk ur den.",
      bluesSignificance: "Det här blev bluesens klubbförstärkare. Rikt reverb och krämig dist på scenvolym gjorde den till en vän för gitarrister som behövde en enda förstärkare till allt.",
      notes: { "Stevie Ray Vaughan": "Använde flera Super Reverb", "Anson Funderburgh": "En av stöttepelarna i Texasbluesen" },
    },
    "fender-deluxe-reverb": {
      description: "Lillebror till Super Reverb, med en tolvtummare och 22 watt. Den börjar sjunga på lägre volym, så den är perfekt i studion och på små ställen. Lätt att bära är den också, och därför står den överallt.",
      bluesSignificance: "Få förstärkare har varit med på fler bluesinspelningar. Den ger krämig dist utan att grannen ringer, och det är precis vad du vill ha i en studio eller en liten klubb.",
      notes: { "Larry Carlton": "Studiolegend", "Robben Ford": "Jazz och blues i samma hand", "Joe Bonamassa": "Bluesrock i vår tid" },
    },
    "astatic-jt30": {
      name: "Astatic JT-30-mikrofon",
      description: "En kristallmikrofon som var tänkt för kommunikationsradio och högtalaranläggningar. När den pressas klämmer den ihop ljudet på ett sätt som munspelare älskar. Kulformen ligger perfekt i två händer.",
      bluesSignificance: "JT-30 och de andra kulmickarna gav oss ljudet av förstärkt munspel. Håll den tätt runt ett Marine Band, kör den genom en gitarrförstärkare på bristningsgränsen, och där har du Chicago: skitigt, mänskligt och nära.",
      notes: { "Little Walter": "Först ute med det förstärkta ljudet" },
    },
    "shure-green-bullet": {
      description: "Shure 520, ”Green Bullet”, byggdes för folk som ropade ut meddelanden. I stället blev den bluesens andra stora munspelsmick. Grön, stadig och lite rundare i mellanregistret än JT-30, och en del föredrar den just därför.",
      bluesSignificance: "Tillsammans med JT-30 är Green Bullet själva munspelsmicken i blues. Den är jämn, tål stryk och hänger med på turné år efter år.",
      notes: {},
    },
    "glass-slide": {
      name: "Flaskhals i glas",
      description: "Ofta var det bokstavligen halsen på en vinflaska eller medicinflaska. På lillfingret eller ringfingret glider den längs strängarna och hittar tonerna mellan banden. Det är det gråtande ljudet som deltabluesen inte klarar sig utan.",
      bluesSignificance: "Slide är grunden i deltabluesen. Tekniken har troligen rötter i afrikanska instrument med en enda sträng. De första använde knivblad, ben eller flaskhalsar, och glas är fortfarande vanligast.",
      notes: { "Robert Johnson": "Mästare på slide och grepp på samma gång", "Son House": "Slide med hela kroppen och hela själen", "Elmore James": "”King of the Slide Guitar”", "Muddy Waters": "Slide på de tidiga akustiska inspelningarna" },
    },
  },
  de: {
    "national-resonator": {
      description: "In einer National stecken Metallkegel, die den Ton nach draußen werfen, hell, hart und metallisch. Tricone und Einzelkegel waren die Rettung für Bluesleute, die sich in lauten Juke Joints durchsetzen mussten, lange bevor dort jemand Strom hatte.",
      bluesSignificance: "Vor dem Verstärker konnte ein Mann allein nur mit einem Resonator einen vollen Raum füllen. Der Stahlklang wurde zum Klang von Delta und Country Blues, und die Slidetechnik, die darauf wuchs, lebt im Blues bis heute.",
      notes: { "Son House": "Slide, dass es brennt, auf einer National aus Stahl", "Bukka White": "National Duolian und eine rechte Hand wie eine Trommel", "Tampa Red": "Der „Guitar Wizard“ mit seiner vergoldeten National", "Blind Boy Fuller": "Resonator auf vielen Piedmont-Aufnahmen" },
    },
    "gibson-es-150": {
      description: "Die ES-150 war eine der ersten E-Gitarren, die sich wirklich verkauften. Ihren Beinamen hat sie vom Jazzgitarristen Charlie Christian, der sie bekannt machte, und ihr Tonabnehmer heißt bis heute „Charlie-Christian-Pickup“. Der Ton ist warm und klar, und so wurde sie zur Brücke zwischen akustisch und elektrisch.",
      bluesSignificance: "Mit der ES-150 bekam der Blues ein Kabel. Ihr voller, weicher Ton wies schon den Weg zum Chicago-Sound, und sie bewies, dass eine E-Gitarre ein ernstes Instrument ist und keine Spielerei.",
      notes: { "T-Bone Walker": "Der Pionier der elektrischen Bluesgitarre", "Eddie Durham": "Früh unter Strom, im Blues und im Jazz", "Lonnie Johnson": "Der Virtuose zwischen Blues und Jazz" },
    },
    "fender-telecaster": {
      description: "Die Telecaster, anfangs Broadcaster genannt, war die erste E-Gitarre mit massivem Korpus, die in Serie ging. Zwei Single Coils, ein angeschraubter Hals, fertig. Der Ton ist hell und schneidet durch alles, und der massive Korpus pfeift nicht, wenn du aufdrehst.",
      bluesSignificance: "Dieser scharfe Ton gehört zum Chicago Blues. Die Telecaster vertrug Lautstärke und Verzerrung, ohne zu pfeifen, und genau das war gefragt, als der elektrische Blues in den 1950ern und 60ern lauter und ruppiger wurde.",
      notes: { "Muddy Waters": "Seine rote Telecaster ist eine Ikone", "Albert Collins": "„The Master of the Telecaster“", "Jimmy Rogers": "Muddy Waters' rechte Hand an der Gitarre" },
    },
    "fender-stratocaster": {
      description: "Die Stratocaster brachte drei Tonabnehmer, einen Korpus, der sich an deinen schmiegt, und ein Vibrato, das die Stimmung ganz ordentlich hält. Sie reicht von glasklar bis singend und passt zu fast jedem Blues. Der Schalter, erst mit drei, später mit fünf Stellungen, gab Klänge her, die es vorher nicht gab.",
      bluesSignificance: "Ab den 1960ern wurde die Stratocaster für viele zur Bluesgitarre schlechthin. Mit Bending und Vibratohebel konnte sie beinahe sprechen, und sie prägte Generationen, die Blues mit Rock im Blut spielen wollten.",
      notes: { "Buddy Guy": "Gepunktete Strat und kein Respekt vor Tempolimits", "Otis Rush": "Linkshänder mit einem Ton, der brennt", "Stevie Ray Vaughan": "Seine „Number One“ ist eine Legende für sich", "Jimi Hendrix": "Bekannt für Rock, die Wurzeln tief im Blues" },
    },
    "gibson-les-paul": {
      description: "Die Les Paul hat einen massiven Korpus aus Mahagoni und eine Decke aus Ahorn, und ihr Ton ist dick und lang. 1957 kamen die beiden Humbucker dazu, die das Brummen wegnahmen und fetter und wärmer klangen als Single Coils.",
      bluesSignificance: "Dieser dicke, lange Ton ist der Bluesrock. Dreh den Verstärker auf, und die Les Paul antwortet mit einer Verzerrung, die reich ist und rau zugleich. Sie wurde die Wahl aller, die den Blues schwerer wollten.",
      notes: { "Freddie King": "Seine Goldtop machte den Ton", "B.B. King": "Spielte eine Les Paul Custom, bevor er zu den ES-Modellen wechselte", "John Lee Hooker": "In späteren Jahren", "Gary Moore": "Das große Feuer des Bluesrock" },
    },
    "gibson-es-335": {
      description: "Die ES-335 war die erste halbhohle Gitarre, die ein Erfolg wurde. In der Mitte sitzt ein massiver Block, an den Seiten ist sie hohl. So bekommst du das Sustain und die Ruhe eines massiven Korpus und dazu ein wenig Luft vom hohlen.",
      bluesSignificance: "Mit dieser Familie verbinden wir B.B. King und „Lucille“. Der warme, singende Ton passte wie angegossen zu seinem Spiel, ein Ton nach dem anderen, und fast alle Bluesgitarristen nach ihm haben daraus gelernt.",
      notes: { "B.B. King": "„Lucille“, seine ES-335 und ES-355", "Eric Clapton": "Viel gespielt bei Cream" },
    },
    "hohner-marine-band": {
      description: "Die Marine Band ist die Blues Harp schlechthin. Ein Kamm aus Holz, Stimmzungen aus Messing und ein Klang, der zum Maßstab wurde. Es gibt sie in allen zwölf Tonarten, und sie hat diesen rauen, nahen Ton, den wir Blues Harp nennen.",
      bluesSignificance: "Die Marine Band hat geformt, wie Bluesmundharmonika klingt. Von einsamen Melodien auf dem Land bis zur verstärkten Harp in Chicago war dieses kleine Instrument überall dabei, wo sich das Zuhören lohnt.",
      notes: { "Little Walter": "Stellte die verstärkte Harp auf den Kopf", "Sonny Boy Williamson I": "Der Meister aus der Zeit vor dem Krieg", "Sonny Boy Williamson II": "Rice Miller" },
    },
    "hohner-special-20": {
      description: "Die Special 20 bekam einen Kamm aus Kunststoff. Der ist freundlicher zu den Lippen, verträgt Feuchtigkeit und lässt sich stundenlang spielen. Der Hohner-Klang ist geblieben.",
      bluesSignificance: "Mit der Special 20 wurde der Einstieg leichter, ohne dass die Profis etwas aufgeben mussten. Viele nehmen sie heute, weil sie sich in jeder Tonart gleich spielt.",
      notes: { "Charlie Musselwhite": "Meister der Harp seit den 1960ern", "Kim Wilson": "Fabulous Thunderbirds", "Rod Piazza": "Harp von der Westküste" },
    },
    "fender-bassman": {
      description: "Gebaut wurde er für den Bass, aber die Gitarristen wollten ihn für sich. Das Tweed-Modell von 1959 mit vier Zehnzöllern verzerrt so warm und natürlich, dass die Leute ihm heute noch nachjagen. Er war auch die Vorlage für den ersten Marshall.",
      bluesSignificance: "Der Bassman fängt an zu knurren, bevor er zu laut wird, und das ist im Blues Gold wert. Spiel sanft, und er bleibt sauber. Schlag zu, und er beißt. Alles liegt in den Fingern.",
      notes: { "Buddy Guy": "Tweed-Bassman hinter dem wütenden Ton", "Stevie Ray Vaughan": "Teil seines legendären Setups" },
    },
    "fender-super-reverb": {
      description: "Der Super Reverb hat vier Zehnzöller und dazu Fenders eigenen Hall und das Vibrato. Er klingt voll und ausgewogen, nimmt sich herrlich auf und füllt einen Club, ohne die Leute hinauszublasen.",
      bluesSignificance: "Er wurde der Clubverstärker des Blues. Satter Hall und cremige Verzerrung bei Bühnenlautstärke machten ihn zum Freund aller Gitarristen, die einen einzigen Verstärker für alles brauchten.",
      notes: { "Stevie Ray Vaughan": "Spielte mehrere Super Reverbs", "Anson Funderburgh": "Eine feste Größe des Texas Blues" },
    },
    "fender-deluxe-reverb": {
      description: "Der kleine Bruder des Super Reverb, mit einem Zwölfzöller und 22 Watt. Er fängt schon leiser an zu singen und ist damit perfekt fürs Studio und für kleine Läden. Leicht zu tragen ist er auch, und darum steht er überall.",
      bluesSignificance: "Wenige Verstärker sind auf mehr Bluesaufnahmen zu hören. Er verzerrt cremig, ohne dass der Nachbar anruft, und genau das willst du im Studio und im kleinen Club.",
      notes: { "Larry Carlton": "Studiolegende", "Robben Ford": "Jazz und Blues in einer Hand", "Joe Bonamassa": "Bluesrock von heute" },
    },
    "astatic-jt30": {
      name: "Astatic JT-30 Mikrofon",
      description: "Ein Kristallmikrofon, gedacht für Funk und Lautsprecheranlagen. Treibt man es an die Grenze, drückt es den Klang auf eine Art zusammen, die Harpspieler lieben. Die Form einer Kugel liegt perfekt in zwei Händen.",
      bluesSignificance: "Das JT-30 und seine Verwandten gaben uns den Klang der verstärkten Harp. Halt es dicht um eine Marine Band, schick es durch einen Gitarrenverstärker am Limit, und da ist Chicago: dreckig, menschlich und nah.",
      notes: { "Little Walter": "Der Erste mit dem verstärkten Klang" },
    },
    "shure-green-bullet": {
      description: "Das Shure 520, „Green Bullet“, war für Durchsagen gebaut. Stattdessen wurde es das zweite große Harpmikrofon des Blues. Grün, robust und in den Mitten etwas runder als das JT-30, und manche mögen es genau deshalb lieber.",
      bluesSignificance: "Zusammen mit dem JT-30 ist das Green Bullet das Harpmikrofon des Blues. Es ist zuverlässig, steckt Prügel ein und fährt Jahr für Jahr mit auf Tour.",
      notes: {},
    },
    "glass-slide": {
      name: "Bottleneck aus Glas",
      description: "Oft war es wirklich der Hals einer Wein- oder Medizinflasche. Auf dem kleinen Finger oder dem Ringfinger gleitet er über die Saiten und findet die Töne zwischen den Bünden. Das ist das Weinen, ohne das der Delta Blues nicht auskommt.",
      bluesSignificance: "Slide ist das Fundament des Delta Blues. Die Technik hat ihre Wurzeln wohl in afrikanischen Instrumenten mit einer Saite. Die Ersten nahmen Messerklingen, Knochen oder Flaschenhälse, und Glas ist bis heute am häufigsten.",
      notes: { "Robert Johnson": "Meister von Slide und Griffen zugleich", "Son House": "Slide mit ganzem Körper und ganzer Seele", "Elmore James": "„King of the Slide Guitar“", "Muddy Waters": "Slide auf den frühen akustischen Aufnahmen" },
    },
  },
  pl: {
    "national-resonator": {
      name: "Gitara rezonatorowa National",
      description: "W Nationalu siedzą metalowe stożki, które wyrzucają dźwięk na zewnątrz, jasny, twardy i metaliczny. Tricone i pojedynczy stożek były ratunkiem dla bluesmanów, którzy musieli się przebić w hałaśliwych juke jointach, na długo zanim ktoś miał tam prąd.",
      bluesSignificance: "Zanim pojawił się wzmacniacz, tylko rezonator pozwalał jednemu człowiekowi wypełnić pełną salę. Dźwięk stali stał się dźwiękiem Delty i country bluesa, a technika slide, która na nim wyrosła, żyje w bluesie do dziś.",
      notes: { "Son House": "Slide, od którego piecze, na stalowym Nationalu", "Bukka White": "National Duolian i prawa ręka jak bęben", "Tampa Red": "„Guitar Wizard” ze swoim pozłacanym Nationalem", "Blind Boy Fuller": "Rezonator na wielu nagraniach z Piedmontu" },
    },
    "gibson-es-150": {
      description: "ES-150 była jedną z pierwszych gitar elektrycznych, które naprawdę się sprzedawały. Przydomek ma po jazzowym gitarzyście Charliem Christianie, który ją rozsławił, a jej przetwornik do dziś nazywa się „Charlie Christian”. Ton jest ciepły i czysty, dlatego stała się mostem między akustycznym a elektrycznym.",
      bluesSignificance: "Z ES-150 blues dostał kabel. Jej pełny, miękki ton wskazywał już drogę do brzmienia Chicago i dowiódł, że gitara elektryczna to poważny instrument, a nie zabawka.",
      notes: { "T-Bone Walker": "Pionier elektrycznej gitary bluesowej", "Eddie Durham": "Wcześnie pod prądem, w bluesie i w jazzie", "Lonnie Johnson": "Wirtuoz między bluesem a jazzem" },
    },
    "fender-telecaster": {
      description: "Telecaster, najpierw zwany Broadcasterem, był pierwszą gitarą elektryczną z litym korpusem produkowaną seryjnie. Dwa single, przykręcany gryf i gotowe. Ton jest jasny i przecina wszystko, a lity korpus nie piszczy, kiedy podkręcisz głośność.",
      bluesSignificance: "Ten ostry ton to kawałek Chicago bluesa. Telecaster znosił głośność i przester bez sprzężeń, a właśnie tego było trzeba, kiedy w latach 50. i 60. elektryczny blues robił się głośniejszy i bardziej szorstki.",
      notes: { "Muddy Waters": "Jego czerwony Telecaster to ikona", "Albert Collins": "„The Master of the Telecaster”", "Jimmy Rogers": "Prawa ręka Muddy'ego Watersa na gitarze" },
    },
    "fender-stratocaster": {
      description: "Stratocaster przyniósł trzy przetworniki, korpus, który dopasowuje się do twojego, i tremolo, które całkiem nieźle trzyma strój. Potrafi być szklany i potrafi śpiewać, pasuje prawie do każdego bluesa. Przełącznik, najpierw trzy-, potem pięciopozycyjny, dał brzmienia, jakich wcześniej nie było.",
      bluesSignificance: "Od lat 60. dla wielu to właśnie jest gitara bluesowa. Z bendingiem i ramieniem tremolo potrafiła niemal mówić i ukształtowała całe pokolenia, które chciały grać bluesa z rockiem we krwi.",
      notes: { "Buddy Guy": "Strat w grochy i zero szacunku dla ograniczeń prędkości", "Otis Rush": "Leworęczny, z tonem, który parzy", "Stevie Ray Vaughan": "Jego „Number One” to osobna legenda", "Jimi Hendrix": "Znany z rocka, z korzeniami głęboko w bluesie" },
    },
    "gibson-les-paul": {
      description: "Les Paul ma lity korpus z mahoniu i klonowy wierzch, a jego ton jest gruby i długi. W 1957 roku doszły dwa humbuckery, które usunęły brumienie i dały brzmienie tłustsze i cieplejsze niż single.",
      bluesSignificance: "Ten gruby, długi ton to blues rock w pigułce. Podkręć wzmacniacz, a Les Paul odpowie przesterem bogatym i surowym zarazem. Wybierali go ci, którzy chcieli bluesa cięższego.",
      notes: { "Freddie King": "To goldtop dał mu ton", "B.B. King": "Grał na Les Paulu Custom, zanim przeszedł na modele ES", "John Lee Hooker": "W późniejszych latach", "Gary Moore": "Wielki ogień blues rocka" },
    },
    "gibson-es-335": {
      description: "ES-335 była pierwszą gitarą semi-hollow, która odniosła sukces. W środku ma lity blok, a po bokach jest pusta. Dostajesz więc sustain i spokój litego korpusu, a do tego trochę powietrza z pustego.",
      bluesSignificance: "Z tą rodziną kojarzymy B.B. Kinga i „Lucille”. Ciepły, śpiewny ton pasował jak ulał do jego grania, dźwięk po dźwięku, a uczył się na tym prawie każdy bluesowy gitarzysta po nim.",
      notes: { "B.B. King": "„Lucille”, jego ES-335 i ES-355", "Eric Clapton": "Często w użyciu w Cream" },
    },
    "hohner-marine-band": {
      description: "Marine Band to harmonijka bluesowa nad harmonijkami. Drewniany grzebień, mosiężne stroiki i brzmienie, które stało się miarą dla innych. Jest we wszystkich dwunastu tonacjach i daje ten surowy, bliski dźwięk, który nazywamy blues harp.",
      bluesSignificance: "To Marine Band ukształtowała brzmienie bluesowej harmonijki. Od samotnych melodii na wsi po wzmocnioną harmonijkę w Chicago ten mały instrument był wszędzie tam, gdzie warto było słuchać.",
      notes: { "Little Walter": "Przewrócił do góry nogami granie przez wzmacniacz", "Sonny Boy Williamson I": "Mistrz sprzed wojny", "Sonny Boy Williamson II": "Rice Miller" },
    },
    "hohner-special-20": {
      description: "Special 20 dostała plastikowy grzebień. Jest łaskawszy dla ust, nie boi się wilgoci i można na nim grać godzinami. Brzmienie Hohnera zostało.",
      bluesSignificance: "Dzięki Special 20 łatwiej było zacząć, a zawodowcy niczego nie stracili. Wielu dzisiejszych harmonijkarzy wybiera ją dlatego, że w każdej tonacji zachowuje się tak samo.",
      notes: { "Charlie Musselwhite": "Mistrz harmonijki od lat 60.", "Kim Wilson": "Fabulous Thunderbirds", "Rod Piazza": "Harmonijka z Zachodniego Wybrzeża" },
    },
    "fender-bassman": {
      description: "Zbudowano go dla basu, ale gitarzyści chcieli go dla siebie. Tweedowy model z 1959 roku z czterema dziesięciocalowymi głośnikami daje przester tak ciepły i naturalny, że ludzie do dziś za nim gonią. Był też wzorem dla pierwszego Marshalla.",
      bluesSignificance: "Bassman zaczyna warczeć, zanim zrobi się za głośny, a w bluesie to złoto. Zagraj lekko, a jest czysty. Uderz mocno, a ugryzie. Wszystko siedzi w palcach.",
      notes: { "Buddy Guy": "Tweedowy Bassman za tym wściekłym tonem", "Stevie Ray Vaughan": "Część jego legendarnego zestawu" },
    },
    "fender-super-reverb": {
      description: "Super Reverb ma cztery dziesięciocalowe głośniki oraz pogłos i vibrato Fendera. Brzmi pełno i równo, cudownie się nagrywa i wypełnia klub, nie wydmuchując z niego ludzi.",
      bluesSignificance: "Został klubowym wzmacniaczem bluesa. Bogaty pogłos i kremowy przester przy scenicznej głośności sprawiły, że pokochali go gitarzyści, którym potrzebny był jeden wzmacniacz do wszystkiego.",
      notes: { "Stevie Ray Vaughan": "Używał kilku Super Reverbów", "Anson Funderburgh": "Filar teksańskiego bluesa" },
    },
    "fender-deluxe-reverb": {
      description: "Młodszy brat Super Reverba, z jednym dwunastocalowym głośnikiem i 22 watami. Zaczyna śpiewać przy mniejszej głośności, więc jest idealny do studia i małych miejsc. Łatwo go też nosić, dlatego stoi wszędzie.",
      bluesSignificance: "Niewiele wzmacniaczy słychać na większej liczbie bluesowych nagrań. Daje kremowy przester, zanim sąsiad sięgnie po telefon, a w studiu i małym klubie właśnie o to chodzi.",
      notes: { "Larry Carlton": "Legenda studia", "Robben Ford": "Jazz i blues w jednej ręce", "Joe Bonamassa": "Blues rock naszych czasów" },
    },
    "astatic-jt30": {
      name: "Mikrofon Astatic JT-30",
      description: "Mikrofon krystaliczny pomyślany do radiotelefonów i nagłośnienia. Kiedy się go dociśnie, ściska dźwięk w sposób, który harmonijkarze uwielbiają. Kształt pocisku leży idealnie w dwóch dłoniach.",
      bluesSignificance: "JT-30 i jego krewni dali nam brzmienie wzmocnionej harmonijki. Obejmij go ciasno razem z Marine Band, puść przez gitarowy wzmacniacz na granicy wytrzymałości i masz Chicago: brudne, ludzkie i bliskie.",
      notes: { "Little Walter": "Pierwszy z tym wzmocnionym brzmieniem" },
    },
    "shure-green-bullet": {
      description: "Shure 520, „Green Bullet”, powstał do nadawania komunikatów. Zamiast tego został drugim wielkim mikrofonem bluesowej harmonijki. Zielony, solidny i trochę okrąglejszy w środku pasma niż JT-30, i niektórzy właśnie dlatego wolą jego.",
      bluesSignificance: "Razem z JT-30 to po prostu mikrofon do bluesowej harmonijki. Jest równy, znosi lanie i rok po roku jeździ w trasy.",
      notes: {},
    },
    "glass-slide": {
      name: "Szklany bottleneck",
      description: "Często była to dosłownie szyjka butelki po winie albo lekarstwie. Na małym albo serdecznym palcu sunie po strunach i znajduje dźwięki między progami. To ten płacz, bez którego blues z Delty nie istnieje.",
      bluesSignificance: "Slide to fundament bluesa z Delty. Technika wywodzi się zapewne z afrykańskich instrumentów o jednej strunie. Pierwsi używali ostrzy noży, kości albo szyjek butelek, a szkło do dziś jest najczęstsze.",
      notes: { "Robert Johnson": "Mistrz slide'a i chwytów jednocześnie", "Son House": "Slide całym ciałem i całą duszą", "Elmore James": "„King of the Slide Guitar”", "Muddy Waters": "Slide na wczesnych akustycznych nagraniach" },
    },
  },
};
