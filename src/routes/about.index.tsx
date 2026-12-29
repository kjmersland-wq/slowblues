import { DONATIONS_ENABLED } from "@/lib/donations";
import { SHOP_ENABLED } from "@/lib/shop";
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import { Building2, Mail, Globe, Headphones } from "lucide-react";
import { useI18n, tr } from "@/i18n";
import { fetchArtistStats } from "@/lib/artists";
import { MigrationNotice } from "@/components/MigrationAnnouncement";
import { HomeFilmSection } from "@/components/HomeFilmSection";
import { PUBLISHER, publisherAddress } from "@/lib/publisher";

/** Closing sentence on what pays for the site, empty while donations and the shop are both off. */
function funding(both: string, donations: string, merch: string, rest: string): string {
  const who = DONATIONS_ENABLED && SHOP_ENABLED ? both : DONATIONS_ENABLED ? donations : SHOP_ENABLED ? merch : null;
  return who ? ` ${who} ${rest}` : "";
}

const fundedBy = {
  no: funding("Merch og donasjoner betaler", "Donasjoner betaler", "Merch betaler", "for drift og hosting."),
  en: funding("Merch and donations pay", "Donations pay", "Merch pays", "for running and hosting the site."),
  sv: funding("Merch och donationer betalar", "Donationer betalar", "Merch betalar", "för drift och hosting."),
  de: funding("Merch und Spenden bezahlen", "Spenden bezahlen", "Merch bezahlt", "Betrieb und Hosting."),
  pl: funding("Gadżety i darowizny opłacają", "Darowizny opłacają", "Gadżety opłacają", "utrzymanie i hosting."),
};

