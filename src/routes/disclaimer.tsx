import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, Section } from "@/components/LegalPage";
import { useI18n, tr } from "@/i18n";
import { PARTNER_LINKS_ON } from "@/data/affiliateLinks";

export const Route = createFileRoute("/disclaimer")({
  component: DisclaimerPage,
  head: () => ({ meta: [
    { title: "Disclaimer — SlowBlues" },
    { name: "description", content: "Disclaimer for content, external links, images and commercial recommendations on slow-blues.com." },
    { property: "og:title", content: "Disclaimer — SlowBlues" },
    { property: "og:description", content: "Disclaimer for slow-blues.com." },
    { property: "og:url", content: "https://www.slow-blues.com/disclaimer" },
  ], links: [{ rel: "canonical", href: "https://www.slow-blues.com/disclaimer" }] }),
});

function DisclaimerPage() {
  const { lang } = useI18n();
  return (
    <LegalPage
      eyebrow={tr(lang, { no: "Ansvar", en: "Liability", sv: "Ansvar", de: "Haftung", pl: "Odpowiedzialność" })}
      title={tr(lang, { no: "Ansvarsfraskrivelse", en: "Disclaimer", sv: "Ansvarsfriskrivning", de: "Haftungsausschluss", pl: "Zastrzeżenia prawne" })}
      lead={tr(lang, {
        no: "Hva vi står inne for — og hva vi ikke kan garantere.",
        en: "What we stand behind — and what we can't guarantee.",
        sv: "Vad vi står bakom — och vad vi inte kan garantera.",
        de: "Wofür wir einstehen — und was wir nicht garantieren können.",
        pl: "Za czym stoimy — i czego nie możemy zagwarantować.",
      })}
      updated={tr(lang, { no: "Desember 2026", en: "December 2026", sv: "December 2026", de: "Dezember 2026", pl: "Grudzień 2026" })}
    >
      <Section heading={tr(lang, { no: "Generelt om innholdet", en: "About the content", sv: "Allmänt om innehållet", de: "Allgemeines zum Inhalt", pl: "Ogólnie o treści" })}>
        <p>
          {tr(lang, {
            no: "Innholdet på slow-blues.com er ment som redaksjonell og kulturhistorisk informasjon. Selv om vi tilstreber høy presisjon og faktasjekk, kan det forekomme feil eller utdaterte opplysninger. Oppdager du noe — bruk kontaktskjemaet, så retter vi.",
            en: "The content on slow-blues.com is intended as editorial and cultural-historical information. While we strive for high accuracy and fact-checking, errors or outdated information may occur. If you spot something, use the contact form and we'll correct it.",
            sv: "Innehållet på slow-blues.com är avsett som redaktionell och kulturhistorisk information. Även om vi strävar efter hög precision och faktakontroll kan fel eller föråldrad information förekomma. Upptäcker du något — använd kontaktformuläret, så rättar vi det.",
            de: "Die Inhalte auf slow-blues.com sind als redaktionelle und kulturhistorische Informationen gedacht. Obwohl wir uns um hohe Genauigkeit und Faktenprüfung bemühen, können Fehler oder veraltete Angaben vorkommen. Entdecken Sie etwas — nutzen Sie das Kontaktformular, dann korrigieren wir es.",
            pl: "Treści na slow-blues.com mają charakter redakcyjny i kulturowo-historyczny. Choć dążymy do wysokiej precyzji i weryfikacji faktów, mogą wystąpić błędy lub nieaktualne informacje. Jeśli coś zauważysz — skorzystaj z formularza kontaktowego, a poprawimy to.",
          })}
        </p>
      </Section>

      <Section heading={tr(lang, { no: "Ingen profesjonell rådgivning", en: "No professional advice", sv: "Ingen professionell rådgivning", de: "Keine professionelle Beratung", pl: "Brak profesjonalnego doradztwa" })}>
        <p>
          {tr(lang, {
            no: "Anmeldelser, intervjuer og artikler er redaksjonelle ytringer og må ikke tolkes som juridisk, medisinsk, økonomisk eller annen profesjonell rådgivning.",
            en: "Reviews, interviews and articles are editorial expressions and must not be interpreted as legal, medical, financial or other professional advice.",
            sv: "Recensioner, intervjuer och artiklar är redaktionella yttranden och ska inte tolkas som juridisk, medicinsk, ekonomisk eller annan professionell rådgivning.",
            de: "Rezensionen, Interviews und Artikel sind redaktionelle Meinungsäußerungen und dürfen nicht als rechtliche, medizinische, finanzielle oder sonstige professionelle Beratung ausgelegt werden.",
            pl: "Recenzje, wywiady i artykuły są wypowiedziami redakcyjnymi i nie należy ich interpretować jako porady prawnej, medycznej, finansowej ani innej porady profesjonalnej.",
          })}
        </p>
      </Section>

      <Section heading={tr(lang, { no: "Eksterne lenker", en: "External links", sv: "Externa länkar", de: "Externe Links", pl: "Linki zewnętrzne" })}>
        <p>
          {tr(lang, {
            no: "Vi lenker til mange eksterne kilder (Wikipedia, artisters egne sider, YouTube, festivaler m.fl.). Vi har ingen redaksjonell kontroll over disse, og er ikke ansvarlige for deres innhold, tilgjengelighet eller personvernpraksis. Døde lenker meldes inn via kontaktskjemaet.",
            en: "We link to many external sources (Wikipedia, artists' own sites, YouTube, festivals and more). We have no editorial control over these, and are not responsible for their content, availability or privacy practices. Dead links can be reported via the contact form.",
            sv: "Vi länkar till många externa källor (Wikipedia, artisters egna webbplatser, YouTube, festivaler med flera). Vi har ingen redaktionell kontroll över dessa och ansvarar inte för deras innehåll, tillgänglighet eller integritetspraxis. Döda länkar anmäls via kontaktformuläret.",
            de: "Wir verlinken auf viele externe Quellen (Wikipedia, eigene Websites von Künstlern, YouTube, Festivals und mehr). Wir haben keine redaktionelle Kontrolle über diese und sind nicht verantwortlich für deren Inhalte, Verfügbarkeit oder Datenschutzpraktiken. Defekte Links können über das Kontaktformular gemeldet werden.",
            pl: "Zamieszczamy linki do wielu zewnętrznych źródeł (Wikipedia, oficjalne strony artystów, YouTube, festiwale i inne). Nie mamy nad nimi kontroli redakcyjnej i nie odpowiadamy za ich treść, dostępność ani praktyki dotyczące prywatności. Nieaktywne linki można zgłaszać przez formularz kontaktowy.",
          })}
        </p>
      </Section>

      <Section heading={tr(lang, { no: "Bilder og lyd", en: "Images and audio", sv: "Bilder och ljud", de: "Bilder und Audio", pl: "Obrazy i dźwięk" })}>
        <p>
          {tr(lang, {
            no: "Historiske bilder er hentet fra Library of Congress, Wikimedia Commons og lignende kilder under Public Domain eller Creative Commons. Moderne pressebilder brukes med tillatelse eller under sitatretten. Lydeksempler og YouTube-bygginger forblir den respektive rettighetshaverens eiendom.",
            en: "Historical images are sourced from the Library of Congress, Wikimedia Commons and similar sources under Public Domain or Creative Commons. Modern press photos are used with permission or under quotation rights. Audio samples and YouTube embeds remain the property of the respective rights holders.",
            sv: "Historiska bilder hämtas från Library of Congress, Wikimedia Commons och liknande källor under Public Domain eller Creative Commons. Moderna pressbilder används med tillstånd eller under citaträtten. Ljudexempel och YouTube-inbäddningar förblir respektive rättighetsinnehavares egendom.",
            de: "Historische Bilder stammen von der Library of Congress, Wikimedia Commons und ähnlichen Quellen im Rahmen von Public Domain oder Creative Commons. Moderne Pressefotos werden mit Genehmigung oder im Rahmen des Zitatrechts verwendet. Audiobeispiele und YouTube-Einbettungen bleiben Eigentum der jeweiligen Rechteinhaber.",
            pl: "Zdjęcia historyczne pochodzą z Library of Congress, Wikimedia Commons i podobnych źródeł w ramach domeny publicznej lub Creative Commons. Współczesne zdjęcia prasowe wykorzystywane są za zgodą lub w ramach prawa cytatu. Próbki dźwiękowe i osadzenia YouTube pozostają własnością odpowiednich posiadaczy praw.",
          })}
        </p>
      </Section>

      <Section id="affiliate" heading={PARTNER_LINKS_ON ? tr(lang, { no: "Annonselenker og provisjon", en: "Affiliate links and commission", sv: "Annonslänkar och provision", de: "Werbelinks und Provision", pl: "Linki reklamowe i prowizja" }) : tr(lang, { no: "Lenker til butikker", en: "Links to shops", sv: "Länkar till butiker", de: "Links zu Shops", pl: "Linki do sklepów" })}>
        <p>
          {tr(lang, PARTNER_LINKS_ON ? {
            no: "Noen lenker på siden går til butikker, for eksempel til instrumenter og utstyr hos Gear4music, og til merch og billetter. Slike lenker kan være annonselenker. Handler du etter å ha klikket på en, kan vi få en liten provisjon fra butikken. Du betaler det samme som ellers.",
            en: "Some links on this site go to shops, for example to instruments and gear at Gear4music, and to merch and tickets. Such links may be affiliate links. If you buy something after clicking one, the shop may pay us a small commission. You pay the same as you would otherwise.",
            sv: "Vissa länkar på sidan går till butiker, till exempel till instrument och utrustning hos Gear4music, och till merch och biljetter. Sådana länkar kan vara annonslänkar. Handlar du efter att ha klickat på en kan vi få en liten provision av butiken. Du betalar samma pris som annars.",
            de: "Einige Links auf dieser Seite führen zu Shops, zum Beispiel zu Instrumenten und Equipment bei Gear4music oder zu Merchandise und Tickets. Solche Links können Werbelinks sein. Kaufen Sie nach dem Klick etwas, erhalten wir vom Shop möglicherweise eine kleine Provision. Sie zahlen denselben Preis wie sonst.",
            pl: "Niektóre linki na tej stronie prowadzą do sklepów, na przykład do instrumentów i sprzętu w Gear4music oraz do gadżetów i biletów. Mogą to być linki reklamowe. Jeśli po kliknięciu coś kupisz, sklep może wypłacić nam niewielką prowizję. Płacisz tyle samo co zwykle.",
          } : {
            no: "Noen lenker på siden går til butikker, for eksempel til instrumenter og utstyr hos Gear4music, og til merch og billetter. I dag er lenkene til Gear4music helt vanlige lenker. Vi får ingenting om du handler.",
            en: "Some links on this site go to shops, for example to instruments and gear at Gear4music, and to merch and tickets. Today the links to Gear4music are ordinary links. We receive nothing if you buy.",
            sv: "Vissa länkar på sidan går till butiker, till exempel till instrument och utrustning hos Gear4music, och till merch och biljetter. I dag är länkarna till Gear4music helt vanliga länkar. Vi får ingenting om du handlar.",
            de: "Einige Links auf dieser Seite führen zu Shops, zum Beispiel zu Instrumenten und Equipment bei Gear4music oder zu Merchandise und Tickets. Die Links zu Gear4music sind heute gewöhnliche Links. Wir erhalten nichts, wenn Sie kaufen.",
            pl: "Niektóre linki na tej stronie prowadzą do sklepów, na przykład do instrumentów i sprzętu w Gear4music oraz do gadżetów i biletów. Dziś linki do Gear4music to zwykłe linki. Nic nie dostajemy, gdy coś kupisz.",
          })}
        </p>
        <p>
          {tr(lang, PARTNER_LINKS_ON ? {
            no: "Vi merker lenkene der de står, og velger selv hva vi anbefaler. Provisjonen påvirker aldri artikler eller anmeldelser. Vi er ikke en del av Gear4music eller noen annen butikk. Kjøpet, prisen, frakten og garantien er mellom deg og butikken.",
            en: "We mark the links where they appear, and we choose what we recommend ourselves. The commission never affects articles or reviews. We are not part of Gear4music or any other shop. The purchase, the price, the shipping and the warranty are between you and the shop.",
            sv: "Vi märker länkarna där de står och väljer själva vad vi rekommenderar. Provisionen påverkar aldrig artiklar eller recensioner. Vi är inte en del av Gear4music eller någon annan butik. Köpet, priset, frakten och garantin är mellan dig och butiken.",
            de: "Wir kennzeichnen die Links dort, wo sie stehen, und suchen selbst aus, was wir empfehlen. Die Provision beeinflusst niemals Artikel oder Rezensionen. Wir gehören weder zu Gear4music noch zu einem anderen Shop. Kauf, Preis, Versand und Garantie sind Sache zwischen Ihnen und dem Shop.",
            pl: "Oznaczamy linki tam, gdzie się pojawiają, i sami wybieramy, co polecamy. Prowizja nigdy nie wpływa na artykuły ani recenzje. Nie jesteśmy częścią Gear4music ani żadnego innego sklepu. Zakup, cena, wysyłka i gwarancja to sprawa między Tobą a sklepem.",
          } : {
            no: "Får vi en partneravtale med provisjon, merker vi lenkene der de står. Vi velger selv hva vi anbefaler, og vi er ikke en del av Gear4music eller noen annen butikk. Kjøpet, prisen, frakten og garantien er mellom deg og butikken.",
            en: "If we enter a partner agreement with commission, we will mark the links where they appear. We choose what we recommend ourselves, and we are not part of Gear4music or any other shop. The purchase, the price, the shipping and the warranty are between you and the shop.",
            sv: "Får vi ett partneravtal med provision märker vi länkarna där de står. Vi väljer själva vad vi rekommenderar, och vi är inte en del av Gear4music eller någon annan butik. Köpet, priset, frakten och garantin är mellan dig och butiken.",
            de: "Schließen wir eine Partnervereinbarung mit Provision, kennzeichnen wir die Links dort, wo sie stehen. Wir suchen selbst aus, was wir empfehlen, und gehören weder zu Gear4music noch zu einem anderen Shop. Kauf, Preis, Versand und Garantie sind Sache zwischen Ihnen und dem Shop.",
            pl: "Jeśli zawrzemy umowę partnerską z prowizją, oznaczymy linki tam, gdzie się pojawiają. Sami wybieramy, co polecamy, i nie jesteśmy częścią Gear4music ani żadnego innego sklepu. Zakup, cena, wysyłka i gwarancja to sprawa między Tobą a sklepem.",
          })}
        </p>
      </Section>

      <Section heading={tr(lang, { no: "AI-assistert redaksjon", en: "AI-assisted editing", sv: "AI-assisterad redaktion", de: "KI-unterstützte Redaktion", pl: "Redakcja wspomagana przez AI" })}>
        <p>
          {tr(lang, {
            no: "Deler av research, oversettelser og biografisammendrag kan være utarbeidet med hjelp av kunstig intelligens, alltid kontrollert og redigert av ansvarlig redaktør.",
            en: "Parts of research, translations and biography summaries may be prepared with the help of artificial intelligence, always checked and edited by the editor in charge.",
            sv: "Delar av research, översättningar och biografisammanfattningar kan vara framtagna med hjälp av artificiell intelligens, alltid kontrollerade och redigerade av ansvarig utgivare.",
            de: "Teile der Recherche, Übersetzungen und Biografiezusammenfassungen können mit Hilfe künstlicher Intelligenz erstellt werden, stets geprüft und redigiert vom verantwortlichen Redakteur.",
            pl: "Część badań, tłumaczeń i podsumowań biograficznych może zostać przygotowana z pomocą sztucznej inteligencji, zawsze sprawdzana i redagowana przez redaktora odpowiedzialnego.",
          })}
        </p>
      </Section>
    </LegalPage>
  );
}
