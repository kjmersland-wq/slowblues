import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import { useI18n, tr } from "@/i18n";
import { IMG } from "@/data/images";
import { ExternalLink, Youtube } from "lucide-react";

export const Route = createFileRoute("/listen")({
  component: ListenPage,
  head: () => ({ meta: [
    { title: "Listen — Essential Blues Recordings | SlowBlues" },
    { name: "description", content: "Playlists for every mood — classic cuts and new favourites, curated by SlowBlues." },
    { property: "og:title", content: "Listen — Essential Blues Recordings | SlowBlues" },
    { property: "og:image", content: IMG.vinyl },
    { property: "og:url", content: "https://www.slow-blues.com/listen" },
  ], links: [{ rel: "canonical", href: "https://www.slow-blues.com/listen" }] }),
});

const PLAYLISTS = [
  { title: { no: "Grunnsteinene fra Delta", en: "Delta Essentials", sv: "Grundstenarna från Delta", de: "Delta-Grundstock", pl: "Fundamenty Delty" }, desc: { no: "30 akustiske låter fra Patton til Johnson.", en: "30 acoustic cuts from Patton to Johnson.", sv: "30 akustiska låtar från Patton till Johnson.", de: "30 akustische Stücke von Patton bis Johnson.", pl: "30 akustycznych numerów od Pattona do Johnsona." }, youtube: "https://www.youtube.com/results?search_query=delta+blues+essentials+playlist" },
  { title: { no: "Chess Records: gullårene", en: "Chess Records: The Golden Years", sv: "Chess Records: guldåren", de: "Chess Records: die goldenen Jahre", pl: "Chess Records: złote lata" }, desc: { no: "Muddy, Wolf, Walter, Sonny Boy, Etta.", en: "Muddy, Wolf, Walter, Sonny Boy, Etta.", sv: "Muddy, Wolf, Walter, Sonny Boy, Etta.", de: "Muddy, Wolf, Walter, Sonny Boy, Etta.", pl: "Muddy, Wolf, Walter, Sonny Boy, Etta." }, youtube: "https://www.youtube.com/results?search_query=chess+records+blues+golden+years+playlist" },
  { title: { no: "Den britiske bluesbølgen", en: "British Blues Boom", sv: "Den brittiska bluesvågen", de: "British Blues Boom", pl: "Brytyjski boom bluesowy" }, desc: { no: "Mayall, Cream, Stones, Zeppelin: svaret fra den andre siden av Atlanteren.", en: "Mayall, Cream, Stones, Zeppelin — the response from across the Atlantic.", sv: "Mayall, Cream, Stones, Zeppelin: svaret från andra sidan Atlanten.", de: "Mayall, Cream, Stones, Zeppelin: die Antwort von der anderen Seite des Atlantiks.", pl: "Mayall, Cream, Stones, Zeppelin: odpowiedź z drugiego brzegu Atlantyku." }, youtube: "https://www.youtube.com/results?search_query=british+blues+boom+playlist" },
  { title: { no: "Nye stemmer", en: "Modern Voices", sv: "Nya röster", de: "Stimmen von heute", pl: "Dzisiejsze głosy" }, desc: { no: "Gary Clark Jr., Larkin Poe, Kingfish, Joanne Shaw Taylor.", en: "Gary Clark Jr., Larkin Poe, Kingfish, Joanne Shaw Taylor.", sv: "Gary Clark Jr., Larkin Poe, Kingfish, Joanne Shaw Taylor.", de: "Gary Clark Jr., Larkin Poe, Kingfish, Joanne Shaw Taylor.", pl: "Gary Clark Jr., Larkin Poe, Kingfish, Joanne Shaw Taylor." }, youtube: "https://www.youtube.com/results?search_query=modern+blues+Gary+Clark+Jr+Larkin+Poe+Kingfish+Joanne+Shaw+Taylor" },
  { title: { no: "Slow blues etter midnatt", en: "Slow Blues After Midnight", sv: "Slow blues efter midnatt", de: "Slow Blues nach Mitternacht", pl: "Slow blues po północy" }, desc: { no: "Seint på natta, lavt på volumet, dypt i stemningen.", en: "Late-night, low-volume, deep mood.", sv: "Sent på natten, låg volym, djup stämning.", de: "Spät in der Nacht, leise gedreht, tief in der Stimmung.", pl: "Późna noc, cicho grający głośnik, głęboki nastrój." }, youtube: "https://www.youtube.com/results?search_query=slow+blues+late+night+playlist" },
  { title: { no: "Norsk blues", en: "Norwegian Blues", sv: "Norsk blues", de: "Blues aus Norwegen", pl: "Blues z Norwegii" }, desc: { no: "Notodden, Mandal og alt det norske blueslandskapet.", en: "Notodden, Mandal and the whole Norwegian blues landscape.", sv: "Notodden, Mandal och hela det norska blueslandskapet.", de: "Notodden, Mandal und die ganze norwegische Blueslandschaft.", pl: "Notodden, Mandal i cała norweska scena bluesowa." }, youtube: "https://www.youtube.com/results?search_query=norwegian+blues+Notodden+Mandal" },
];