export const Route = createFileRoute("/about/")({
  component: AboutPage,
  loader: () => fetchArtistStats(),
  head: ({ loaderData }) => {
    const n = loaderData?.artistCount ? `${loaderData.artistCount}+ ` : "";
    return {
    meta: [
      { title: "About SlowBlues — An Independent Blues Archive" },
      { name: "description", content: `Slow-Blues.com is an editorial archive of the blues: ${n}artist profiles, reviews and history. Published and edited by Kjell Mersland.` },
      { property: "og:title", content: "About SlowBlues" },
      { property: "og:description", content: `An editorial blues archive published by Kjell Mersland: ${n}artist profiles, reviews and history.` },
      { property: "og:url", content: "https://www.slow-blues.com/about" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://www.slow-blues.com/about" }],
    };
  },
});

function AboutPage() {
  const { t, lang } = useI18n();
  const { artistCount } = Route.useLoaderData();
  // Live count from the artists table (unique artists; locales are columns, not rows).
  const n = artistCount > 0 ? String(artistCount) : "";
  return (
    <PageShell>
      <PageHero
        eyebrow={tr(lang, { no: "Om oss", en: "About us", sv: "Om oss", de: "Über uns", pl: "O nas" })}
        title={t.footer.aboutLink}
        lead={tr(lang, {
          no: "Et redaksjonelt arkiv som feirer bluesens langsomme, sjelfulle røtter — fra Mississippi-deltaet til dagens scene over hele verden.",
          en: "An editorial archive celebrating the slow, soulful roots of the blues — from the Mississippi Delta to today's scene around the world.",
          sv: "Ett redaktionellt arkiv som firar bluesens långsamma, själfulla rötter — från Mississippideltat till dagens scen över hela världen.",
          de: "Ein redaktionelles Archiv, das die langsamen, seelenvollen Wurzeln des Blues feiert — vom Mississippi-Delta bis zur heutigen Szene in aller Welt.",
          pl: "Redakcyjne archiwum celebrujące powolne, pełne duszy korzenie bluesa — od delty Missisipi po dzisiejszą scenę na całym świecie.",
        })}
      />
      <HomeFilmSection compact />
      <section className="max-w-3xl mx-auto px-6 py-12 space-y-10 text-foreground/85 leading-relaxed">
        <div>
          <h2 className="font-display text-2xl text-gold mb-3">{tr(lang, { no: "Hva vi gjør", en: "What we do", sv: "Vad vi gör", de: "Was wir tun", pl: "Co robimy" })}</h2>
          <p>
            {tr(lang, {
              no: `Slow-Blues.com er min samling av alt jeg er glad i med bluesen: ${n} artister, festivaler, et verdenskart, radio, anmeldelser og historier — med kilder, så du kan grave videre selv.${fundedBy.no}`,
              en: `Slow-Blues.com is my collection of everything I love about the blues: ${n} artists, festivals, a world map, radio, reviews and stories — with sources, so you can keep digging yourself.${fundedBy.en}`,
              sv: `Slow-Blues.com är min samling av allt jag älskar med bluesen: ${n} artister, festivaler, en världskarta, radio, recensioner och berättelser — med källor, så att du kan gräva vidare själv.${fundedBy.sv}`,
              de: `Slow-Blues.com ist meine Sammlung von allem, was ich am Blues liebe: ${n} Künstler, Festivals, eine Weltkarte, Radio, Rezensionen und Geschichten — mit Quellen, damit du selbst weitergraben kannst.${fundedBy.de}`,
              pl: `Slow-Blues.com to moja kolekcja wszystkiego, co kocham w bluesie: ${n} artystów, festiwale, mapa świata, radio, recenzje i opowieści — ze źródłami, możesz więc kopać dalej na własną rękę.${fundedBy.pl}`,
            })}
          </p>
        </div>

        <MigrationNotice />

        <div>
          <h2 className="font-display text-2xl text-gold mb-3">{tr(lang, { no: "Redaksjon og utgiver", en: "Editorial staff and publisher", sv: "Redaktion och utgivare", de: "Redaktion und Herausgeber", pl: "Redakcja i wydawca" })}</h2>
          <div className="grid sm:grid-cols-2 gap-4 not-italic">
            <div className="rounded-lg border border-border bg-card/50 p-4">
              <div className="flex items-center gap-2 text-gold mb-1.5"><Building2 className="size-4" aria-hidden="true" /><span className="text-[10px] tracking-[0.25em] uppercase">{tr(lang, { no: "Utgiver", en: "Publisher", sv: "Utgivare", de: "Herausgeber", pl: "Wydawca" })}</span></div>
              <p className="font-medium">{PUBLISHER.name}</p>
              {publisherAddress(lang).map((line) => <p key={line} className="text-sm text-muted-foreground">{line}</p>)}
              <p className="text-sm"><a href={`mailto:${PUBLISHER.email}`} className="text-foreground/90 hover:text-gold">{PUBLISHER.email}</a></p>
            </div>
            <div className="rounded-lg border border-border bg-card/50 p-4">
              <div className="flex items-center gap-2 text-gold mb-1.5"><Headphones className="size-4" aria-hidden="true" /><span className="text-[10px] tracking-[0.25em] uppercase">{tr(lang, { no: "Ansvarlig redaktør", en: "Editor in charge", sv: "Ansvarig utgivare", de: "Verantwortlicher Redakteur", pl: "Redaktor odpowiedzialny" })}</span></div>
              <p className="font-medium">Kjell Mersland</p>
              <p className="text-sm text-muted-foreground">
                {tr(lang, {
                  no: "Redaksjonelt ansvar for alt publisert innhold på slow-blues.com.",
                  en: "Editorial responsibility for all published content on slow-blues.com.",
                  sv: "Redaktionellt ansvar för allt publicerat innehåll på slow-blues.com.",
                  de: "Redaktionelle Verantwortung für alle veröffentlichten Inhalte auf slow-blues.com.",
                  pl: "Odpowiedzialność redakcyjna za wszystkie treści publikowane na slow-blues.com.",
                })}
              </p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl text-gold mb-3">{tr(lang, { no: "Redaksjonelle prinsipper", en: "Editorial principles", sv: "Redaktionella principer", de: "Redaktionelle Grundsätze", pl: "Zasady redakcyjne" })}</h2>
          <ul className="list-disc pl-5 space-y-2 text-foreground/85">
            <li>{tr(lang, { no: "Faktasjekk og kildehenvisning på biografisk og historisk innhold.", en: "Fact-checking and source references on biographical and historical content.", sv: "Faktakontroll och källhänvisning på biografiskt och historiskt innehåll.", de: "Faktenprüfung und Quellenangaben bei biografischen und historischen Inhalten.", pl: "Weryfikacja faktów i podawanie źródeł przy treściach biograficznych i historycznych." })}</li>
            <li>{tr(lang, { no: "Tydelig skille mellom redaksjonelt innhold, anmeldelser og annonser/merch.", en: "Clear distinction between editorial content, reviews and ads/merch.", sv: "Tydlig åtskillnad mellan redaktionellt innehåll, recensioner och annonser/merch.", de: "Klare Trennung zwischen redaktionellen Inhalten, Rezensionen und Anzeigen/Merchandise.", pl: "Wyraźne rozgraniczenie między treściami redakcyjnymi, recenzjami a reklamami/gadżetami." })}</li>
            <li>{tr(lang, { no: "Rett til tilsvar: oppdager du feil — bruk kontaktskjemaet, så retter vi.", en: "Right of reply: if you spot an error, use the contact form and we'll correct it.", sv: "Rätt till genmäle: upptäcker du ett fel — använd kontaktformuläret, så rättar vi det.", de: "Recht auf Gegendarstellung: Entdecken Sie einen Fehler — nutzen Sie das Kontaktformular, dann korrigieren wir ihn.", pl: "Prawo do sprostowania: jeśli zauważysz błąd — skorzystaj z formularza kontaktowego, a poprawimy go." })}</li>
            <li>{tr(lang, { no: "Bilder brukes under Public Domain, Creative Commons eller med eksplisitt tillatelse, med attribusjon der det kreves.", en: "Images are used under Public Domain, Creative Commons or with explicit permission, with attribution where required.", sv: "Bilder används under Public Domain, Creative Commons eller med uttryckligt tillstånd, med attribution där det krävs.", de: "Bilder werden im Rahmen von Public Domain, Creative Commons oder mit ausdrücklicher Genehmigung verwendet, mit Namensnennung, wo erforderlich.", pl: "Zdjęcia wykorzystywane są w ramach domeny publicznej, Creative Commons lub za wyraźną zgodą, z podaniem autora tam, gdzie jest to wymagane." })}</li>
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            {tr(lang, {
              no: "Noen portretter er merket «AI-generert tolkning». Da finnes det ikke noe godt bilde av artisten, og jeg har latt et verktøy tegne en tolkning ut fra historiske kilder. Det er ikke et fotografi, og det står alltid på profilsiden sammen med bildekreditten.",
              en: "Some portraits are marked “AI-generated interpretation”. That means there’s no good photograph of the artist, so I’ve had a tool draw an interpretation from historical sources. It isn’t a photo, and it’s always labelled on the profile page together with the image credit.",
              sv: "Vissa porträtt är märkta «AI-genererad tolkning». Då finns det inget bra foto av artisten, och jag har låtit ett verktyg teckna en tolkning utifrån historiska källor. Det är inget fotografi, och det står alltid på profilsidan tillsammans med bildkrediten.",
              de: "Manche Porträts tragen den Hinweis „KI-generierte Interpretation“. Dann gibt es kein gutes Foto des Künstlers, und ich habe mir aus historischen Quellen eine Zeichnung anfertigen lassen. Das ist kein Foto und steht immer auf der Profilseite, zusammen mit dem Bildnachweis.",
              pl: "Niektóre portrety mają dopisek „interpretacja wygenerowana przez AI”. To znaczy, że nie ma dobrego zdjęcia artysty, więc na podstawie źródeł historycznych kazałem narzędziu narysować interpretację. To nie fotografia i zawsze jest to opisane na stronie profilu, razem z informacją o autorze obrazu.",
            })}
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-gold mb-3">{tr(lang, { no: "Kontakt", en: "Contact", sv: "Kontakt", de: "Kontakt", pl: "Kontakt" })}</h2>
          <p className="mb-4">
            {tr(lang, {
              no: "Du kan bruke kontaktskjemaet vårt eller skrive til support@slow-blues.com.",
              en: "Use our contact form or write to support@slow-blues.com.",
              sv: "Använd vårt kontaktformulär eller skriv till support@slow-blues.com.",
              de: "Nutzen Sie unser Kontaktformular oder schreiben Sie an support@slow-blues.com.",
              pl: "Skorzystaj z naszego formularza kontaktowego lub napisz na support@slow-blues.com.",
            })}
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-gold text-primary-foreground font-medium hover:bg-gold/90">
            <Mail className="size-4" aria-hidden="true" /> {tr(lang, { no: "Gå til kontaktskjema", en: "Go to contact form", sv: "Gå till kontaktformuläret", de: "Zum Kontaktformular", pl: "Przejdź do formularza kontaktowego" })}
          </Link>
        </div>

        <div className="text-sm text-muted-foreground border-t border-border pt-6 flex items-center gap-2">
          <Globe className="size-4" aria-hidden="true" /> {tr(lang, {
            no: "slow-blues.com — utgitt fra Polen, lest verden over.",
            en: "slow-blues.com — published from Poland, read around the world.",
            sv: "slow-blues.com — utgivet från Polen, läst över hela världen.",
            de: "slow-blues.com — herausgegeben aus Polen, gelesen auf der ganzen Welt.",
            pl: "slow-blues.com — wydawane w Polsce, czytane na całym świecie.",
          })}
        </div>
      </section>
    </PageShell>
  );
}
