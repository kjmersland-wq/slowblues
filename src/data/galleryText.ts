import type { ArtistLocale } from "@/lib/locale";

type Text = Record<ArtistLocale, string>;

/** Captions for GALLERY_EXTRAS (a generated file in English), keyed by the photo's number at Pexels. */
const CAPTIONS: Record<string, Omit<Text, "en">> = {
  "34679991": { no: "Butikken «Chicago» lyser opp gata i Tokyo", sv: "Butiken ”Chicago” lyser upp gatan i Tokyo", de: "Der Laden „Chicago“ leuchtet nachts in Tokio", pl: "Sklep „Chicago” świeci nocą na ulicy w Tokio" },
  "13637680": { no: "Skiltet på Chicago Theatre, midt i byen", sv: "Skylten på Chicago Theatre, mitt i stan", de: "Das Schild des Chicago Theatre, mitten in der Stadt", pl: "Neon Chicago Theatre w środku miasta" },
  "9419381": { no: "Jazzklubb i halvmørket, med røyk i lufta og folk på scenen", sv: "Jazzklubb i halvmörker, med rök i luften och folk på scenen", de: "Jazzclub im Halbdunkel, Rauch in der Luft, Musiker auf der Bühne", pl: "Klub jazzowy w półmroku, dym w powietrzu i muzycy na scenie" },
  "9008844": { no: "En sanger gir alt, med en gammel mikrofon i hånda", sv: "En sångare ger allt, med en gammal mikrofon i handen", de: "Ein Sänger gibt alles, ein altes Mikrofon in der Hand", pl: "Wokalista daje z siebie wszystko, ze starym mikrofonem w dłoni" },
  "8043766": { no: "En sanger og en gammel mikrofon, og alle følelsene utenpå", sv: "En sångare och en gammal mikrofon, med alla känslor utanpå", de: "Ein Sänger, ein altes Mikrofon und alle Gefühle nach außen", pl: "Wokalista, stary mikrofon i wszystkie uczucia na wierzchu" },
  "16951967": { no: "Chicago Theatre og byen som aldri holder kjeft", sv: "Chicago Theatre och staden som aldrig tystnar", de: "Das Chicago Theatre und die Stadt, die nie still ist", pl: "Chicago Theatre i miasto, które nigdy nie milknie" },
  "14635970": { no: "Branntrapp på murvegg i Chicago, i svart-hvitt", sv: "Brandtrappa på en tegelvägg i Chicago, i svartvitt", de: "Feuertreppe an einer Backsteinwand in Chicago, in Schwarz-Weiß", pl: "Schody pożarowe na ceglanej ścianie w Chicago, w czerni i bieli" },
  "8043753": { no: "Sanger med hatt i blått scenelys", sv: "Sångare i hatt i blått scenljus", de: "Sänger mit Hut im blauen Bühnenlicht", pl: "Śpiew w kapeluszu, w niebieskim świetle sceny" },
  "3755771": { no: "Elgitar mot mørk bakgrunn", sv: "Elgitarr mot mörk bakgrund", de: "E-Gitarre vor dunklem Hintergrund", pl: "Gitara elektryczna na ciemnym tle" },
  "12061203": { no: "Tett på strengene og kroppen på en elgitar", sv: "Nära strängarna och kroppen på en elgitarr", de: "Ganz nah an Saiten und Korpus einer E-Gitarre", pl: "Z bliska: struny i korpus gitary elektrycznej" },
  "9516822": { no: "Hodet på en elgitar, med strenger og stemmeskruer", sv: "Huvudet på en elgitarr, med strängar och stämskruvar", de: "Die Kopfplatte einer E-Gitarre mit Saiten und Mechaniken", pl: "Główka gitary elektrycznej, struny i klucze" },
  "30888306": { no: "En kremhvit Stratocaster på nært hold", sv: "En gräddvit Stratocaster på nära håll", de: "Eine cremefarbene Stratocaster aus der Nähe", pl: "Kremowy Stratocaster z bliska" },
  "1589280": { no: "En klassisk elgitar hviler i kassa", sv: "En klassisk elgitarr vilar i fodralet", de: "Eine klassische E-Gitarre ruht im Koffer", pl: "Klasyczna gitara elektryczna odpoczywa w futerale" },
  "1047796": { no: "Kveldssol på stolen til en elgitar", sv: "Kvällssol på stallet till en elgitarr", de: "Abendsonne auf dem Steg einer E-Gitarre", pl: "Wieczorne słońce na mostku gitary elektrycznej" },
  "2417730": { no: "Crowdsurfing og full fest foran scenen", sv: "Crowdsurfing och full fest framför scenen", de: "Crowdsurfing und volle Party vor der Bühne", pl: "Crowdsurfing i zabawa na całego pod sceną" },
  "1755087": { no: "Nattkonsert i Helsinki, med publikum i lyset fra scenen", sv: "Nattkonsert i Helsingfors, med publiken i scenljuset", de: "Nachtkonzert in Helsinki, das Publikum im Bühnenlicht", pl: "Nocny koncert w Helsinkach, publiczność w świetle sceny" },
  "32802231": { no: "Utendørsfestival med telt og blå himmel", sv: "Utomhusfestival med tält och blå himmel", de: "Open-Air-Festival mit Zelten und blauem Himmel", pl: "Festiwal pod gołym niebem, namioty i błękit" },
  "14364672": { no: "Trompetist midt i låten", sv: "Trumpetare mitt i låten", de: "Trompeter mitten im Stück", pl: "Trębacz w środku utworu" },
  "4218027": { no: "Scenelys, band og et stort publikum", sv: "Scenljus, band och en stor publik", de: "Bühnenlicht, Band und ein großes Publikum", pl: "Światła sceny, zespół i wielka publiczność" },
  "33694616": { no: "Gitarist på scenen, sett på nært hold", sv: "Gitarrist på scenen, på nära håll", de: "Gitarristin auf der Bühne, ganz nah", pl: "Gitarzystka na scenie, z bliska" },
};

