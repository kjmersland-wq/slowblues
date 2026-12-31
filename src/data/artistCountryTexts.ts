import type { ArtistLocale } from "@/lib/locale";

/** Description in search results and the text on each country page. {n} is the number of profiles, filled in from the database. */
export const ARTIST_COUNTRY_TEXTS: Record<string, Record<ArtistLocale, { description: string; intro: string }>> = {
  "norway": {
    no: {
      description:
        "{n} norske bluesartister med biografi, plater og video: Knut Reiersrud, Bjørn Berge, Vidar Busk, Rita Engedalen, Spoonful of Blues og flere.",
      intro:
        "Norge er et langt land med mange små scener, og bluesen har funnet veien til de fleste av dem. Knut Reiersrud spiller uten plekter, Bjørn Berge høres ut som et helt band alene med tolvstrengeren, og Vidar Busk dro til Amerika som femtenåring for å lære det på ordentlig. Fra Notodden kommer Spoonful of Blues, fra Bergen Good Time Charlie. Her er {n} av dem. Begynn med en du ikke kjenner.",
    },
    en: {
      description:
        "{n} Norwegian blues artists with biographies, albums and videos: Knut Reiersrud, Bjørn Berge, Vidar Busk, Rita Engedalen and more.",
      intro:
        "Norway is a long country full of small stages, and the blues has found its way to most of them. Knut Reiersrud plays without a pick, Bjørn Berge sounds like a whole band on his own with a twelve-string, and Vidar Busk left for America at fifteen to learn it properly. Notodden gave us Spoonful of Blues, Bergen gave us Good Time Charlie. Here are {n} of them. Start with one you don’t know.",
    },
    sv: {
      description:
        "{n} norska bluesartister med biografi, skivor och video: Knut Reiersrud, Bjørn Berge, Vidar Busk, Rita Engedalen och fler.",
      intro:
        "Norge är ett långt land med många små scener, och bluesen har hittat till de flesta av dem. Knut Reiersrud spelar utan plektrum, Bjørn Berge låter som ett helt band på egen hand med sin tolvsträngade, och Vidar Busk åkte till Amerika som femtonåring för att lära sig på riktigt. Från Notodden kommer Spoonful of Blues, från Bergen Good Time Charlie. Här är {n} av dem. Börja med någon du inte känner till.",
    },
    de: {
      description:
        "{n} Bluesmusiker und Bands aus Norwegen mit Biografie, Alben und Videos: Knut Reiersrud, Bjørn Berge, Vidar Busk, Rita Engedalen und mehr.",
      intro:
        "Norwegen ist ein langes Land mit vielen kleinen Bühnen, und auf den meisten ist der Blues längst zu Hause. Knut Reiersrud spielt ohne Plektrum, Bjørn Berge klingt mit seiner Zwölfsaitigen wie eine ganze Band, und Vidar Busk ging mit fünfzehn nach Amerika, um es richtig zu lernen. Aus Notodden kommen Spoonful of Blues, aus Bergen Good Time Charlie. Hier sind {n} von ihnen. Fang mit jemandem an, den du noch nicht kennst.",
    },
    pl: {
      description:
        "{n} artystów bluesowych z Norwegii: biografie, płyty i wideo. Knut Reiersrud, Bjørn Berge, Vidar Busk, Rita Engedalen i inni.",
      intro:
        "Norwegia to długi kraj pełen małych scen, a blues trafił na większość z nich. Knut Reiersrud gra bez kostki, Bjørn Berge z dwunastostrunową gitarą brzmi jak cały zespół, a Vidar Busk wyjechał do Ameryki jako piętnastolatek, żeby nauczyć się tego naprawdę. Z Notodden pochodzi Spoonful of Blues, z Bergen Good Time Charlie. Na tej stronie jest ich {n}. Zacznij od kogoś, kogo jeszcze nie znasz.",
    },
  },
  "sweden": {
    no: {
      description:
        "{n} svenske bluesartister med biografi, plater og video: Peps Persson, Sven Zetterberg, Roffe Wikström, Louise Hoffsten, Eric Bibb og flere.",
      intro:
        "Peps Persson sang Muddy Waters på skånsk, og ingen syntes det var rart. Det sier mye om svensk blues: den tar musikken på alvor, men gjør den til sin egen. Sven Zetterberg ble kalt den svenske bluesprofessoren, Roffe Wikström fant poesien på svensk, og Bror Gunnar Jansson er et helt band alene, gjerne med et mord eller to i teksten. Her er {n} svenske artister og band, fra veteranene til Blues Pills og Graveyard.",
    },
    en: {
      description:
        "{n} Swedish blues artists with biographies, albums and videos: Peps Persson, Sven Zetterberg, Louise Hoffsten, Eric Bibb, Blues Pills and more.",
      intro:
        "Peps Persson sang Muddy Waters in the broad accent of southern Sweden, and it sounded like it had always been there. That says a lot about Swedish blues: it takes the music seriously and still makes it its own. Sven Zetterberg was called the Swedish blues professor, Roffe Wikström found the poetry in Swedish, and Bror Gunnar Jansson is a whole band by himself, often with a murder or two in the lyrics. Here are {n} Swedish artists and bands, from the veterans to Blues Pills and Graveyard.",
    },
    sv: {
      description:
        "{n} svenska bluesartister med biografi, skivor och video: Peps Persson, Sven Zetterberg, Roffe Wikström, Louise Hoffsten, Eric Bibb och fler.",
      intro:
        "Peps Persson sjöng Muddy Waters på skånska, och det lät som om det alltid hade hört hemma där. Det säger mycket om svensk blues: den tar musiken på allvar men gör den till sin egen. Sven Zetterberg kallades den svenske bluesprofessorn, Roffe Wikström hittade poesin på svenska, och Bror Gunnar Jansson är ett helt band på egen hand, gärna med ett mord eller två i texten. Här är {n} svenska artister och band, från veteranerna till Blues Pills och Graveyard.",
    },
    de: {
      description:
        "{n} Bluesmusiker und Bands aus Schweden mit Biografie, Alben und Videos: Peps Persson, Sven Zetterberg, Louise Hoffsten, Eric Bibb und mehr.",
      intro:
        "Peps Persson sang Muddy Waters im Dialekt von Schonen, und es klang, als hätte es immer dorthin gehört. Das sagt viel über den schwedischen Blues: Er nimmt die Musik ernst und macht sie trotzdem zu seiner eigenen. Sven Zetterberg nannte man den schwedischen Bluesprofessor, Roffe Wikström fand die Poesie im Schwedischen, und Bror Gunnar Jansson ist ganz allein eine Band, gern mit ein, zwei Morden im Text. Hier sind {n} Musiker und Bands aus Schweden, von den Veteranen bis zu Blues Pills und Graveyard.",
    },
    pl: {
      description:
        "{n} artystów bluesowych ze Szwecji: biografie, płyty i wideo. Peps Persson, Sven Zetterberg, Louise Hoffsten, Eric Bibb i inni.",
      intro:
        "Peps Persson śpiewał Muddy’ego Watersa w dialekcie ze Skanii i brzmiało to tak, jakby zawsze tam było. To dużo mówi o szwedzkim bluesie: traktuje tę muzykę poważnie, a jednak robi z niej coś własnego. Svena Zetterberga nazywano szwedzkim profesorem bluesa, Roffe Wikström znalazł poezję w języku szwedzkim, a Bror Gunnar Jansson sam jest całym zespołem, często z morderstwem albo dwoma w tekście. Oto {n} artystów i zespołów ze Szwecji, od weteranów po Blues Pills i Graveyard.",
    },
  },
  "denmark": {
    no: {
      description:
        "{n} danske bluesartister med biografi, plater og video: Thorbjørn Risager, Mike Andersen, Tim Lothar, Kenn Lending, Troels Jensen og flere.",
      intro:
        "Danskene har alltid visst å kose seg med bluesen. Troels Jensen ledet bandet sitt i over femti år, Kenn Lending spilte mer enn tusen konserter med Champion Jack Dupree, og Thorbjørn Risager reiser med åtte mann, blåsere og det hele. Vil du ha det stillere, er det Tim Lothar og H.P. Lange du skal sette deg ned med. Her er {n} danske navn å bli kjent med.",
    },
    en: {
      description:
        "{n} Danish blues artists with biographies, albums and videos: Thorbjørn Risager, Mike Andersen, Tim Lothar, Kenn Lending and more.",
      intro:
        "The Danes have always known how to enjoy their blues. Troels Jensen led his band for more than fifty years, Kenn Lending played over a thousand concerts with Champion Jack Dupree, and Thorbjørn Risager travels eight strong, horns and all. If you like it quieter, sit down with Tim Lothar or H.P. Lange. Here are {n} Danish names worth getting to know.",
    },
    sv: {
      description:
        "{n} danska bluesartister med biografi, skivor och video: Thorbjørn Risager, Mike Andersen, Tim Lothar, Kenn Lending och fler.",
      intro:
        "Danskarna har alltid vetat hur man njuter av blues. Troels Jensen ledde sitt band i över femtio år, Kenn Lending spelade mer än tusen konserter med Champion Jack Dupree, och Thorbjørn Risager reser med åtta man, blås och allt. Vill du ha det lugnare är det Tim Lothar och H.P. Lange du ska slå dig ner med. Här är {n} danska namn att lära känna.",
    },
    de: {
      description:
        "{n} Bluesmusiker und Bands aus Dänemark mit Biografie, Alben und Videos: Thorbjørn Risager, Mike Andersen, Tim Lothar, Kenn Lending und mehr.",
      intro:
        "Die Dänen wussten schon immer, wie man den Blues genießt. Troels Jensen leitete seine Band über fünfzig Jahre lang, Kenn Lending spielte mehr als tausend Konzerte mit Champion Jack Dupree, und Thorbjørn Risager ist zu acht unterwegs, samt Bläsern. Wer es ruhiger mag, setzt sich mit Tim Lothar oder H.P. Lange hin. Hier sind {n} dänische Namen, die sich lohnen.",
    },
    pl: {
      description:
        "{n} artystów bluesowych z Danii: biografie, płyty i wideo. Thorbjørn Risager, Mike Andersen, Tim Lothar, Kenn Lending i inni.",
      intro:
        "Duńczycy zawsze umieli cieszyć się bluesem. Troels Jensen prowadził swój zespół ponad pięćdziesiąt lat, Kenn Lending zagrał przeszło tysiąc koncertów z Championem Jackiem Dupree, a Thorbjørn Risager jeździ w ósemkę, z pełną sekcją dętą. Jeśli wolisz ciszej, usiądź z Timem Lotharem albo H.P. Lange’em. Oto {n} duńskich nazwisk, które warto poznać.",
    },
  },
  "germany": {
    no: {
      description:
        "{n} tyske bluesartister med biografi, plater og video: Henrik Freischlader, Abi Wallenstein, Blues Company, Inga Rumpf, Kai Strauss og flere.",
      intro:
        "I Tyskland blir bluesband gamle, og det er ment som ros. Blues Company har holdt på siden 1976, B.B. & The Blues Shacks har over tre tusen konserter bak seg, og Abi Wallenstein kalles faren til bluesen i Hamburg. Henrik Freischlader lærte av platene til Gary Moore og bygde sitt eget plateselskap. Inga Rumpf har stemmen som binder rocken og bluesen sammen. Her er {n} tyske artister og band.",
    },
    en: {
      description:
        "{n} German blues artists with biographies, albums and videos: Henrik Freischlader, Abi Wallenstein, Blues Company, Inga Rumpf and more.",
      intro:
        "In Germany, blues bands grow old, and that is meant as praise. Blues Company have been at it since 1976, B.B. & The Blues Shacks have more than three thousand concerts behind them, and Abi Wallenstein is known as the father of the Hamburg blues scene. Henrik Freischlader learned from Gary Moore’s records and built a label of his own. Inga Rumpf has the voice that ties rock and blues together. Here are {n} German artists and bands.",
    },
    sv: {
      description:
        "{n} tyska bluesartister med biografi, skivor och video: Henrik Freischlader, Abi Wallenstein, Blues Company, Inga Rumpf och fler.",
      intro:
        "I Tyskland blir bluesband gamla, och det är menat som beröm. Blues Company har hållit på sedan 1976, B.B. & The Blues Shacks har över tretusen konserter bakom sig, och Abi Wallenstein kallas fadern till bluesen i Hamburg. Henrik Freischlader lärde sig av Gary Moores skivor och byggde ett eget skivbolag. Inga Rumpf har rösten som binder ihop rocken och bluesen. Här är {n} tyska artister och band.",
    },
    de: {
      description:
        "{n} deutsche Bluesmusiker und Bands mit Biografie, Alben und Videos: Henrik Freischlader, Abi Wallenstein, Blues Company, Inga Rumpf und mehr.",
      intro:
        "In Deutschland werden Bluesbands alt, und das ist als Lob gemeint. Blues Company sind seit 1976 dabei, B.B. & The Blues Shacks haben über dreitausend Konzerte hinter sich, und Abi Wallenstein gilt als Vater der Hamburger Bluesszene. Henrik Freischlader lernte von den Platten Gary Moores und baute sein eigenes Label auf. Inga Rumpf hat die Stimme, die Rock und Blues zusammenhält. Hier sind {n} Musiker und Bands aus Deutschland.",
    },
    pl: {
      description:
        "{n} artystów bluesowych z Niemiec: biografie, płyty i wideo. Henrik Freischlader, Abi Wallenstein, Blues Company, Inga Rumpf i inni.",
      intro:
        "W Niemczech zespoły bluesowe dożywają pięknego wieku i to jest komplement. Blues Company gra od 1976 roku, B.B. & The Blues Shacks mają za sobą ponad trzy tysiące koncertów, a Abi Wallenstein uchodzi za ojca hamburskiej sceny bluesowej. Henrik Freischlader uczył się z płyt Gary’ego Moore’a i założył własną wytwórnię. Inga Rumpf ma głos, który łączy rocka z bluesem. Oto {n} artystów i zespołów z Niemiec.",
    },
  },
  "poland": {
    no: {
      description:
        "{n} polske bluesartister med biografi, plater og video: Tadeusz Nalepa, Dżem, Irek Dudek, Nocna Zmiana Bluesa, Magda Piskorczyk og flere.",
      intro:
        "Polsk blues er en verden for seg, og altfor få utenfor Polen kjenner den. Tadeusz Nalepa er et navn du bør begynne med. I Schlesien vokste det frem en egen lyd rundt Dżem, SBB og Irek Dudek, mannen bak Rawa Blues. I Toruń har Nocna Zmiana Bluesa holdt det gående siden 1982. Mange synger på polsk, og du trenger ikke forstå ordene for å skjønne hva det handler om. Her er {n} artister og band.",
    },
    en: {
      description:
        "{n} Polish blues artists with biographies, albums and videos: Tadeusz Nalepa, Dżem, Irek Dudek, Nocna Zmiana Bluesa and more.",
      intro:
        "Polish blues is a world of its own, and far too few people outside Poland know it. Tadeusz Nalepa is a good name to start with. Silesia grew a sound of its own around Dżem, SBB and Irek Dudek, the man behind Rawa Blues. In Toruń, Nocna Zmiana Bluesa have kept going since 1982. Many of them sing in Polish, and you don’t need the words to understand what it’s about. Here are {n} artists and bands.",
    },
    sv: {
      description:
        "{n} polska bluesartister med biografi, skivor och video: Tadeusz Nalepa, Dżem, Irek Dudek, Nocna Zmiana Bluesa och fler.",
      intro:
        "Polsk blues är en värld för sig, och alldeles för få utanför Polen känner till den. Tadeusz Nalepa är ett bra namn att börja med. I Schlesien växte ett eget sound fram kring Dżem, SBB och Irek Dudek, mannen bakom Rawa Blues. I Toruń har Nocna Zmiana Bluesa hållit i gång sedan 1982. Många sjunger på polska, och du behöver inte förstå orden för att fatta vad det handlar om. Här är {n} artister och band.",
    },
    de: {
      description:
        "{n} Bluesmusiker und Bands aus Polen mit Biografie, Alben und Videos: Tadeusz Nalepa, Dżem, Irek Dudek, Nocna Zmiana Bluesa und mehr.",
      intro:
        "Der polnische Blues ist eine Welt für sich, und außerhalb Polens kennen ihn viel zu wenige. Tadeusz Nalepa ist ein guter Name für den Anfang. In Schlesien entstand ein eigener Sound rund um Dżem, SBB und Irek Dudek, den Mann hinter Rawa Blues. In Toruń sind Nocna Zmiana Bluesa seit 1982 dabei. Viele singen auf Polnisch, und man muss die Worte nicht verstehen, um zu wissen, worum es geht. Hier sind {n} Musiker und Bands.",
    },
    pl: {
      description:
        "{n} polskich artystów bluesowych: biografie, płyty i wideo. Tadeusz Nalepa, Dżem, Irek Dudek, Śląska Grupa Bluesowa, Nocna Zmiana Bluesa i inni.",
      intro:
        "Polski blues to osobny świat, a poza Polską zna go o wiele za mało ludzi. Na początek warto sięgnąć po Tadeusza Nalepę. Śląsk dorobił się własnego brzmienia: Dżem, SBB i Irek Dudek, człowiek stojący za Rawą Blues. W Toruniu od 1982 roku gra Nocna Zmiana Bluesa, a w Poznaniu co chwilę ktoś wyciąga harmonijkę. Wielu śpiewa po polsku i dobrze, bo blues najlepiej brzmi w języku, w którym się kłócisz i kochasz. Oto {n} artystów i zespołów.",
    },
  },
  "united-kingdom": {
    no: {
      description:
        "{n} britiske bluesartister med biografi, plater og video: Peter Green, John Mayall, Eric Clapton, Jo Ann Kelly, Joanne Shaw Taylor og flere.",
      intro:
        "På sekstitallet hørte britiske tenåringer på Muddy Waters til platene var slitt, og så sendte de bluesen tilbake til Amerika med høyere volum. Alexis Korner og Cyril Davies åpnet døra, John Mayall ble læremesteren, og Peter Green spilte de tonene som fikk B.B. King til å kaldsvette. Historien stopper ikke der. Joanne Shaw Taylor, Elles Bailey og King King holder det varmt nå. Her er {n} britiske artister og band.",
    },
    en: {
      description:
        "{n} British blues artists with biographies, albums and videos: Peter Green, John Mayall, Eric Clapton, Jo Ann Kelly, Joanne Shaw Taylor and more.",
      intro:
        "In the sixties, British teenagers played their Muddy Waters records until they wore out, then sent the blues back to America with the volume up. Alexis Korner and Cyril Davies opened the door, John Mayall ran the school, and Peter Green played the notes that gave B.B. King cold sweats. The story doesn’t end there. Joanne Shaw Taylor, Elles Bailey and King King are keeping it warm now. Here are {n} British artists and bands.",
    },
    sv: {
      description:
        "{n} brittiska bluesartister med biografi, skivor och video: Peter Green, John Mayall, Eric Clapton, Joanne Shaw Taylor och fler.",
      intro:
        "På sextiotalet lyssnade brittiska tonåringar på Muddy Waters tills skivorna var utslitna, och sedan skickade de tillbaka bluesen till Amerika med högre volym. Alexis Korner och Cyril Davies öppnade dörren, John Mayall blev läromästaren, och Peter Green spelade tonerna som fick B.B. King att kallsvettas. Historien slutar inte där. Joanne Shaw Taylor, Elles Bailey och King King håller värmen nu. Här är {n} brittiska artister och band.",
    },
    de: {
      description:
        "{n} britische Bluesmusiker und Bands mit Biografie, Alben und Videos: Peter Green, John Mayall, Eric Clapton, Joanne Shaw Taylor und mehr.",
      intro:
        "In den Sechzigern hörten britische Teenager Muddy Waters, bis die Platten durch waren, und schickten den Blues dann lauter nach Amerika zurück. Alexis Korner und Cyril Davies öffneten die Tür, John Mayall wurde zum Lehrmeister, und Peter Green spielte die Töne, bei denen B.B. King der kalte Schweiß ausbrach. Damit ist die Geschichte nicht zu Ende. Joanne Shaw Taylor, Elles Bailey und King King halten das Feuer heute am Brennen. Hier sind {n} britische Musiker und Bands.",
    },
    pl: {
      description:
        "{n} brytyjskich artystów bluesowych: biografie, płyty i wideo. Peter Green, John Mayall, Eric Clapton, Joanne Shaw Taylor i inni.",
      intro:
        "W latach sześćdziesiątych brytyjskie nastolatki słuchały Muddy’ego Watersa, aż zdarły płyty, a potem odesłały bluesa do Ameryki, tylko głośniej. Alexis Korner i Cyril Davies otworzyli drzwi, John Mayall został nauczycielem, a Peter Green grał dźwięki, od których B.B. Kinga oblewał zimny pot. Na tym historia się nie kończy. Dziś ogień podtrzymują Joanne Shaw Taylor, Elles Bailey i King King. Oto {n} brytyjskich artystów i zespołów.",
    },
  },
  "italy": {
    no: {
      description:
        "{n} italienske bluesartister med biografi, plater og video: Fabio Treves, Roberto Ciotti, Linda Valori, Marco Pandolfi, Maurizio Pugno og flere.",
      intro:
        "Italiensk blues begynner gjerne med et munnspill i Milano. Der startet Fabio Treves bandet sitt i 1974, og han er en bauta i miljøet ennå. I Roma skrev Roberto Ciotti filmmusikken som ga landet en egen bluesklassiker, «No More Blue». Linda Valori har spilt inn med musikere fra Chicago og sunget for tre paver, og Frank Get finner sangene sine blant gruvearbeidere og polfarere. Her er {n} italienske artister og band.",
    },
    en: {
      description:
        "{n} Italian blues artists with biographies, albums and videos: Fabio Treves, Roberto Ciotti, Linda Valori, Marco Pandolfi and more.",
      intro:
        "The story of Italian blues often starts with a harmonica in Milan. That is where Fabio Treves formed his band in 1974, and he is still a cornerstone of the scene. In Rome, Roberto Ciotti wrote the film music that gave the country a blues classic of its own, “No More Blue”. Linda Valori has recorded with Chicago musicians and sung for three popes, and Frank Get finds his songs among miners and polar explorers. Here are {n} Italian artists and bands.",
    },
    sv: {
      description:
        "{n} italienska bluesartister med biografi, skivor och video: Fabio Treves, Roberto Ciotti, Linda Valori, Marco Pandolfi och fler.",
      intro:
        "Italiensk blues börjar gärna med ett munspel i Milano. Där startade Fabio Treves sitt band 1974, och han är en stöttepelare på scenen än i dag. I Rom skrev Roberto Ciotti filmmusiken som gav landet en egen bluesklassiker, ”No More Blue”. Linda Valori har spelat in med musiker från Chicago och sjungit för tre påvar, och Frank Get hittar sina låtar bland gruvarbetare och polarforskare. Här är {n} italienska artister och band.",
    },
    de: {
      description:
        "{n} Bluesmusiker und Bands aus Italien mit Biografie, Alben und Videos: Fabio Treves, Roberto Ciotti, Linda Valori, Marco Pandolfi und mehr.",
      intro:
        "Der italienische Blues fängt gern mit einer Harp in Mailand an. Dort gründete Fabio Treves 1974 seine Band, und bis heute ist er eine feste Größe der Szene. In Rom schrieb Roberto Ciotti die Filmmusik, die dem Land einen eigenen Bluesklassiker schenkte: „No More Blue“. Linda Valori hat mit Musikern aus Chicago aufgenommen und für drei Päpste gesungen, und Frank Get findet seine Songs bei Bergleuten und Polarforschern. Hier sind {n} Musiker und Bands aus Italien.",
    },
    pl: {
      description:
        "{n} artystów bluesowych z Włoch: biografie, płyty i wideo. Fabio Treves, Roberto Ciotti, Linda Valori, Marco Pandolfi i inni.",
      intro:
        "Włoski blues lubi zaczynać się od harmonijki w Mediolanie. To tam Fabio Treves założył w 1974 roku swój zespół i do dziś jest filarem tej sceny. W Rzymie Roberto Ciotti napisał muzykę filmową, która dała krajowi własny klasyk bluesa, „No More Blue”. Linda Valori nagrywała z muzykami z Chicago i śpiewała dla trzech papieży, a Frank Get znajduje swoje piosenki wśród górników i polarników. Oto {n} artystów i zespołów z Włoch.",
    },
  },
  "france": {
    no: {
      description:
        "{n} franske bluesartister med biografi, plater og video: Jean-Jacques Milteau, Fred Chapellier, Little Bob, Nina Attal, Malted Milk og flere.",
      intro:
        "I Frankrike har bluesen alltid hatt stil. Jean-Jacques Milteau spilte munnspill for de store visesangerne i tiår før han ble stjerne selv. Fred Chapellier fra Metz bærer arven etter Peter Green i fingrene, og fra havna i Le Havre kom Little Bob, en liten mann med en diger stemme. Malted Milk i Nantes begynte som akustisk duo og endte med blåserekke. Her er {n} franske artister og band.",
    },
    en: {
      description:
        "{n} French blues artists with biographies, albums and videos: Jean-Jacques Milteau, Fred Chapellier, Little Bob, Nina Attal and more.",
      intro:
        "In France, the blues has always had style. Jean-Jacques Milteau played harmonica for the great chanson singers for decades before he became a star himself. Fred Chapellier from Metz carries Peter Green’s legacy in his fingers, and from the docks of Le Havre came Little Bob, a small man with a huge voice. Malted Milk in Nantes began as an acoustic duo and ended up with a horn section. Here are {n} French artists and bands.",
    },
    sv: {
      description:
        "{n} franska bluesartister med biografi, skivor och video: Jean-Jacques Milteau, Fred Chapellier, Little Bob, Nina Attal och fler.",
      intro:
        "I Frankrike har bluesen alltid haft stil. Jean-Jacques Milteau spelade munspel åt de stora vissångarna i årtionden innan han själv blev en stjärna. Fred Chapellier från Metz bär arvet efter Peter Green i fingrarna, och från hamnen i Le Havre kom Little Bob, en liten man med en väldig röst. Malted Milk i Nantes började som akustisk duo och slutade med blåssektion. Här är {n} franska artister och band.",
    },
    de: {
      description:
        "{n} Bluesmusiker und Bands aus Frankreich mit Biografie, Alben und Videos: Jean-Jacques Milteau, Fred Chapellier, Little Bob und mehr.",
      intro:
        "In Frankreich hatte der Blues schon immer Stil. Jean-Jacques Milteau spielte jahrzehntelang Harp für die großen Chansonsänger, bevor er selbst zum Star wurde. Fred Chapellier aus Metz trägt das Erbe von Peter Green in den Fingern, und aus dem Hafen von Le Havre kam Little Bob, ein kleiner Mann mit einer riesigen Stimme. Malted Milk aus Nantes fingen als akustisches Duo an und landeten bei einer Bläsersektion. Hier sind {n} Musiker und Bands aus Frankreich.",
    },
    pl: {
      description:
        "{n} artystów bluesowych z Francji: biografie, płyty i wideo. Jean-Jacques Milteau, Fred Chapellier, Little Bob, Nina Attal i inni.",
      intro:
        "We Francji blues zawsze miał styl. Jean-Jacques Milteau przez dziesięciolecia grał na harmonijce u wielkich pieśniarzy, zanim sam został gwiazdą. Fred Chapellier z Metzu ma w palcach dziedzictwo Petera Greena, a z portu w Hawrze wyszedł Little Bob, mały człowiek o ogromnym głosie. Malted Milk z Nantes zaczynali jako duet akustyczny, a skończyli z sekcją dętą. Oto {n} artystów i zespołów z Francji.",
    },
  },
};
