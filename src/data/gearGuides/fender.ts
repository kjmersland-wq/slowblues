import type { GearGuideTexts } from "./types";

const guide: GearGuideTexts = {
  en: {
    seoTitle: "Leo Fender and the Best Fender Guitars for Blues",
    description: "The radio repairman who gave the blues its bite, and a buyer's guide: Telecaster or Stratocaster, Squier or Fender, and amp settings for blues.",
    products: [
      { id: "squier-cv60-strat", bestFor: "A first real Stratocaster", specs: "Three single coils, tremolo, laurel fingerboard" },
      { id: "squier-cv60-custom-tele", bestFor: "Telecaster bite on a sensible budget", specs: "Two single coils, bound body, laurel fingerboard" },
      { id: "fender-player-ii-tele", bestFor: "One guitar for home, rehearsal and stage", specs: "Two single coils, rosewood fingerboard, rolled edges" },
      { id: "fender-blues-junior", bestFor: "Small clubs, with no more knobs than you need", specs: "15 W tube combo, 12-inch speaker, spring reverb" },
    ],
    heading: "Buyer's guide: how to choose a Fender for blues",
    parts: [
      { heading: "Telecaster or Stratocaster for blues?", blocks: [
        ["**Telecaster:** two pickups, one switch, fixed bridge. It is direct and a little rude. Think of [Albert Collins](artist:albert-collins).", "**Stratocaster:** three pickups, softer edges against your ribs, and an arm to shake the note with. Think of [Buddy Guy](artist:buddy-guy) and [Stevie Ray Vaughan](artist:stevie-ray-vaughan)."],
        "Try both if you can, unplugged first. We go deeper in [Telecaster vs Stratocaster for blues](/learn/instruments/telecaster-vs-stratocaster-for-blues).",
      ] },
      { heading: "Squier or Fender: is the difference worth it?", blocks: [
        "Squier is Fender's own second brand. A Squier Classic Vibe with a good setup will take you a very long way. With a Fender you mostly pay for finer fretwork, better hardware and a guitar that is easier to sell on.",
        "If the money only stretches to one thing, buy the Squier and spend what is left on a setup and an amp you like.",
      ] },
      { heading: "Classic blues amp settings for a Fender guitar", blocks: [
        ["**Clean with a bite:** treble 6, middle 5, bass 4, a touch of reverb. Bridge pickup, tone rolled back a little.", "**On the edge:** turn the amp up until it cracks when you dig in, then use the volume on the guitar to clean up.", "**Slow and round:** neck pickup, treble 4, and play softer than you think."],
        "Every amp and room is different, so treat the numbers as a place to begin.",
      ] },
    ],
    faq: [
      { q: "Which Fender guitar is best for blues?", a: "There are two right answers. The Stratocaster gives you more sounds and a softer feel, the Telecaster is simpler and more direct. Pick the one you want to lift off the wall." },
      { q: "Is a Squier good enough for blues?", a: "Yes. A Classic Vibe that is set up well plays and sounds good enough for the stage. The setup matters more than the name on the headstock." },
      { q: "Which pickup should I use for slow blues?", a: "Start with the neck pickup. It is rounder and sings longer. Go to the bridge when you want the note to sting." },
    ],
  },
  no: {
    seoTitle: "Leo Fender og de beste Fender-gitarene til blues",
    description: "Radioreparatøren som ga bluesen bitt, og en kjøpsguide: Telecaster eller Stratocaster, Squier eller Fender, og forsterkerinnstillinger til blues.",
    products: [
      { id: "squier-cv60-strat", bestFor: "Din første ordentlige Stratocaster", specs: "Tre single coils, tremolo, gripebrett i laurbær" },
      { id: "squier-cv60-custom-tele", bestFor: "Telecaster-bitt på et fornuftig budsjett", specs: "To single coils, kantlist på kroppen, gripebrett i laurbær" },
      { id: "fender-player-ii-tele", bestFor: "Én gitar til stua, øvingsrommet og scenen", specs: "To single coils, gripebrett i palisander, avrundede kanter" },
      { id: "fender-blues-junior", bestFor: "Små klubber, uten flere knotter enn du trenger", specs: "15 W rørcombo, 12-tommers høyttaler, fjærklang" },
    ],
    heading: "Kjøpsguide: slik velger du Fender til blues",
    parts: [
      { heading: "Telecaster eller Stratocaster til blues?", blocks: [
        ["**Telecaster:** to mikrofoner, én bryter, fast stol. Den er direkte og litt frekk. Tenk på [Albert Collins](artist:albert-collins).", "**Stratocaster:** tre mikrofoner, mykere kanter mot ribbeina og en arm til å riste tonen med. Tenk på [Buddy Guy](artist:buddy-guy) og [Stevie Ray Vaughan](artist:stevie-ray-vaughan)."],
        "Prøv begge om du kan, og først uten forsterker. Vi går dypere i [Telecaster eller Stratocaster til blues](/learn/instruments/telecaster-vs-stratocaster-for-blues).",
      ] },
      { heading: "Squier eller Fender: er forskjellen verdt det?", blocks: [
        "Squier er Fenders eget andremerke. En Squier Classic Vibe som er godt justert, tar deg veldig langt. Med en Fender betaler du mest for finere båndarbeid, bedre deler og en gitar som er lettere å selge videre.",
        "Strekker pengene bare til én ting, så kjøp Squieren og bruk resten på en justering og en forsterker du liker.",
      ] },
      { heading: "Klassiske forsterkerinnstillinger til blues med Fender", blocks: [
        ["**Rent med bitt:** diskant 6, mellomtone 5, bass 4 og en anelse klang. Stolmikrofonen, med tonekontrollen skrudd litt ned.", "**På kanten:** skru opp til den sprekker når du tar i, og rens opp med volumet på gitaren.", "**Sakte og rundt:** halsmikrofonen, diskant 4, og spill mykere enn du tror."],
        "Alle forsterkere og rom er ulike, så se på tallene som et sted å begynne.",
      ] },
    ],
    faq: [
      { q: "Hvilken Fender-gitar er best til blues?", a: "Det finnes to riktige svar. Stratocasteren gir flere lyder og en mykere følelse, Telecasteren er enklere og mer direkte. Velg den du får lyst til å ta ned fra veggen." },
      { q: "Er en Squier god nok til blues?", a: "Ja. En Classic Vibe som er godt justert, spiller og låter godt nok for scenen. Justeringen betyr mer enn navnet på hodet." },
      { q: "Hvilken mikrofon skal jeg bruke til langsom blues?", a: "Begynn med halsmikrofonen. Den er rundere og synger lenger. Gå til stolmikrofonen når tonen skal svi." },
    ],
  },
  sv: {
    seoTitle: "Leo Fender och de bästa Fender-gitarrerna för blues",
    description: "Radioreparatören som gav bluesen bett, och en köpguide: Telecaster eller Stratocaster, Squier eller Fender, och förstärkarinställningar för blues.",
    products: [
      { id: "squier-cv60-strat", bestFor: "Din första riktiga Stratocaster", specs: "Tre single coils, svaj, greppbräda i lager" },
      { id: "squier-cv60-custom-tele", bestFor: "Telecaster-bett på en rimlig budget", specs: "Två single coils, kantlist på kroppen, greppbräda i lager" },
      { id: "fender-player-ii-tele", bestFor: "En gitarr till hemmet, replokalen och scenen", specs: "Två single coils, greppbräda i jakaranda, rundade kanter" },
      { id: "fender-blues-junior", bestFor: "Små klubbar, utan fler rattar än du behöver", specs: "15 W rörcombo, 12-tumshögtalare, fjäderreverb" },
    ],
    heading: "Köpguide: så väljer du Fender till blues",
    parts: [
      { heading: "Telecaster eller Stratocaster till blues?", blocks: [
        ["**Telecaster:** två mickar, en omkopplare, fast stall. Den är rak och lite kaxig. Tänk på [Albert Collins](artist:albert-collins).", "**Stratocaster:** tre mickar, mjukare kanter mot revbenen och en arm att skaka tonen med. Tänk på [Buddy Guy](artist:buddy-guy) och [Stevie Ray Vaughan](artist:stevie-ray-vaughan)."],
        "Prova båda om du kan, och först utan förstärkare. Vi går djupare i [Telecaster eller Stratocaster till blues](/learn/instruments/telecaster-vs-stratocaster-for-blues).",
      ] },
      { heading: "Squier eller Fender: är skillnaden värd det?", blocks: [
        "Squier är Fenders eget andramärke. En Squier Classic Vibe som är väl justerad tar dig väldigt långt. Med en Fender betalar du mest för finare bandarbete, bättre delar och en gitarr som är lättare att sälja vidare.",
        "Räcker pengarna bara till en sak, köp Squiern och lägg resten på en justering och en förstärkare du gillar.",
      ] },
      { heading: "Klassiska förstärkarinställningar för blues med Fender", blocks: [
        ["**Rent med bett:** diskant 6, mellanregister 5, bas 4 och en aning reverb. Stallmicken, med tonkontrollen lite neddragen.", "**På gränsen:** vrid upp tills den spricker när du tar i, och rensa upp med volymen på gitarren.", "**Långsamt och runt:** halsmicken, diskant 4, och spela mjukare än du tror."],
        "Alla förstärkare och rum är olika, så se siffrorna som ett ställe att börja.",
      ] },
    ],
    faq: [
      { q: "Vilken Fender-gitarr är bäst för blues?", a: "Det finns två rätta svar. Stratocastern ger fler ljud och en mjukare känsla, Telecastern är enklare och rakare. Välj den du får lust att ta ner från väggen." },
      { q: "Duger en Squier till blues?", a: "Ja. En väl justerad Classic Vibe spelar och låter tillräckligt bra för scenen. Justeringen betyder mer än namnet på huvudet." },
      { q: "Vilken mick ska jag använda till långsam blues?", a: "Börja med halsmicken. Den är rundare och sjunger längre. Gå till stallmicken när tonen ska svida." },
    ],
  },
  de: {
    seoTitle: "Leo Fender und die besten Fender-Gitarren für Blues",
    description: "Der Radiotechniker, der dem Blues Biss gab, und eine Kaufberatung: Telecaster oder Stratocaster, Squier oder Fender und Amp-Einstellungen für Blues.",
    products: [
      { id: "squier-cv60-strat", bestFor: "Die erste richtige Stratocaster", specs: "Drei Single Coils, Tremolo, Lorbeergriffbrett" },
      { id: "squier-cv60-custom-tele", bestFor: "Telecaster-Biss mit vernünftigem Budget", specs: "Zwei Single Coils, eingefasster Korpus, Lorbeergriffbrett" },
      { id: "fender-player-ii-tele", bestFor: "Eine Gitarre für Wohnzimmer, Proberaum und Bühne", specs: "Zwei Single Coils, Palisandergriffbrett, abgerundete Kanten" },
      { id: "fender-blues-junior", bestFor: "Kleine Clubs, ohne überflüssige Regler", specs: "Röhrencombo mit 15 W, 12-Zoll-Lautsprecher, Federhall" },
    ],
    heading: "Kaufberatung: So findest du die richtige Fender für Blues",
    parts: [
      { heading: "Telecaster oder Stratocaster für Blues?", blocks: [
        ["**Telecaster:** zwei Tonabnehmer, ein Schalter, feste Brücke. Direkt und ein bisschen frech. Denk an [Albert Collins](artist:albert-collins).", "**Stratocaster:** drei Tonabnehmer, weichere Kanten an den Rippen und ein Hebel, um den Ton zu schütteln. Denk an [Buddy Guy](artist:buddy-guy) und [Stevie Ray Vaughan](artist:stevie-ray-vaughan)."],
        "Probier beide, wenn du kannst, und zwar erst einmal ohne Verstärker. Mehr dazu in [Telecaster oder Stratocaster für Blues](/learn/instruments/telecaster-vs-stratocaster-for-blues).",
      ] },
      { heading: "Squier oder Fender: Lohnt sich der Unterschied?", blocks: [
        "Squier ist Fenders eigene Zweitmarke. Mit einer gut eingestellten Squier Classic Vibe kommst du sehr weit. Bei einer Fender zahlst du vor allem für sauberere Bünde, bessere Teile und eine Gitarre, die sich leichter weiterverkauft.",
        "Reicht das Geld nur für eins, kauf die Squier und steck den Rest in eine Einstellung und einen Verstärker, den du magst.",
      ] },
      { heading: "Klassische Amp-Einstellungen für Blues mit einer Fender", blocks: [
        ["**Clean mit Biss:** Höhen 6, Mitten 5, Bass 4 und ein Hauch Hall. Stegtonabnehmer, Tonregler etwas zurückgedreht.", "**An der Kante:** Dreh auf, bis der Amp beim festen Anschlag bricht, und mach mit dem Volume-Regler der Gitarre wieder sauber.", "**Langsam und rund:** Halstonabnehmer, Höhen 4, und spiel leiser, als du denkst."],
        "Jeder Amp und jeder Raum ist anders. Nimm die Zahlen als Startpunkt.",
      ] },
    ],
    faq: [
      { q: "Welche Fender-Gitarre ist die beste für Blues?", a: "Es gibt zwei richtige Antworten. Die Stratocaster hat mehr Klänge und fühlt sich weicher an, die Telecaster ist einfacher und direkter. Nimm die, die du von der Wand holen willst." },
      { q: "Ist eine Squier gut genug für Blues?", a: "Ja. Eine gut eingestellte Classic Vibe spielt und klingt gut genug für die Bühne. Die Einstellung zählt mehr als der Name auf der Kopfplatte." },
      { q: "Welchen Tonabnehmer nehme ich für langsamen Blues?", a: "Fang mit dem Halstonabnehmer an. Er ist runder und singt länger. Zum Steg gehst du, wenn der Ton stechen soll." },
    ],
  },
  pl: {
    seoTitle: "Leo Fender i najlepsze gitary Fender do bluesa",
    description: "Radiowiec, który dał bluesowi pazur, i poradnik zakupowy: Telecaster czy Stratocaster, Squier czy Fender oraz ustawienia wzmacniacza do bluesa.",
    products: [
      { id: "squier-cv60-strat", bestFor: "Pierwszy porządny Stratocaster", specs: "Trzy single, tremolo, podstrunnica z lauru" },
      { id: "squier-cv60-custom-tele", bestFor: "Pazur Telecastera przy rozsądnym budżecie", specs: "Dwa single, korpus z bindingiem, podstrunnica z lauru" },
      { id: "fender-player-ii-tele", bestFor: "Jedna gitara do domu, na próby i na scenę", specs: "Dwa single, podstrunnica z palisandru, zaokrąglone krawędzie" },
      { id: "fender-blues-junior", bestFor: "Małe kluby, bez zbędnych gałek", specs: "Lampowe combo 15 W, głośnik 12 cali, pogłos sprężynowy" },
    ],
    heading: "Poradnik zakupowy: jak wybrać Fendera do bluesa",
    parts: [
      { heading: "Telecaster czy Stratocaster do bluesa?", blocks: [
        ["**Telecaster:** dwa przetworniki, jeden przełącznik, stały mostek. Bezpośredni i trochę bezczelny. Pomyśl o [Albercie Collinsie](artist:albert-collins).", "**Stratocaster:** trzy przetworniki, łagodniejsze krawędzie przy żebrach i ramię, którym rozkołyszesz dźwięk. Pomyśl o [Buddym Guyu](artist:buddy-guy) i [Steviem Rayu Vaughanie](artist:stevie-ray-vaughan)."],
        "Jeśli możesz, weź do ręki obie, najpierw bez wzmacniacza. Więcej w tekście [Telecaster czy Stratocaster do bluesa](/learn/instruments/telecaster-vs-stratocaster-for-blues).",
      ] },
      { heading: "Squier czy Fender: czy różnica jest tego warta?", blocks: [
        "Squier to druga marka samego Fendera. Dobrze wyregulowany Squier Classic Vibe zaprowadzi cię bardzo daleko. W Fenderze płacisz głównie za staranniejsze progi, lepszy osprzęt i gitarę, którą łatwiej potem sprzedać.",
        "Jeśli pieniędzy starcza na jedno, kup Squiera, a resztę wydaj na regulację i wzmacniacz, który lubisz.",
      ] },
      { heading: "Klasyczne ustawienia wzmacniacza do bluesa z Fenderem", blocks: [
        ["**Czysto z pazurem:** góra 6, środek 5, dół 4 i odrobina pogłosu. Przetwornik przy mostku, gałka tonu lekko skręcona.", "**Na krawędzi:** podkręć, aż wzmacniacz zacznie pękać przy mocniejszym ataku, i czyść dźwięk głośnością w gitarze.", "**Wolno i okrągło:** przetwornik przy gryfie, góra 4, i graj delikatniej, niż ci się wydaje."],
        "Każdy wzmacniacz i każdy pokój jest inny, więc traktuj te liczby jako punkt startu.",
      ] },
    ],
    faq: [
      { q: "Która gitara Fender jest najlepsza do bluesa?", a: "Są dwie dobre odpowiedzi. Stratocaster daje więcej brzmień i jest łagodniejszy w dotyku, Telecaster jest prostszy i bardziej bezpośredni. Weź tę, którą chce ci się zdejmować ze ściany." },
      { q: "Czy Squier wystarczy do bluesa?", a: "Tak. Dobrze wyregulowany Classic Vibe gra i brzmi wystarczająco dobrze na scenę. Regulacja znaczy więcej niż nazwa na główce." },
      { q: "Którego przetwornika używać do wolnego bluesa?", a: "Zacznij od tego przy gryfie. Jest okrąglejszy i dłużej śpiewa. Przejdź na mostek, kiedy dźwięk ma zapiec." },
    ],
  },
};

export default guide;
