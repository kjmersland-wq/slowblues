import { createFileRoute } from "@tanstack/react-router";
import { SafeImage } from "@/components/SafeImage";
import { PageShell, PageHero } from "@/components/PageShell";
import { useI18n, tr } from "@/i18n";
import { IMG } from "@/data/images";
import { galleryImages } from "@/data/galleryImages";
import { GALLERY_EXTRAS, type GalleryPhoto } from "@/data/galleryExtras";
import { FIELD_PHOTO_TEXT, GALLERY_SECTION_TEXT, galleryCaption } from "@/data/galleryText";
import { Lightbox, useLightbox, type LightboxPhoto } from "@/components/Lightbox";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
  head: () => ({
    meta: [
      { title: "Gallery — SlowBlues" },
      { name: "description", content: "Historic blues photography from the Library of Congress, Wikimedia Commons and contemporary stage and gear shots — fully credited." },
      { property: "og:title", content: "Gallery — SlowBlues" },
      { property: "og:description", content: "Historic blues photography from the Library of Congress, Wikimedia Commons and contemporary stage and gear shots — fully credited." },
      { property: "og:url", content: "https://www.slow-blues.com/gallery" },
      { property: "og:image", content: IMG.jukeJoint },
    ],
    links: [{ rel: "canonical", href: "https://www.slow-blues.com/gallery" }],
  }),
});

const EXTRA_PHOTOS = [
  { src: IMG.delta, caption: { no: "Mississippi-deltaet, der alt begynte", en: "The Mississippi Delta — where it all began", sv: "Mississippideltat, där allt började", de: "Das Mississippi-Delta, wo alles anfing", pl: "Delta Missisipi, gdzie wszystko się zaczęło" }, source: "Wikimedia Commons · CC" },
  { src: IMG.chessRecords, caption: { no: "Chess Records, 2120 South Michigan Avenue, Chicago", en: "Chess Records building, 2120 South Michigan Avenue, Chicago", sv: "Chess Records, 2120 South Michigan Avenue, Chicago", de: "Das Haus von Chess Records, 2120 South Michigan Avenue, Chicago", pl: "Budynek Chess Records, 2120 South Michigan Avenue, Chicago" }, source: "Wikimedia Commons · CC BY-SA" },
  { src: IMG.beale, caption: { no: "Beale Street om natta, Memphis, Tennessee", en: "Beale Street at night, Memphis, Tennessee", sv: "Beale Street om natten, Memphis, Tennessee", de: "Beale Street bei Nacht, Memphis, Tennessee", pl: "Beale Street nocą, Memphis, Tennessee" }, source: "Wikimedia Commons · CC" },
  { src: IMG.clarksdale, caption: { no: "Veikrysset i Clarksdale, MS: Highway 49 og Highway 61", en: "The Crossroads in Clarksdale, MS — Highway 49 / Highway 61", sv: "Vägkorsningen i Clarksdale, MS: Highway 49 och Highway 61", de: "Die Kreuzung in Clarksdale, MS: Highway 49 und Highway 61", pl: "Rozstaje w Clarksdale, MS: Highway 49 i Highway 61" }, source: "Wikimedia Commons · CC" },
  { src: IMG.robertJohnson, caption: { no: "Robert Johnson, studioportrett fra rundt 1936", en: "Robert Johnson — only known studio portrait, c. 1936", sv: "Robert Johnson, studioporträtt från omkring 1936", de: "Robert Johnson, Studioporträt, um 1936", pl: "Robert Johnson, portret studyjny, ok. 1936" }, source: "Hooks Bros. Studio · Public Domain (US)" },
  { src: IMG.muddyWaters, caption: { no: "Muddy Waters på jazzfestivalen i Hamburg, 1971. Foto: Heinrich Klaffs", en: "Muddy Waters at the Hamburg Jazz Festival, 1971 — Heinrich Klaffs", sv: "Muddy Waters på jazzfestivalen i Hamburg, 1971. Foto: Heinrich Klaffs", de: "Muddy Waters beim Jazzfestival in Hamburg, 1971. Foto: Heinrich Klaffs", pl: "Muddy Waters na festiwalu jazzowym w Hamburgu, 1971. Fot. Heinrich Klaffs" }, source: "Wikimedia Commons · CC BY-SA" },
  { src: IMG.sonHouse, caption: { no: "Son House", en: "Son House", sv: "Son House", de: "Son House", pl: "Son House" }, source: "Wikimedia Commons · Public Domain" },
  { src: IMG.bessieSmith, caption: { no: "Bessie Smith, fotografert av Carl Van Vechten, 1936", en: "Bessie Smith, photographed by Carl Van Vechten, 1936", sv: "Bessie Smith, fotograferad av Carl Van Vechten, 1936", de: "Bessie Smith, fotografiert von Carl Van Vechten, 1936", pl: "Bessie Smith na zdjęciu Carla Van Vechtena, 1936" }, source: "Library of Congress · Public Domain" },
  { src: IMG.leadbelly, caption: { no: "Lead Belly med sin tolvstrengs Stella", en: "Lead Belly with his Stella 12-string", sv: "Lead Belly med sin tolvsträngade Stella", de: "Lead Belly mit seiner zwölfsaitigen Stella", pl: "Lead Belly ze swoją dwunastostrunową Stellą" }, source: "Library of Congress · Public Domain" },
  { src: IMG.maRainey, caption: { no: "Ma Rainey, rundt 1923. «Bluesens mor»", en: "Ma Rainey, c. 1923 — \"Mother of the Blues\"", sv: "Ma Rainey, omkring 1923. ”Bluesens moder”", de: "Ma Rainey, um 1923. „Mutter des Blues“", pl: "Ma Rainey, ok. 1923. „Matka bluesa”" }, source: "Wikimedia Commons · Public Domain" },
];

