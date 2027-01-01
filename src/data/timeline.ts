// Blues History Timeline
// Sources: Library of Congress, Smithsonian, Blues Foundation

export interface TimelineEvent {
  year: number;
  title: string;
  titleNo: string;
  titleSv: string;
  titleDe: string;
  titlePl: string;
  description: string;
  descriptionNo: string;
  descriptionSv: string;
  descriptionDe: string;
  descriptionPl: string;
  category: "origin" | "recording" | "migration" | "artist" | "milestone";
  searchTerms: string[];
  /** The album the event is about, for the shop link. */
  album?: { artist: string; title: string };
}

export const timelineEvents: TimelineEvent[] = [
  {
    year: 1865,
    title: "End of Slavery",
    titleNo: "Slaveriets slutt",
    titleSv: "Slaveriets slut",
    titleDe: "Das Ende der Sklaverei",
    titlePl: "Koniec niewolnictwa",
    description: "The 13th Amendment abolishes slavery in the United States. Former slaves in the Deep South begin developing new musical forms combining African traditions with American influences.",
    descriptionNo: "Det 13. grunnlovstillegget avskaffet slaveriet i USA. Tidligere slaver i Dypet av Sørstatene begynte å utvikle nye musikkformer som kombinerte afrikanske tradisjoner med amerikanske innflytelser.",
    descriptionSv: "Det trettonde tillägget avskaffar slaveriet i USA. Tidigare slavar i djupa Söder börjar utveckla nya musikformer som förenar afrikanska traditioner med amerikanska influenser.",
    descriptionDe: "Der 13. Verfassungszusatz schafft die Sklaverei in den USA ab. Ehemalige Sklaven im tiefen Süden beginnen, neue Musikformen zu entwickeln, die afrikanische Traditionen mit amerikanischen Einflüssen verbinden.",
    descriptionPl: "13. poprawka znosi niewolnictwo w Stanach Zjednoczonych. Byli niewolnicy na głębokim Południu zaczynają tworzyć nowe formy muzyczne, łącząc afrykańskie tradycje z amerykańskimi wpływami.",
    category: "origin",
    searchTerms: ["slavery", "emancipation", "civil war", "freedom", "slaveri"]
  },
  {
    year: 1877,
    title: "End of Reconstruction",
    titleNo: "Slutten på gjenoppbyggingen",
    titleSv: "Slutet på återuppbyggnaden",
    titleDe: "Das Ende der Reconstruction-Ära",
    titlePl: "Koniec ery Rekonstrukcji",
    description: "Federal troops withdraw from the South, beginning the era of Jim Crow laws. The harsh conditions of sharecropping and segregation would fuel blues expression for decades.",
    descriptionNo: "Føderale tropper trekker seg ut av Sørstatene, og Jim Crow-lovenes æra begynner. De harde vilkårene under leilendingssystemet og segregeringen skulle gi næring til bluesuttrykket i flere tiår.",
    descriptionSv: "Federala trupper drar sig tillbaka från Söder, och Jim Crow-lagarnas era inleds. De hårda villkoren under andelsbrukssystemet och segregationen skulle ge näring åt bluesuttrycket i flera decennier.",
    descriptionDe: "Bundestruppen ziehen sich aus dem Süden zurück, und die Ära der Jim-Crow-Gesetze beginnt. Die harten Bedingungen der Pachtwirtschaft und Segregation sollten den Blues-Ausdruck jahrzehntelang nähren.",
    descriptionPl: "Wojska federalne wycofują się z Południa, rozpoczynając erę praw Jima Crowa. Surowe warunki dzierżawy ziemi i segregacji miały napędzać bluesową ekspresję przez dziesięciolecia.",
    category: "origin",
    searchTerms: ["reconstruction", "jim crow", "segregation", "sharecropping"]
  },
  {
    year: 1890,
    title: "Blues Takes Shape",
    titleNo: "Bluesen tar form",
    titleSv: "Bluesen tar form",
    titleDe: "Der Blues nimmt Gestalt an",
    titlePl: "Blues nabiera kształtu",
    description: "The blues form begins crystallizing in the Mississippi Delta region. Work songs, field hollers, spirituals, and African musical traditions merge into a distinctive style.",
    descriptionNo: "Bluesformen begynner å krystallisere seg i Mississippi Delta-regionen. Arbeidssanger, rop fra åkrene, spirituals og afrikanske musikktradisjoner smelter sammen til en særegen stil.",
    descriptionSv: "Bluesformen börjar kristalliseras i Mississippideltat. Arbetssånger, fältrop, spirituals och afrikanska musiktraditioner smälter samman till en särpräglad stil.",
    descriptionDe: "Die Bluesform beginnt sich in der Mississippi-Delta-Region herauszubilden. Arbeitslieder, Feldrufe, Spirituals und afrikanische Musiktraditionen verschmelzen zu einem eigenständigen Stil.",
    descriptionPl: "Forma bluesa zaczyna się krystalizować w regionie Delty Missisipi. Pieśni robocze, okrzyki polowe, spirituals i afrykańskie tradycje muzyczne łączą się w charakterystyczny styl.",
    category: "origin",
    searchTerms: ["delta", "work songs", "field hollers", "spirituals"]
  },
  {
    year: 1903,
    title: "W.C. Handy's Encounter",
    titleNo: "W.C. Handys møte",
    titleSv: "W.C. Handys möte",
    titleDe: "W.C. Handys Begegnung",
    titlePl: "Spotkanie W.C. Handy'ego",
    description: "W.C. Handy hears a slide guitar player at a Tutwiler, Mississippi train station—one of the earliest written accounts of what Delta blues actually sounded like.",
    descriptionNo: "W.C. Handy hører en slidegitarist på en togstasjon i Tutwiler, Mississippi – en av de tidligste skriftlige beskrivelsene av hvordan Delta-bluesen faktisk hørtes ut.",
    descriptionSv: "W.C. Handy hör en slidegitarrist vid en tågstation i Tutwiler, Mississippi — en av de tidigaste skriftliga beskrivningarna av hur Delta-bluesen faktiskt lät.",
    descriptionDe: "W.C. Handy hört einen Slide-Gitarristen an einem Bahnhof in Tutwiler, Mississippi — eine der frühesten schriftlichen Schilderungen davon, wie der Delta-Blues wirklich klang.",
    descriptionPl: "W.C. Handy słyszy gitarzystę grającego na slide na stacji kolejowej w Tutwiler w stanie Missisipi — jeden z najwcześniejszych pisemnych opisów tego, jak naprawdę brzmiał Delta blues.",
    category: "milestone",
    searchTerms: ["wc handy", "tutwiler", "slide guitar", "delta blues"]
  },
  {
    year: 1910,
    title: "Great Migration Begins",
    titleNo: "Den store migrasjonen begynner",
    titleSv: "Den stora migrationen inleds",
    titleDe: "Die Große Migration beginnt",
    titlePl: "Początek Wielkiej Migracji",
    description: "African Americans begin migrating from the rural South to Northern cities seeking better opportunities. This movement would eventually bring Delta blues to Chicago, Detroit, and beyond.",
    descriptionNo: "Afroamerikanere begynner å migrere fra det landlige Sørstatene til byer i nord på jakt etter bedre muligheter. Denne bevegelsen skulle til slutt bringe Delta-bluesen til Chicago, Detroit og videre.",
    descriptionSv: "Afroamerikaner börjar migrera från den lantliga Söder till städer i norr i jakt på bättre möjligheter. Denna rörelse skulle så småningom föra Delta-bluesen till Chicago, Detroit och vidare.",
    descriptionDe: "Afroamerikaner beginnen, vom ländlichen Süden in die Städte des Nordens auf der Suche nach besseren Chancen abzuwandern. Diese Bewegung sollte den Delta-Blues schließlich nach Chicago, Detroit und darüber hinaus bringen.",
    descriptionPl: "Afroamerykanie zaczynają migrować z wiejskiego Południa do miast Północy w poszukiwaniu lepszych możliwości. Ten ruch miał ostatecznie przynieść Delta blues do Chicago, Detroit i dalej.",
    category: "migration",
    searchTerms: ["great migration", "chicago", "north", "cities"]
  },
  {
    year: 1920,
    title: "First Blues Recording",
    titleNo: "Første bluesinnspilling",
    titleSv: "Första bluesinspelningen",
    titleDe: "Die erste Blues-Aufnahme",
    titlePl: "Pierwsze nagranie bluesowe",
    description: "Mamie Smith records 'Crazy Blues' for Okeh Records—the first blues recording by an African American artist. It reportedly sells around 75,000 copies in its first month, proving blues has commercial potential.",
    descriptionNo: "Mamie Smith spiller inn 'Crazy Blues' for Okeh Records – den første bluesinnspillingen av en afroamerikansk artist. Den skal visstnok ha solgt rundt 75 000 eksemplarer den første måneden, og beviser at blues har kommersielt potensial.",
    descriptionSv: "Mamie Smith spelar in 'Crazy Blues' för Okeh Records — den första bluesinspelningen av en afroamerikansk artist. Den ska ha sålt runt 75 000 exemplar under den första månaden och bevisar att blues har kommersiell potential.",
    descriptionDe: "Mamie Smith nimmt 'Crazy Blues' für Okeh Records auf — die erste Blues-Aufnahme eines afroamerikanischen Künstlers. Berichten zufolge verkauft sie sich im ersten Monat rund 75.000 Mal und beweist, dass Blues kommerzielles Potenzial hat.",
    descriptionPl: "Mamie Smith nagrywa 'Crazy Blues' dla Okeh Records — pierwsze nagranie bluesowe afroamerykańskiej artystki. W pierwszym miesiącu sprzedaje się podobno w około 75 000 egzemplarzy, dowodząc, że blues ma potencjał komercyjny.",
    category: "recording",
    searchTerms: ["mamie smith", "crazy blues", "okeh", "first recording"]
  },
  {
    year: 1926,
    title: "Blind Lemon Jefferson Records",
    titleNo: "Blind Lemon Jefferson spiller inn",
    titleSv: "Blind Lemon Jefferson spelar in",
    titleDe: "Blind Lemon Jefferson nimmt auf",
    titlePl: "Nagrania Blind Lemon Jeffersona",
    description: "Blind Lemon Jefferson begins recording for Paramount Records, becoming the first major male blues star. His Texas blues style influences generations of guitarists.",
    descriptionNo: "Blind Lemon Jefferson begynner å spille inn for Paramount Records og blir den første store mannlige bluesstjernen. Hans Texas blues-stil påvirker generasjoner av gitarister.",
    descriptionSv: "Blind Lemon Jefferson börjar spela in för Paramount Records och blir den första stora manliga bluesstjärnan. Hans Texas blues-stil påverkar generationer av gitarrister.",
    descriptionDe: "Blind Lemon Jefferson beginnt für Paramount Records aufzunehmen und wird zum ersten großen männlichen Bluesstar. Sein Texas-Blues-Stil beeinflusst Generationen von Gitarristen.",
    descriptionPl: "Blind Lemon Jefferson zaczyna nagrywać dla Paramount Records, stając się pierwszą wielką męską gwiazdą bluesa. Jego teksański styl bluesowy wpływa na pokolenia gitarzystów.",
    category: "artist",
    searchTerms: ["blind lemon jefferson", "paramount", "texas blues"]
  },
  {
    year: 1929,
    title: "Charley Patton Records",
    titleNo: "Charley Patton spiller inn",
    titleSv: "Charley Patton spelar in",
    titleDe: "Charley Patton nimmt auf",
    titlePl: "Nagrania Charleya Pattona",
    description: "The 'Father of Delta Blues' Charley Patton makes his first recordings for Paramount Records, including 'Pony Blues.' He would influence every Delta bluesman who followed.",
    descriptionNo: "«Delta-bluesens far» Charley Patton gjør sine første innspillinger for Paramount Records, inkludert 'Pony Blues.' Han skulle påvirke enhver Delta-bluesmann som kom etter.",
    descriptionSv: "»Delta-bluesens far« Charley Patton gör sina första inspelningar för Paramount Records, däribland 'Pony Blues.' Han skulle påverka varenda Delta-bluesman som kom efter.",
    descriptionDe: "Der „Vater des Delta-Blues\" Charley Patton macht seine ersten Aufnahmen für Paramount Records, darunter 'Pony Blues.' Er sollte jeden Delta-Bluesmann beeinflussen, der nach ihm kam.",
    descriptionPl: "„Ojciec Delta Blues” Charley Patton dokonuje swoich pierwszych nagrań dla Paramount Records, w tym „Pony Blues”. Wpłynął na każdego bluesmana z Delty, który przyszedł po nim.",
    category: "artist",
    searchTerms: ["charley patton", "pony blues", "paramount", "delta blues"]
  },
  {
    year: 1933,
    title: "John Lomax Discovers Lead Belly",
    titleNo: "John Lomax oppdager Lead Belly",
    titleSv: "John Lomax upptäcker Lead Belly",
    titleDe: "John Lomax entdeckt Lead Belly",
    titlePl: "John Lomax odkrywa Lead Belly'ego",
    description: "Folklorist John Lomax records Lead Belly at Angola Prison in Louisiana for the Library of Congress, beginning decades of field recordings that would preserve blues history.",
    descriptionNo: "Folkloristen John Lomax spiller inn Lead Belly ved Angola-fengselet i Louisiana for Library of Congress, og innleder flere tiår med feltopptak som skulle bevare blueshistorien.",
    descriptionSv: "Folkloristen John Lomax spelar in Lead Belly vid Angola-fängelset i Louisiana åt Library of Congress, och inleder decennier av fältinspelningar som skulle bevara blueshistorien.",
    descriptionDe: "Der Folklorist John Lomax nimmt Lead Belly im Angola-Gefängnis in Louisiana für die Library of Congress auf und leitet damit Jahrzehnte von Feldaufnahmen ein, die die Geschichte des Blues bewahren sollten.",
    descriptionPl: "Folklorysta John Lomax nagrywa Lead Belly'ego w więzieniu Angola w Luizjanie dla Biblioteki Kongresu, rozpoczynając dziesięciolecia nagrań terenowych, które miały zachować historię bluesa.",
    category: "recording",
    searchTerms: ["lead belly", "john lomax", "angola prison", "library of congress"]
  },
  {
    year: 1936,
    title: "Robert Johnson Sessions",
    titleNo: "Robert Johnsons innspillinger",
    titleSv: "Robert Johnsons inspelningar",
    titleDe: "Robert Johnsons Aufnahmesessions",
    titlePl: "Sesje nagraniowe Roberta Johnsona",
    description: "Robert Johnson records his legendary sessions in San Antonio, Texas at the Gunter Hotel. These 29 songs would become the most influential blues recordings ever made.",
    descriptionNo: "Robert Johnson spiller inn sine legendariske sesjoner i San Antonio, Texas på Gunter Hotel. Disse 29 sangene skulle bli de mest innflytelsesrike bluesinnspillingene noensinne.",
    descriptionSv: "Robert Johnson spelar in sina legendariska sessioner i San Antonio, Texas, på Gunter Hotel. Dessa 29 sånger skulle bli de mest inflytelserika bluesinspelningarna någonsin.",
    descriptionDe: "Robert Johnson nimmt seine legendären Sessions in San Antonio, Texas, im Gunter Hotel auf. Diese 29 Songs sollten zu den einflussreichsten Blues-Aufnahmen aller Zeiten werden.",
    descriptionPl: "Robert Johnson nagrywa swoje legendarne sesje w San Antonio w Teksasie, w hotelu Gunter. Te 29 utworów miało stać się najbardziej wpływowymi nagraniami bluesowymi w historii.",
    category: "recording",
    searchTerms: ["robert johnson", "san antonio", "gunter hotel", "crossroads"]
  },
  {
    year: 1941,
    title: "Muddy Waters Field Recording",
    titleNo: "Muddy Waters' feltopptak",
    titleSv: "Muddy Waters fältinspelning",
    titleDe: "Muddy Waters' Feldaufnahme",
    titlePl: "Nagranie terenowe Muddy'ego Watersa",
    description: "Alan Lomax records McKinley Morganfield (Muddy Waters) on Stovall Plantation for the Library of Congress. Hearing the playback inspires Waters to pursue music professionally.",
    descriptionNo: "Alan Lomax spiller inn McKinley Morganfield (Muddy Waters) på Stovall-plantasjen for Library of Congress. Å høre opptaket inspirerer Waters til å satse på musikken profesjonelt.",
    descriptionSv: "Alan Lomax spelar in McKinley Morganfield (Muddy Waters) på Stovall-plantagen åt Library of Congress. Att höra uppspelningen inspirerar Waters att satsa på musiken professionellt.",
    descriptionDe: "Alan Lomax nimmt McKinley Morganfield (Muddy Waters) auf der Stovall Plantation für die Library of Congress auf. Das Anhören der Aufnahme inspiriert Waters dazu, die Musik professionell zu verfolgen.",
    descriptionPl: "Alan Lomax nagrywa McKinleya Morganfielda (Muddy'ego Watersa) na plantacji Stovall dla Biblioteki Kongresu. Odsłuchanie nagrania inspiruje Watersa do zawodowego zajęcia się muzyką.",
    category: "recording",
    searchTerms: ["muddy waters", "alan lomax", "stovall plantation", "library of congress"]
  },
  {
    year: 1943,
    title: "Muddy Waters Moves to Chicago",
    titleNo: "Muddy Waters flytter til Chicago",
    titleSv: "Muddy Waters flyttar till Chicago",
    titleDe: "Muddy Waters zieht nach Chicago",
    titlePl: "Muddy Waters przenosi się do Chicago",
    description: "Muddy Waters leaves Mississippi for Chicago, eventually bringing the Delta blues sound to urban audiences and electrifying the genre.",
    descriptionNo: "Muddy Waters forlater Mississippi for Chicago, og bringer til slutt Delta blues-lyden til urbane publikum og elektrifiserer sjangeren.",
    descriptionSv: "Muddy Waters lämnar Mississippi för Chicago, och för så småningom Delta blues-ljudet till en urban publik och elektrifierar genren.",
    descriptionDe: "Muddy Waters verlässt Mississippi in Richtung Chicago und bringt den Delta-Blues-Sound schließlich einem städtischen Publikum nahe — und elektrifiziert dabei das Genre.",
    descriptionPl: "Muddy Waters opuszcza Missisipi i przenosi się do Chicago, ostatecznie przynosząc brzmienie Delta blues miejskiej publiczności i elektryfikując gatunek.",
    category: "migration",
    searchTerms: ["muddy waters", "chicago", "electric blues", "migration"]
  },
  {
    year: 1947,
    title: "Aristocrat Becomes Chess Records",
    titleNo: "Aristocrat blir Chess Records",
    titleSv: "Aristocrat blir Chess Records",
    titleDe: "Aristocrat wird zu Chess Records",
    titlePl: "Aristocrat staje się Chess Records",
    description: "Leonard and Phil Chess start a small Chicago label called Aristocrat. A few years later they rename it Chess — it goes on to become the most important blues label in history.",
    descriptionNo: "Leonard og Phil Chess starter et lite plateselskap i Chicago — Aristocrat. Noen år senere døper de det om til Chess, og det skulle bli det viktigste bluesplateselskapet i historien.",
    descriptionSv: "Leonard och Phil Chess startar ett litet skivbolag i Chicago — Aristocrat. Några år senare döper de om det till Chess, och det blir det viktigaste bluesbolaget i historien.",
    descriptionDe: "Leonard und Phil Chess gründen ein kleines Label in Chicago — Aristocrat. Ein paar Jahre später nennen sie es Chess, und es wird zum wichtigsten Blues-Label der Geschichte.",
    descriptionPl: "Leonard i Phil Chess zakładają w Chicago małą wytwórnię Aristocrat. Kilka lat później zmieniają jej nazwę na Chess — i staje się ona najważniejszą wytwórnią bluesową w historii.",
    category: "milestone",
    searchTerms: ["chess records", "leonard chess", "chicago blues", "aristocrat"]
  },
  {
    year: 1950,
    title: "'Rollin' Stone' Released",
    titleNo: "'Rollin' Stone' utgis",
    titleSv: "'Rollin' Stone' släpps",
    titleDe: "'Rollin' Stone' erscheint",
    titlePl: "Wydanie 'Rollin' Stone'",
    description: "Muddy Waters releases 'Rollin' Stone' on Chess Records—a song that would inspire both The Rolling Stones' name and Bob Dylan's 'Like a Rolling Stone.'",
    descriptionNo: "Muddy Waters gir ut 'Rollin' Stone' på Chess Records – en sang som skulle inspirere både navnet The Rolling Stones og Bob Dylans 'Like a Rolling Stone.'",
    descriptionSv: "Muddy Waters ger ut 'Rollin' Stone' på Chess Records — en sång som skulle inspirera både namnet The Rolling Stones och Bob Dylans 'Like a Rolling Stone.'",
    descriptionDe: "Muddy Waters veröffentlicht 'Rollin' Stone' bei Chess Records — ein Song, der sowohl den Namen The Rolling Stones als auch Bob Dylans 'Like a Rolling Stone' inspirieren sollte.",
    descriptionPl: "Muddy Waters wydaje 'Rollin' Stone' w Chess Records — utwór, który zainspirował zarówno nazwę The Rolling Stones, jak i utwór Boba Dylana 'Like a Rolling Stone.'",
    category: "recording",
    searchTerms: ["muddy waters", "rolling stone", "chess records"]
  },
  {
    year: 1952,
    title: "Little Walter's 'Juke'",
    titleNo: "Little Walters 'Juke'",
    titleSv: "Little Walters 'Juke'",
    titleDe: "Little Walters 'Juke'",
    titlePl: "'Juke' Little Waltera",
    description: "Little Walter's instrumental 'Juke' becomes #1 on the R&B charts, revolutionizing blues harmonica with its amplified, distorted sound.",
    descriptionNo: "Little Walters instrumentale 'Juke' blir nr. 1 på R&B-listene og revolusjonerer blues-munnspillet med sin forsterkede, forvrengte lyd.",
    descriptionSv: "Little Walters instrumentala 'Juke' blir etta på R&B-listorna och revolutionerar bluesmunspelet med sitt förstärkta, förvrängda ljud.",
    descriptionDe: "Little Walters Instrumentalstück 'Juke' wird Nummer eins der R&B-Charts und revolutioniert die Blues-Mundharmonika mit ihrem verstärkten, verzerrten Klang.",
    descriptionPl: "Instrumentalny utwór Little Waltera 'Juke' zostaje numerem 1 na listach R&B, rewolucjonizując bluesową harmonijkę ustną swoim wzmocnionym, przesterowanym brzmieniem.",
    category: "recording",
    searchTerms: ["little walter", "juke", "harmonica", "amplified"]
  },
  {
    year: 1954,
    title: "'Hoochie Coochie Man'",
    titleNo: "'Hoochie Coochie Man'",
    titleSv: "'Hoochie Coochie Man'",
    titleDe: "'Hoochie Coochie Man'",
    titlePl: "'Hoochie Coochie Man'",
    description: "Muddy Waters records Willie Dixon's 'Hoochie Coochie Man,' creating the template for blues-rock that would dominate the next two decades.",
    descriptionNo: "Muddy Waters spiller inn Willie Dixons 'Hoochie Coochie Man,' og skaper malen for blues-rock som skulle dominere de neste to tiårene.",
    descriptionSv: "Muddy Waters spelar in Willie Dixons 'Hoochie Coochie Man,' och skapar mallen för den blues-rock som skulle dominera de kommande två decennierna.",
    descriptionDe: "Muddy Waters nimmt Willie Dixons 'Hoochie Coochie Man' auf und schafft damit die Vorlage für den Blues-Rock, der die nächsten zwei Jahrzehnte dominieren sollte.",
    descriptionPl: "Muddy Waters nagrywa 'Hoochie Coochie Man' Williego Dixona, tworząc wzorzec dla blues-rocka, który miał zdominować kolejne dwie dekady.",
    category: "recording",
    searchTerms: ["muddy waters", "hoochie coochie man", "willie dixon"]
  },
  {
    year: 1958,
    title: "Muddy Waters Tours Britain",
    titleNo: "Muddy Waters turnerer Storbritannia",
    titleSv: "Muddy Waters turnerar Storbritannien",
    titleDe: "Muddy Waters tourt durch Großbritannien",
    titlePl: "Muddy Waters w trasie po Wielkiej Brytanii",
    description: "Muddy Waters' electric performance shocks British audiences expecting acoustic folk-blues. This tour sparks the British blues boom and inspires future rock stars.",
    descriptionNo: "Muddy Waters' elektriske opptreden sjokkerer britiske publikummere som forventet akustisk folk-blues. Denne turneen utløser den britiske blues-boomen og inspirerer fremtidige rockestjerner.",
    descriptionSv: "Muddy Waters elektriska framträdande chockar den brittiska publiken som förväntade sig akustisk folk-blues. Turnén tänder den brittiska bluesboomen och inspirerar framtida rockstjärnor.",
    descriptionDe: "Muddy Waters' elektrischer Auftritt schockiert das britische Publikum, das akustischen Folk-Blues erwartet hatte. Diese Tour entfacht den britischen Blues-Boom und inspiriert zukünftige Rockstars.",
    descriptionPl: "Elektryczny występ Muddy'ego Watersa szokuje brytyjską publiczność, która spodziewała się akustycznego folk-bluesa. Ta trasa rozpala brytyjski boom bluesowy i inspiruje przyszłe gwiazdy rocka.",
    category: "milestone",
    searchTerms: ["muddy waters", "britain", "british blues", "electric blues"]
  },
  {
    year: 1961,
    title: "Son House Rediscovered",
    titleNo: "Son House gjenoppdaget",
    titleSv: "Son House återupptäcks",
    titleDe: "Son House wird wiederentdeckt",
    titlePl: "Ponowne odkrycie Son House'a",
    description: "Blues researchers locate Son House in Rochester, NY. His rediscovery leads to new recordings and performances that introduce Delta blues to folk revival audiences.",
    descriptionNo: "Bluesforskere finner Son House i Rochester, NY. Gjenoppdagelsen hans fører til nye innspillinger og opptredener som introduserer Delta-blues for folk revival-publikum.",
    descriptionSv: "Bluesforskare hittar Son House i Rochester, NY. Återupptäckten leder till nya inspelningar och framträdanden som introducerar Delta-bluesen för folk revival-publiken.",
    descriptionDe: "Blues-Forscher finden Son House in Rochester, NY. Seine Wiederentdeckung führt zu neuen Aufnahmen und Auftritten, die den Delta-Blues einem Folk-Revival-Publikum nahebringen.",
    descriptionPl: "Badacze bluesa odnajdują Son House'a w Rochester w stanie Nowy Jork. Jego ponowne odkrycie prowadzi do nowych nagrań i występów, które przybliżają Delta blues publiczności odrodzenia folku.",
    category: "artist",
    searchTerms: ["son house", "rediscovered", "folk revival", "rochester"]
  },
  {
    year: 1962,
    title: "Rolling Stones Form",
    titleNo: "Rolling Stones dannes",
    titleSv: "Rolling Stones bildas",
    titleDe: "The Rolling Stones werden gegründet",
    titlePl: "Powstają Rolling Stonesi",
    description: "The Rolling Stones form in London, named after Muddy Waters' song. They and other British bands would soon bring blues to worldwide rock audiences.",
    descriptionNo: "The Rolling Stones dannes i London, oppkalt etter Muddy Waters' sang. De og andre britiske band skulle snart bringe bluesen til verdensomspennende rockepublikum.",
    descriptionSv: "The Rolling Stones bildas i London, uppkallade efter Muddy Waters låt. De och andra brittiska band skulle snart föra bluesen till en världsomspännande rockpublik.",
    descriptionDe: "The Rolling Stones werden in London gegründet, benannt nach Muddy Waters' Song. Sie und andere britische Bands sollten den Blues bald einem weltweiten Rock-Publikum näherbringen.",
    descriptionPl: "The Rolling Stones powstają w Londynie, nazwani na cześć piosenki Muddy'ego Watersa. Oni i inne brytyjskie zespoły miały wkrótce przynieść bluesa rockowej publiczności na całym świecie.",
    category: "milestone",
    searchTerms: ["rolling stones", "british invasion", "muddy waters", "london"]
  },
  {
    year: 1966,
    title: "Cream Covers Blues",
    titleNo: "Cream covrer blues",
    titleSv: "Cream covrar blues",
    titleDe: "Cream covert Blues",
    titlePl: "Cream gra covery bluesowe",
    description: "Cream (Eric Clapton, Jack Bruce, Ginger Baker) forms and covers blues standards by Robert Johnson, Skip James, and Howlin' Wolf, introducing millions to the blues.",
    descriptionNo: "Cream (Eric Clapton, Jack Bruce, Ginger Baker) dannes og covrer bluesstandarder av Robert Johnson, Skip James og Howlin' Wolf, og introduserer millioner for bluesen.",
    descriptionSv: "Cream (Eric Clapton, Jack Bruce, Ginger Baker) bildas och covrar bluesstandards av Robert Johnson, Skip James och Howlin' Wolf, och introducerar miljoner för bluesen.",
    descriptionDe: "Cream (Eric Clapton, Jack Bruce, Ginger Baker) wird gegründet und covert Blues-Standards von Robert Johnson, Skip James und Howlin' Wolf, wodurch Millionen mit dem Blues in Berührung kommen.",
    descriptionPl: "Cream (Eric Clapton, Jack Bruce, Ginger Baker) powstaje i wykonuje covery bluesowych standardów Roberta Johnsona, Skipa Jamesa i Howlin' Wolfa, przybliżając bluesa milionom słuchaczy.",
    category: "milestone",
    searchTerms: ["cream", "eric clapton", "british blues", "rock"]
  },
  {
    year: 1969,
    title: "Led Zeppelin Debut",
    album: { artist: "Led Zeppelin", title: "Led Zeppelin" },
    titleNo: "Led Zeppelin-debuten",
    titleSv: "Led Zeppelins debut",
    titleDe: "Led Zeppelins Debüt",
    titlePl: "Debiut Led Zeppelin",
    description: "Led Zeppelin's debut album features heavy blues influence, including covers of Willie Dixon's 'You Shook Me' and 'I Can't Quit You Baby.'",
    descriptionNo: "Led Zeppelins debutalbum har sterk bluesinnflytelse, inkludert covere av Willie Dixons 'You Shook Me' og 'I Can't Quit You Baby.'",
    descriptionSv: "Led Zeppelins debutalbum har ett tungt bluesinflytande, inklusive covers av Willie Dixons 'You Shook Me' och 'I Can't Quit You Baby.'",
    descriptionDe: "Led Zeppelins Debütalbum ist stark vom Blues beeinflusst, darunter Coverversionen von Willie Dixons 'You Shook Me' und 'I Can't Quit You Baby.'",
    descriptionPl: "Debiutancki album Led Zeppelin ma silne wpływy bluesowe, w tym covery utworów Williego Dixona 'You Shook Me' i 'I Can't Quit You Baby.'",
    category: "milestone",
    searchTerms: ["led zeppelin", "willie dixon", "blues rock", "heavy metal"]
  },
  {
    year: 1980,
    title: "Blues Hall of Fame",
    titleNo: "Blues Hall of Fame",
    titleSv: "Blues Hall of Fame",
    titleDe: "Blues Hall of Fame",
    titlePl: "Blues Hall of Fame",
    description: "The Blues Foundation establishes the Blues Hall of Fame in Memphis, honoring blues legends including Charley Patton, Son House, and Robert Johnson.",
    descriptionNo: "Blues Foundation etablerer Blues Hall of Fame i Memphis, og hedrer blueslegender som Charley Patton, Son House og Robert Johnson.",
    descriptionSv: "Blues Foundation grundar Blues Hall of Fame i Memphis, och hedrar blueslegender som Charley Patton, Son House och Robert Johnson.",
    descriptionDe: "Die Blues Foundation gründet die Blues Hall of Fame in Memphis und ehrt damit Blues-Legenden wie Charley Patton, Son House und Robert Johnson.",
    descriptionPl: "Blues Foundation zakłada Blues Hall of Fame w Memphis, honorując legendy bluesa, w tym Charleya Pattona, Son House'a i Roberta Johnsona.",
    category: "milestone",
    searchTerms: ["blues hall of fame", "memphis", "blues foundation"]
  },
  {
    year: 1986,
    title: "Robert Johnson Hall of Fame",
    titleNo: "Robert Johnson i Hall of Fame",
    titleSv: "Robert Johnson i Hall of Fame",
    titleDe: "Robert Johnson in der Hall of Fame",
    titlePl: "Robert Johnson w Hall of Fame",
    description: "Robert Johnson inducted into the Rock and Roll Hall of Fame as an Early Influence, cementing his status as the most influential blues artist for rock music.",
    descriptionNo: "Robert Johnson innlemmes i Rock and Roll Hall of Fame som tidlig innflytelse, og sementerer hans status som den mest innflytelsesrike bluesartisten for rockemusikk.",
    descriptionSv: "Robert Johnson invald i Rock and Roll Hall of Fame som tidig influens, vilket befäster hans status som den mest inflytelserika bluesartisten för rockmusiken.",
    descriptionDe: "Robert Johnson wird als „Early Influence\" in die Rock and Roll Hall of Fame aufgenommen, was seinen Status als einflussreichster Blues-Künstler für die Rockmusik zementiert.",
    descriptionPl: "Robert Johnson zostaje wprowadzony do Rock and Roll Hall of Fame w kategorii Wczesny Wpływ, umacniając swoją pozycję jako najbardziej wpływowego artysty bluesowego dla muzyki rockowej.",
    category: "artist",
    searchTerms: ["robert johnson", "rock hall of fame", "early influence"]
  },
  {
    year: 1990,
    title: "Robert Johnson Box Set",
    album: { artist: "Robert Johnson", title: "The Complete Recordings" },
    titleNo: "Robert Johnson boks-sett",
    titleSv: "Robert Johnson-boxen",
    titleDe: "Robert Johnson Boxset",
    titlePl: "Box set Roberta Johnsona",
    description: "Columbia releases 'The Complete Recordings' of Robert Johnson, selling over 500,000 copies and introducing a new generation to Delta blues.",
    descriptionNo: "Columbia gir ut 'The Complete Recordings' av Robert Johnson, selger over 500 000 eksemplarer og introduserer en ny generasjon for Delta-blues.",
    descriptionSv: "Columbia ger ut 'The Complete Recordings' med Robert Johnson, som säljer i över 500 000 exemplar och introducerar en ny generation för Delta-bluesen.",
    descriptionDe: "Columbia veröffentlicht 'The Complete Recordings' von Robert Johnson, das sich über 500.000 Mal verkauft und einer neuen Generation den Delta-Blues nahebringt.",
    descriptionPl: "Columbia wydaje 'The Complete Recordings' Roberta Johnsona, sprzedając ponad 500 000 egzemplarzy i wprowadzając nowe pokolenie w świat Delta blues.",
    category: "recording",
    searchTerms: ["robert johnson", "complete recordings", "columbia", "box set"]
  },
  {
    year: 1994,
    title: "U.S. Postal Stamp: Robert Johnson",
    titleNo: "Frimerke: Robert Johnson",
    titleSv: "Frimärke: Robert Johnson",
    titleDe: "Briefmarke: Robert Johnson",
    titlePl: "Znaczek pocztowy: Robert Johnson",
    description: "The U.S. Postal Service issues a Robert Johnson stamp as part of its 'Legends of American Music' series, marking mainstream cultural recognition of Delta blues.",
    descriptionNo: "Det amerikanske postvesenet gir ut et Robert Johnson-frimerke som del av serien 'Legends of American Music,' og markerer kulturell anerkjennelse av Delta-blues i mainstream.",
    descriptionSv: "USA:s postväsen ger ut ett Robert Johnson-frimärke som en del av serien 'Legends of American Music,' vilket markerar bred kulturell erkännande av Delta-bluesen.",
    descriptionDe: "Der US-Postdienst gibt eine Robert-Johnson-Briefmarke als Teil der Serie 'Legends of American Music' heraus und markiert damit die kulturelle Mainstream-Anerkennung des Delta-Blues.",
    descriptionPl: "Amerykańska poczta wydaje znaczek z Robertem Johnsonem w ramach serii 'Legends of American Music,' co oznacza uznanie Delta blues przez główny nurt kultury.",
    category: "milestone",
    searchTerms: ["robert johnson", "stamp", "postal service", "legends"]
  },
  {
    year: 1997,
    title: "John Lee Hooker's Comeback",
    album: { artist: "John Lee Hooker", title: "Don't Look Back" },
    titleNo: "John Lee Hookers comeback",
    titleSv: "John Lee Hookers comeback",
    titleDe: "John Lee Hookers Comeback",
    titlePl: "Powrót Johna Lee Hookera",
    description: "John Lee Hooker wins a Grammy for 'Don't Look Back,' produced by Van Morrison. His late-career resurgence brings boogie blues to a new audience.",
    descriptionNo: "John Lee Hooker vinner en Grammy for 'Don't Look Back,' produsert av Van Morrison. Hans comeback i karrierens siste fase bringer boogie blues til et nytt publikum.",
    descriptionSv: "John Lee Hooker vinner en Grammy för 'Don't Look Back,' producerad av Van Morrison. Hans sena karriärlyft för boogie-bluesen till en ny publik.",
    descriptionDe: "John Lee Hooker gewinnt einen Grammy für 'Don't Look Back,' produziert von Van Morrison. Sein spätes Karrierehoch bringt Boogie-Blues einem neuen Publikum nahe.",
    descriptionPl: "John Lee Hooker zdobywa Grammy za 'Don't Look Back,' wyprodukowany przez Vana Morrisona. Jego późny renesans kariery przynosi boogie blues nowej publiczności.",
    category: "artist",
    searchTerms: ["john lee hooker", "grammy", "van morrison", "don't look back"]
  },
  {
    year: 2003,
    title: "Year of the Blues",
    titleNo: "Bluesens år",
    titleSv: "Bluesens år",
    titleDe: "Jahr des Blues",
    titlePl: "Rok bluesa",
    description: "The U.S. Congress declares 2003 the 'Year of the Blues.' Martin Scorsese produces 'The Blues,' a seven-part PBS documentary series exploring the genre's history and global impact.",
    descriptionNo: "Den amerikanske kongressen erklærer 2003 som 'Bluesens år.' Martin Scorsese produserer 'The Blues,' en syv-delt PBS-dokumentarserie som utforsker sjangerens historie og globale påvirkning.",
    descriptionSv: "USA:s kongress förklarar 2003 som 'Bluesens år.' Martin Scorsese producerar 'The Blues,' en sju delar lång PBS-dokumentärserie som utforskar genrens historia och globala genomslag.",
    descriptionDe: "Der US-Kongress erklärt 2003 zum 'Jahr des Blues.' Martin Scorsese produziert 'The Blues,' eine siebenteilige PBS-Dokumentarserie, die die Geschichte und den globalen Einfluss des Genres erkundet.",
    descriptionPl: "Kongres USA ogłasza rok 2003 'Rokiem Bluesa.' Martin Scorsese produkuje 'The Blues,' siedmioodcinkowy serial dokumentalny PBS badający historię i globalny wpływ gatunku.",
    category: "milestone",
    searchTerms: ["year of the blues", "scorsese", "pbs", "documentary", "congress"]
  },
  {
    year: 2006,
    title: "Buddy Guy: Living Legend",
    titleNo: "Buddy Guy: Levende legende",
    titleSv: "Buddy Guy: Levande legend",
    titleDe: "Buddy Guy: Lebende Legende",
    titlePl: "Buddy Guy: Żywa legenda",
    description: "Buddy Guy receives the National Medal of Arts from the White House. His club Legends in Chicago remains a blues pilgrimage site, and he continues touring into his 80s.",
    descriptionNo: "Buddy Guy mottar National Medal of Arts fra Det hvite hus. Klubben hans Legends i Chicago forblir et valfartssted for blues, og han fortsetter å turnere i 80-årene.",
    descriptionSv: "Buddy Guy tar emot National Medal of Arts från Vita huset. Hans klubb Legends i Chicago förblir ett vallfartsmål för blues, och han fortsätter turnera in i sina 80-år.",
    descriptionDe: "Buddy Guy erhält die National Medal of Arts vom Weißen Haus. Sein Club Legends in Chicago bleibt eine Pilgerstätte für Blues-Fans, und er tourt bis weit in seine 80er hinein.",
    descriptionPl: "Buddy Guy otrzymuje National Medal of Arts z rąk Białego Domu. Jego klub Legends w Chicago pozostaje miejscem pielgrzymek fanów bluesa, a on sam koncertuje jeszcze po osiemdziesiątce.",
    category: "artist",
    searchTerms: ["buddy guy", "national medal of arts", "legends", "chicago"]
  },
  {
    year: 2011,
    title: "Mississippi Blues Trail",
    titleNo: "Mississippi Blues Trail",
    titleSv: "Mississippi Blues Trail",
    titleDe: "Mississippi Blues Trail",
    titlePl: "Mississippi Blues Trail",
    description: "The Mississippi Blues Trail reaches over 100 historical markers across the state, including Dockery Plantation, the Crossroads in Clarksdale, and Muddy Waters' cabin site at Stovall.",
    descriptionNo: "Mississippi Blues Trail når over 100 historiske markører over hele delstaten, inkludert Dockery Plantation, Crossroads i Clarksdale og Muddy Waters' hytte på Stovall.",
    descriptionSv: "Mississippi Blues Trail når över 100 historiska markörer runt om i delstaten, däribland Dockery Plantation, Crossroads i Clarksdale och platsen för Muddy Waters stuga på Stovall.",
    descriptionDe: "Der Mississippi Blues Trail erreicht über 100 historische Markierungen im gesamten Bundesstaat, darunter Dockery Plantation, die Crossroads in Clarksdale und der Standort von Muddy Waters' Hütte in Stovall.",
    descriptionPl: "Mississippi Blues Trail osiąga ponad 100 historycznych tablic w całym stanie, w tym Dockery Plantation, Crossroads w Clarksdale oraz miejsce chaty Muddy'ego Watersa w Stovall.",
    category: "milestone",
    searchTerms: ["mississippi blues trail", "markers", "dockery", "clarksdale", "crossroads"]
  },
  {
    year: 2015,
    title: "B.B. King Dies",
    titleNo: "B.B. King dør",
    titleSv: "B.B. King dör",
    titleDe: "B.B. King stirbt",
    titlePl: "Umiera B.B. King",
    description: "Riley B. King (1925–2015), the 'King of the Blues,' dies in Las Vegas at age 89. His passing marks the end of an era—he performed over 15,000 concerts and won 15 Grammy Awards across a career spanning seven decades.",
    descriptionNo: "Riley B. King (1925–2015), 'Bluesens konge,' dør i Las Vegas, 89 år gammel. Hans bortgang markerer slutten på en æra – han ga over 15 000 konserter og vant 15 Grammy-priser gjennom en karriere som spente over syv tiår.",
    descriptionSv: "Riley B. King (1925–2015), »Bluesens kung«, dör i Las Vegas, 89 år gammal. Hans bortgång markerar slutet på en epok — han gav över 15 000 konserter och vann 15 Grammy Awards under en karriär som spände över sju decennier.",
    descriptionDe: "Riley B. King (1925–2015), der „King of the Blues\", stirbt in Las Vegas im Alter von 89 Jahren. Sein Tod markiert das Ende einer Ära — er gab über 15.000 Konzerte und gewann 15 Grammy Awards in einer Karriere, die sieben Jahrzehnte umspannte.",
    descriptionPl: "Riley B. King (1925–2015), 'Król Bluesa,' umiera w Las Vegas w wieku 89 lat. Jego odejście oznacza koniec pewnej epoki — wystąpił na ponad 15 000 koncertów i zdobył 15 nagród Grammy w karierze rozciągającej się na siedem dekad.",
    category: "artist",
    searchTerms: ["bb king", "death", "las vegas", "king of the blues", "lucille"]
  },
  {
    year: 2019,
    title: "Kingfish Debut Album",
    album: { artist: "Christone Kingfish Ingram", title: "Kingfish" },
    titleNo: "Kingfish debutalbum",
    titleSv: "Kingfish debutalbum",
    titleDe: "Kingfish Debütalbum",
    titlePl: "Debiutancki album Kingfisha",
    description: "Christone 'Kingfish' Ingram, age 20, releases his debut album 'Kingfish' on Alligator Records. Born in Clarksdale, Mississippi, he represents a new generation keeping Delta blues alive and wins the Grammy for Best Contemporary Blues Album in 2022.",
    descriptionNo: "Christone 'Kingfish' Ingram, 20 år gammel, gir ut debutalbumet 'Kingfish' på Alligator Records. Født i Clarksdale, Mississippi, representerer han en ny generasjon som holder Delta-bluesen i live, og vinner Grammy for Best Contemporary Blues Album i 2022.",
    descriptionSv: "Christone 'Kingfish' Ingram, 20 år gammal, ger ut debutalbumet 'Kingfish' på Alligator Records. Född i Clarksdale, Mississippi, representerar han en ny generation som håller Delta-bluesen vid liv, och vinner Grammy för Best Contemporary Blues Album 2022.",
    descriptionDe: "Christone 'Kingfish' Ingram, 20 Jahre alt, veröffentlicht sein Debütalbum 'Kingfish' bei Alligator Records. Geboren in Clarksdale, Mississippi, steht er für eine neue Generation, die den Delta-Blues am Leben erhält, und gewinnt 2022 den Grammy für das beste zeitgenössische Blues-Album.",
    descriptionPl: "Christone 'Kingfish' Ingram, w wieku 20 lat, wydaje debiutancki album 'Kingfish' w wytwórni Alligator Records. Urodzony w Clarksdale w stanie Missisipi, reprezentuje nowe pokolenie podtrzymujące przy życiu Delta blues i w 2022 roku zdobywa Grammy za najlepszy współczesny album bluesowy.",
    category: "artist",
    searchTerms: ["kingfish", "christone ingram", "clarksdale", "alligator", "grammy", "new generation"]
  },
  {
    year: 2021,
    title: "Blues Streaming Era",
    titleNo: "Blues i strømmealderen",
    titleSv: "Bluesens streamingera",
    titleDe: "Das Streaming-Zeitalter des Blues",
    titlePl: "Era streamingu bluesa",
    description: "Blues reaches new audiences through streaming platforms. Joe Bonamassa becomes the biggest-selling independent blues artist in history, while YouTube channels and social media introduce millions of young listeners to classic and contemporary blues.",
    descriptionNo: "Blues når nye publikum gjennom strømmeplattformer. Joe Bonamassa blir den mestselgende uavhengige bluesartisten i historien, mens YouTube-kanaler og sosiale medier introduserer millioner av unge lyttere for klassisk og moderne blues.",
    descriptionSv: "Bluesen når nya publiker via streamingplattformar. Joe Bonamassa blir den mest säljande oberoende bluesartisten i historien, medan YouTube-kanaler och sociala medier introducerar miljontals unga lyssnare för klassisk och samtida blues.",
    descriptionDe: "Der Blues erreicht durch Streaming-Plattformen neue Zielgruppen. Joe Bonamassa wird zum meistverkauften unabhängigen Blues-Künstler der Geschichte, während YouTube-Kanäle und soziale Medien Millionen junger Hörer mit klassischem und zeitgenössischem Blues bekannt machen.",
    descriptionPl: "Blues dociera do nowej publiczności dzięki platformom streamingowym. Joe Bonamassa staje się najlepiej sprzedającym się niezależnym artystą bluesowym w historii, a kanały YouTube i media społecznościowe wprowadzają miliony młodych słuchaczy w klasyczny i współczesny blues.",
    category: "milestone",
    searchTerms: ["streaming", "spotify", "youtube", "bonamassa", "digital", "social media"]
  },
  {
    year: 2025,
    title: "Blues Lives On",
    titleNo: "Bluesen lever videre",
    titleSv: "Bluesen lever vidare",
    titleDe: "Der Blues lebt weiter",
    titlePl: "Blues trwa dalej",
    description: "A vibrant new wave of blues artists—Christone 'Kingfish' Ingram, Samantha Fish, Marcus King, Larkin Poe—ensures the genre's future. Blues festivals thrive worldwide, and the Mississippi Delta remains a pilgrimage destination for fans from every continent.",
    descriptionNo: "En livlig ny bølge av bluesartister – Christone 'Kingfish' Ingram, Samantha Fish, Marcus King, Larkin Poe – sikrer sjangerens fremtid. Bluesfestivaler blomstrer over hele verden, og Mississippi-deltaet forblir et pilegrimsmål for fans fra alle kontinenter.",
    descriptionSv: "En livfull ny våg av bluesartister — Christone 'Kingfish' Ingram, Samantha Fish, Marcus King, Larkin Poe — säkrar genrens framtid. Bluesfestivaler blomstrar över hela världen, och Mississippideltat förblir ett vallfartsmål för fans från alla kontinenter.",
    descriptionDe: "Eine lebendige neue Welle von Blues-Künstlern — Christone 'Kingfish' Ingram, Samantha Fish, Marcus King, Larkin Poe — sichert die Zukunft des Genres. Blues-Festivals florieren weltweit, und das Mississippi-Delta bleibt ein Pilgerziel für Fans von jedem Kontinent.",
    descriptionPl: "Żywiołowa nowa fala artystów bluesowych — Christone 'Kingfish' Ingram, Samantha Fish, Marcus King, Larkin Poe — zapewnia przyszłość gatunku. Festiwale bluesowe kwitną na całym świecie, a Delta Missisipi pozostaje celem pielgrzymek fanów z każdego kontynentu.",
    category: "milestone",
    searchTerms: ["new generation", "kingfish", "samantha fish", "marcus king", "larkin poe", "future", "festivals"]
  }
];

export const searchTimeline = (query: string): TimelineEvent[] => {
  const lowerQuery = query.toLowerCase();
  return timelineEvents.filter(event =>
    event.title.toLowerCase().includes(lowerQuery) ||
    event.titleNo.toLowerCase().includes(lowerQuery) ||
    event.titleSv.toLowerCase().includes(lowerQuery) ||
    event.titleDe.toLowerCase().includes(lowerQuery) ||
    event.titlePl.toLowerCase().includes(lowerQuery) ||
    event.description.toLowerCase().includes(lowerQuery) ||
    event.descriptionNo.toLowerCase().includes(lowerQuery) ||
    event.descriptionSv.toLowerCase().includes(lowerQuery) ||
    event.descriptionDe.toLowerCase().includes(lowerQuery) ||
    event.descriptionPl.toLowerCase().includes(lowerQuery) ||
    event.searchTerms.some(term => term.includes(lowerQuery))
  );
};