const ESSENTIAL_ALBUMS = [
  { artist: "Robert Johnson", album: "King of the Delta Blues Singers (1961)", note: { no: "Samleplata som satte alt i gang på nytt.", en: "The compilation that started it all over again.", sv: "Samlingsskivan som satte igång allt på nytt.", de: "Die Zusammenstellung, mit der alles noch einmal anfing.", pl: "Składanka, od której wszystko zaczęło się od nowa." } },
  { artist: "Muddy Waters", album: "Hard Again (1977)", note: { no: "Et mesterverk seint i karrieren, produsert av Johnny Winter.", en: "Late-career masterpiece produced by Johnny Winter.", sv: "Ett sent mästerverk, producerat av Johnny Winter.", de: "Ein spätes Meisterwerk, produziert von Johnny Winter.", pl: "Późne arcydzieło, wyprodukował Johnny Winter." } },
  { artist: "B.B. King", album: "Live at the Regal (1965)", note: { no: "Ofte kalt tidenes beste liveplate i bluesen.", en: "Often called the greatest live blues album ever recorded.", sv: "Kallas ofta tidernas bästa liveskiva i bluesen.", de: "Gilt vielen als das beste Live-Album, das der Blues je hatte.", pl: "Dla wielu najlepsza płyta koncertowa w historii bluesa." } },
  { artist: "Howlin' Wolf", album: "Moanin' in the Moonlight (1959)", note: { no: "Smokestack Lightnin' og Evil, to Chess-spor som sier alt.", en: "Smokestack Lightnin' and Evil — two definitive Chess sides.", sv: "Smokestack Lightnin' och Evil, två Chess-spår som säger allt.", de: "Smokestack Lightnin' und Evil, zwei Chess-Aufnahmen, die alles sagen.", pl: "Smokestack Lightnin' i Evil, dwa nagrania z Chess, które mówią wszystko." } },
  { artist: "John Lee Hooker", album: "The Healer (1989)", note: { no: "Comebacket som ga en ny generasjon Hooker.", en: "Comeback that brought Hooker to a new generation.", sv: "Comebacken som gav en ny generation Hooker.", de: "Das Comeback, das Hooker zu einer neuen Generation brachte.", pl: "Powrót, dzięki któremu Hookera odkryło nowe pokolenie." } },
  { artist: "Stevie Ray Vaughan", album: "Texas Flood (1983)", note: { no: "Plata som alene fikk fart på bluesrocken igjen.", en: "The album that single-handedly restarted the blues-rock revival.", sv: "Skivan som på egen hand väckte bluesrocken till liv igen.", de: "Das Album, das den Bluesrock im Alleingang wieder zum Leben erweckte.", pl: "Płyta, która w pojedynkę przywróciła blues rock do życia." } },
];

// Opens YouTube's results for the album itself ("artist + title + full album"), the same way the
// playlist cards above link out. Swap in a direct album-playlist URL per entry when one is verified.
function albumYoutubeUrl(artist: string, album: string): string {
  const title = album.replace(/\s*\(\d{4}\)\s*$/, "");
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${artist} ${title} full album`)}`;
}

function ListenPage() {
  const { t, lang } = useI18n();
  return (
    <PageShell>
      <PageHero eyebrow={t.pages.listen.eyebrow} title={t.pages.listen.title} lead={t.pages.listen.lead} img={IMG.vinyl} />
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="font-display text-3xl mb-6">{tr(lang, { no: "Kuraterte spillelister", en: "Curated playlists", sv: "Utvalda spellistor", de: "Kuratierte Playlists", pl: "Wyselekcjonowane playlisty" })}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {PLAYLISTS.map((p) => (
            <a key={p.youtube} href={p.youtube} target="_blank" rel="noopener noreferrer" className="group bg-card/60 border border-border rounded-lg p-6 hover:border-gold/60 transition">
              <div className="size-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mb-4 group-hover:bg-gold/20"><Youtube className="size-5 text-gold" /></div>
              <h3 className="font-display text-xl mb-2">{p.title[lang]}</h3>
              <p className="text-sm text-muted-foreground mb-3">{p.desc[lang]}</p>
              <div className="text-xs text-gold inline-flex items-center gap-1">{t.common.listenNow} <ExternalLink className="size-3" /></div>
            </a>
          ))}
        </div>

        <h2 className="font-display text-3xl mb-6">{tr(lang, { no: "Uunnværlige album", en: "Essential albums", sv: "Oumbärliga album", de: "Unverzichtbare Alben", pl: "Niezbędne albumy" })}</h2>
        <div className="space-y-2">
          {ESSENTIAL_ALBUMS.map((a) => (
            <div key={a.album} className="grid md:grid-cols-3 gap-2 p-4 border-b border-border">
              <div className="font-display text-lg text-gold">{a.artist}</div>
              <div className="text-foreground">
                <a href={albumYoutubeUrl(a.artist, a.album)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-gold transition">
                  {a.album} <Youtube className="size-3.5 text-gold shrink-0" aria-label="YouTube" />
                </a>
              </div>
              <div className="text-sm text-muted-foreground italic">{a.note[lang]}</div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