export const galleryCaption = (photo: { src: string; caption: string }, lang: ArtistLocale): string =>
  lang === "en" ? photo.caption : (CAPTIONS[/photos\/(\d+)\//.exec(photo.src)?.[1] ?? ""]?.[lang] ?? photo.caption);

export const GALLERY_SECTION_TEXT: Record<string, { title: Text; lead: Text }> = {
  "electric-era": {
    title: { no: "Den elektriske tida", en: "The Electric Era", sv: "Den elektriska eran", de: "Die elektrische Zeit", pl: "Epoka prądu" },
    lead: { no: "Fra juke joints i Chicago til scener med strøm. Lyden som snudde alt.", en: "From Chicago juke joints to amplified stages — the sound that changed everything.", sv: "Från juke joints i Chicago till scener med ström. Ljudet som vände på allt.", de: "Von den Juke Joints in Chicago zu Bühnen mit Strom. Der Sound, der alles veränderte.", pl: "Od juke jointów w Chicago po sceny pod prądem. Dźwięk, który zmienił wszystko." },
  },
  "guitars-and-gear": {
    title: { no: "Bluesgitarer og utstyr", en: "Blues Guitars & Gear", sv: "Bluesgitarrer och utrustning", de: "Bluesgitarren und Equipment", pl: "Gitary bluesowe i sprzęt" },
    lead: { no: "Instrumentene som ga bluesen stemme.", en: "The instruments that gave the blues its voice.", sv: "Instrumenten som gav bluesen en röst.", de: "Die Instrumente, die dem Blues eine Stimme gaben.", pl: "Instrumenty, które dały bluesowi głos." },
  },
  "nordic-blues": {
    title: { no: "Nordisk blues", en: "Nordic Blues", sv: "Nordisk blues", de: "Blues aus dem Norden", pl: "Nordycki blues" },
    lead: { no: "Det skandinaviske miljøet: festivaler, klubber og lyden av lange vintre.", en: "The Scandinavian scene — festivals, clubs, and the long winter sound.", sv: "Den skandinaviska scenen: festivaler, klubbar och ljudet av långa vintrar.", de: "Die skandinavische Szene: Festivals, Clubs und der Klang langer Winter.", pl: "Skandynawska scena: festiwale, kluby i dźwięk długich zim." },
  },
};

/** The Library of Congress photos in galleryImages.ts. */
export const FIELD_PHOTO_TEXT: Record<string, { title: Text; year: Text }> = {
  "juke-joint-belle-glade": { title: { no: "Sesongarbeidere på en juke joint", en: "Migratory Laborers at a Juke Joint", sv: "Säsongsarbetare på en juke joint", de: "Wanderarbeiter in einem Juke Joint", pl: "Robotnicy sezonowi w juke joincie" }, year: { no: "februar 1941", en: "February 1941", sv: "februari 1941", de: "Februar 1941", pl: "luty 1941" } },
  "crossroads-melrose": { title: { no: "Butikk, bar og juke joint ved veikrysset", en: "Crossroads Store, Bar and Juke Joint", sv: "Butik, bar och juke joint vid vägkorsningen", de: "Laden, Bar und Juke Joint an der Kreuzung", pl: "Sklep, bar i juke joint na rozstajach" }, year: { no: "juni 1940", en: "June 1940", sv: "juni 1940", de: "Juni 1940", pl: "czerwiec 1940" } },
  "sharecropper-cabin": { title: { no: "Hytta til en svart leilending", en: "African American Sharecropper's Cabin", sv: "En svart arrendators stuga", de: "Hütte eines schwarzen Kleinpächters", pl: "Chata czarnego dzierżawcy" }, year: { no: "sommeren 1936", en: "Summer 1936", sv: "sommaren 1936", de: "Sommer 1936", pl: "lato 1936" } },
  "cotton-picking": { title: { no: "Bomullsplukkere på åkeren", en: "Cotton Pickers in the Field", sv: "Bomullsplockare på fältet", de: "Baumwollpflücker auf dem Feld", pl: "Zbieracze bawełny na polu" }, year: { no: "1907", en: "1907", sv: "1907", de: "1907", pl: "1907" } },
};