function GalleryPage() {
  const { t, lang } = useI18n();
  const lb = useLightbox();

  const toLb = (photos: GalleryPhoto[]): LightboxPhoto[] =>
    photos.map((p) => ({ ...p, alt: galleryCaption(p, lang), caption: galleryCaption(p, lang) }));

  return (
    <PageShell>
      <PageHero eyebrow={t.pages.gallery.eyebrow} title={t.pages.gallery.title} lead={t.pages.gallery.lead} img={IMG.jukeJoint} />

      <section className="max-w-7xl mx-auto px-6 py-12">
        <header className="mb-8">
          <div className="text-xs tracking-[0.25em] text-gold uppercase mb-2">FSA / OWI Collection</div>
          <h2 className="font-display text-3xl">
            {tr(lang, {
              no: "Library of Congress — Feltfotografi",
              en: "Library of Congress — Field Photography",
              sv: "Library of Congress — Fältfotografi",
              de: "Library of Congress — Feldfotografie",
              pl: "Library of Congress — Fotografia terenowa",
            })}
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl">
            {tr(lang, {
              no: "Dokumentarfotografier fra Farm Security Administration, sent på 1930-tallet og tidlig 1940-tall — verdenen bluesen kom fra.",
              en: "Farm Security Administration documentary photographs from the late 1930s and early 1940s — the world the blues came from.",
              sv: "Dokumentärfotografier från Farm Security Administration, sent 1930-tal och tidigt 1940-tal — världen bluesen kom från.",
              de: "Dokumentarfotografien der Farm Security Administration aus den späten 1930er- und frühen 1940er-Jahren — die Welt, aus der der Blues stammt.",
              pl: "Fotografie dokumentalne Farm Security Administration z końca lat 30. i początku lat 40. XX wieku — świat, z którego wywodzi się blues.",
            })}
          </p>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {galleryImages.map((p) => (
            <figure key={p.id} className="bg-card/60 border border-border rounded-lg overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-card">
                <SafeImage src={p.src} alt={FIELD_PHOTO_TEXT[p.id].title[lang]} thumb loading="lazy" className="size-full object-cover hover:scale-105 transition duration-700" />
              </div>
              <figcaption className="p-5">
                <div className="font-display text-lg">{FIELD_PHOTO_TEXT[p.id].title[lang]}</div>
                <div className="text-sm text-muted-foreground mt-1">{p.location} · {FIELD_PHOTO_TEXT[p.id].year[lang]}</div>
                <div className="text-sm mt-2">{tr(lang, { no: "Fotograf", en: "Photographer", sv: "Fotograf", de: "Fotograf", pl: "Fotograf" })}: {p.photographer === "Unknown" ? tr(lang, { no: "Ukjent", en: "Unknown", sv: "Okänd", de: "Unbekannt", pl: "Nieznany" }) : p.photographer}</div>
                <div className="text-[11px] text-muted-foreground mt-3">
                  {p.source} · <span className="text-gold">{p.license}</span>
                  {p.commonsUrl && (<> · <a href={p.commonsUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">{tr(lang, { no: "Kilde", en: "Source", sv: "Källa", de: "Quelle", pl: "Źródło" })}</a></>)}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <header className="mt-16 mb-8">
          <div className="text-xs tracking-[0.25em] text-gold uppercase mb-2">Wikimedia / Library of Congress</div>
          <h2 className="font-display text-3xl">{tr(lang, { no: "Steder & ansikter", en: "Places & Faces", sv: "Platser & ansikten", de: "Orte & Gesichter", pl: "Miejsca i twarze" })}</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl">
            {tr(lang, {
              no: "Ikoniske steder og portretter fra bluesens historie.",
              en: "Iconic locations and portraits from the blues canon.",
              sv: "Ikoniska platser och porträtt från bluesens historia.",
              de: "Ikonische Orte und Porträts aus der Geschichte des Blues.",
              pl: "Kultowe miejsca i portrety z historii bluesa.",
            })}
          </p>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EXTRA_PHOTOS.map((p, i) => (
            <figure key={i} className="bg-card/60 border border-border rounded-lg overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-card">
                <SafeImage src={p.src} alt={p.caption[lang]} thumb loading="lazy" className="size-full object-cover hover:scale-105 transition duration-700" />
              </div>
              <figcaption className="p-4">
                <div className="text-sm">{p.caption[lang]}</div>
                <div className="text-[11px] text-muted-foreground mt-1">{p.source}</div>
              </figcaption>
            </figure>
          ))}
        </div>

        {GALLERY_EXTRAS.map((section) => {
          const photos = toLb(section.photos);
          return (
            <div key={section.id}>
              <header className="mt-16 mb-8">
                <div className="text-xs tracking-[0.25em] text-gold uppercase mb-2">Pexels</div>
                <h2 className="font-display text-3xl">{GALLERY_SECTION_TEXT[section.id].title[lang]}</h2>
                <p className="text-muted-foreground mt-2 max-w-2xl">{GALLERY_SECTION_TEXT[section.id].lead[lang]}</p>
              </header>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {photos.map((p, i) => (
                  <figure key={p.src} className="bg-card/60 border border-border rounded-lg overflow-hidden">
                    <button
                      type="button"
                      onClick={() => lb.open(photos, i)}
                      className="block aspect-[4/3] w-full overflow-hidden bg-card cursor-zoom-in"
                      aria-label={`${tr(lang, { no: "Åpne", en: "Open", sv: "Öppna", de: "Öffnen", pl: "Otwórz" })} ${p.caption}`}
                    >
                      <img
                        src={p.src}
                        alt={p.alt}
                        loading="lazy"
                        className="size-full object-cover hover:scale-105 transition duration-700"
                      />
                    </button>
                    <figcaption className="p-4">
                      <div className="text-sm line-clamp-2">{p.caption}</div>
                      <div className="text-[11px] text-muted-foreground mt-1">
                        {tr(lang, { no: "Foto", en: "Photo", sv: "Foto", de: "Foto", pl: "Zdjęcie" })}:{" "}
                        <a
                          href={p.creditUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-gold"
                        >
                          {p.credit}
                        </a>{" "}
                        {tr(lang, { no: "på", en: "on", sv: "på", de: "auf", pl: "na" })} {p.source}
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          );
        })}

        <p className="text-xs text-muted-foreground text-center mt-10 max-w-2xl mx-auto">
          {tr(lang, {
            no: "Alle bilder er hentet fra offentlig tilgjengelige arkiver (Library of Congress, Wikimedia Commons) under Public Domain- eller Creative Commons-lisenser, i tillegg til moderne fotografi fra Unsplash, Pexels og Pixabay — kreditert til de opprinnelige fotografene.",
            en: "All images sourced from publicly available archives (Library of Congress, Wikimedia Commons) under Public Domain or Creative Commons licences, plus contemporary photography from Unsplash, Pexels and Pixabay — credited to the original photographers.",
            sv: "Alla bilder hämtas från offentligt tillgängliga arkiv (Library of Congress, Wikimedia Commons) under Public Domain- eller Creative Commons-licenser, samt samtida fotografi från Unsplash, Pexels och Pixabay — krediterade till originalfotograferna.",
            de: "Alle Bilder stammen aus öffentlich zugänglichen Archiven (Library of Congress, Wikimedia Commons) unter Public-Domain- oder Creative-Commons-Lizenzen sowie aus zeitgenössischer Fotografie von Unsplash, Pexels und Pixabay — mit Namensnennung der ursprünglichen Fotografen.",
            pl: "Wszystkie zdjęcia pochodzą z publicznie dostępnych archiwów (Library of Congress, Wikimedia Commons) na licencjach domeny publicznej lub Creative Commons, a także ze współczesnej fotografii z Unsplash, Pexels i Pixabay — z podaniem oryginalnych autorów.",
          })}
        </p>
      </section>

      {lb.state && (
        <Lightbox
          photos={lb.state.photos}
          index={lb.state.index}
          onClose={lb.close}
          onIndex={lb.setIndex}
        />
      )}
    </PageShell>
  );
}
