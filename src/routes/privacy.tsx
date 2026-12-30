import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/PageShell";
import { useI18n, tr } from "@/i18n";
import { PUBLISHER } from "@/lib/publisher";

const PRIVACY_DESCRIPTION =
  "Learn how SlowBlues handles your personal data, including our commitment to privacy, cookie usage, and your rights under data protection laws.";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy — SlowBlues" },
      { name: "description", content: PRIVACY_DESCRIPTION },
      { property: "og:title", content: "Privacy — SlowBlues" },
      { property: "og:description", content: PRIVACY_DESCRIPTION },
      { property: "og:url", content: "https://www.slow-blues.com/privacy" },
    ],
    links: [{ rel: "canonical", href: "https://www.slow-blues.com/privacy" }],
  }),
});

function PrivacyPage() {
  const { t, lang } = useI18n();
  const content = CONTENT[lang];
  return (
    <PageShell hideMerchCta>
      <PageHero eyebrow={t.pages.privacy.eyebrow} title={t.pages.privacy.title} lead={t.pages.privacy.lead} />
      <section className="max-w-3xl mx-auto px-6 py-12 prose prose-invert">
        <div className="mb-8 rounded-lg border border-border bg-card/50 p-5 text-sm not-italic">
          <div className="text-[10px] tracking-[0.25em] text-gold uppercase mb-2">
            {tr(lang, { no: "Behandlingsansvarlig", en: "Data controller", sv: "Personuppgiftsansvarig", de: "Verantwortlicher", pl: "Administrator danych" })}
          </div>
          <p className="text-foreground/90 m-0">
            {PUBLISHER.name} · {tr(lang, PUBLISHER.country)} · {t.footer.editorInCharge} {PUBLISHER.editor}
          </p>
          <p className="text-muted-foreground m-0 mt-1">
            {tr(lang, {
              no: <>All kontakt skjer via <a href="/contact" className="text-gold hover:underline">kontaktskjemaet</a>. Se også <a href="/gdpr" className="text-gold hover:underline">GDPR-erklæringen</a>.</>,
              en: <>All contact happens via the <a href="/contact" className="text-gold hover:underline">contact form</a>. See also the <a href="/gdpr" className="text-gold hover:underline">GDPR statement</a>.</>,
              sv: <>All kontakt sker via <a href="/contact" className="text-gold hover:underline">kontaktformuläret</a>. Se även <a href="/gdpr" className="text-gold hover:underline">GDPR-förklaringen</a>.</>,
              de: <>Jeder Kontakt erfolgt über das <a href="/contact" className="text-gold hover:underline">Kontaktformular</a>. Siehe auch die <a href="/gdpr" className="text-gold hover:underline">DSGVO-Erklärung</a>.</>,
              pl: <>Cały kontakt odbywa się przez <a href="/contact" className="text-gold hover:underline">formularz kontaktowy</a>. Zobacz także <a href="/gdpr" className="text-gold hover:underline">oświadczenie RODO</a>.</>,
            } as any)}
          </p>
        </div>
        <div className="space-y-6 text-foreground/85 leading-relaxed">
          {content.map((b, i) => (
            <div key={i}>
              <h2 className="font-display text-2xl text-gold mb-2">{b.h}</h2>
              <p>{b.p}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

type Block = { h: string; p: string };

const NO: Block[] = [
  { h: "Hvilke data lagrer vi?", p: "Vi lagrer kun e-postadressen din hvis du melder deg på nyhetsbrevet, og navn + melding hvis du skriver i gjesteboken eller kontaktskjemaet. Vi bruker en cookie for å huske språkvalget ditt." },
  { h: "Hva bruker vi dataene til?", p: "E-postadressen brukes utelukkende til å sende deg nyhetsbrevet du har bedt om. Gjestebok-innlegg publiseres synlig på siden. Vi selger ikke data til tredjeparter, noensinne." },
  { h: "Innsendte konserter", p: "Sender du inn en konsert, lagrer vi navnet ditt, e-postadressen din og meldingen du eventuelt skriver. Vi bruker dem bare til å behandle innsendingen, og de vises aldri på siden. De slettes 30 dager etter arrangementet, og etter sju dager hvis du ikke bekrefter. Med lenken i e-posten kan du når som helst fjerne konserten." },
  { h: "Tilbakemelding på Spill blues-kurset", p: "Dette er en helt egen funksjon, atskilt fra gjesteboken — kurstilbakemelding lagres i en egen tabell og vises aldri på gjestebokssiden. Vi lagrer vurderingen din, valgfri kommentar, navn, land og e-post (e-post vises aldri offentlig — kun brukt til å sende deg en slettelenke om du oppgir den). Du velger selv om tilbakemeldingen skal vises offentlig, eller holdes privat kun for redaktøren. Du får en engangslenke for å slette tilbakemeldingen din når som helst; ingen konto kreves." },
  { h: "Analyse", p: "Vi bruker anonymisert besøksstatistikk (uten cookies som identifiserer deg) for å forstå hvilke artikler folk leser. Ingen personlig profil bygges." },
  { h: "Bilder og opphavsrett", p: "Alle historiske bilder er hentet fra Library of Congress, Wikimedia Commons og andre offentlige arkiver under Public Domain eller Creative Commons. Atmosfærebilder er fra Unsplash under deres frie lisens. Attribusjon vises der hvor det kreves." },
  { h: "Rettighetene dine", p: "Du kan når som helst be om innsyn i, korreksjon av eller sletting av data vi har om deg. Send oss en henvendelse via kontaktskjemaet, så svarer vi innen 14 dager." },
  { h: "Cookies", p: "Kun én lokal lagring brukes: språkvalget ditt (\"slowblues-lang\"). Ingen sporings-cookies." },
];

const EN: Block[] = [
  { h: "What data do we store?", p: "We only store your email address if you subscribe to the newsletter, and name + message if you sign the guestbook or use the contact form. We use a single local-storage value to remember your language choice." },
  { h: "What do we use it for?", p: "Email is used exclusively for the newsletter you signed up for. Guestbook entries are visibly published on the site. We never sell data to third parties." },
  { h: "Submitted concerts", p: "If you submit a concert, we store your name, your email address and any message you write. We use them only to handle the submission, and they are never shown on the site. They are deleted 30 days after the event, and after seven days if you don't confirm. The link in the email lets you remove the concert at any time." },
  { h: "Learn to Play course feedback", p: "This is a separate feature from the Guestbook — course feedback is stored in its own table and never shown on the Guestbook page. We store your rating, an optional comment, name, country and email (email is never shown publicly — it's only used to send you a delete link if you give one). You choose whether your feedback is shown publicly or kept private, editor-eyes-only. You get a one-time link to delete your feedback at any time; no account is required." },
  { h: "Analytics", p: "We use anonymised page-view statistics (no identifying cookies) to understand which articles people read. No personal profile is built." },
  { h: "Images and copyright", p: "All historical images are sourced from the Library of Congress, Wikimedia Commons and other public archives under Public Domain or Creative Commons. Atmospheric images come from Unsplash under their free licence. Attribution is shown where required." },
  { h: "Your rights", p: "You can request access to, correction of, or deletion of any data we hold about you at any time. Reach out via the contact form and we will respond within 14 days." },
  { h: "Cookies", p: "Only one local-storage value is used: your language choice (\"slowblues-lang\"). No tracking cookies." },
];

const DE: Block[] = [
  { h: "Welche Daten speichern wir?", p: "Wir speichern nur deine E-Mail-Adresse, wenn du den Newsletter abonnierst, und Name + Nachricht, wenn du das Gästebuch oder Kontaktformular nutzt. Eine lokale Speicherung merkt sich deine Sprachwahl." },
  { h: "Wofür verwenden wir die Daten?", p: "Die E-Mail-Adresse wird ausschließlich für den abonnierten Newsletter verwendet. Gästebuch-Einträge werden sichtbar veröffentlicht. Wir verkaufen niemals Daten an Dritte." },
  { h: "Eingetragene Konzerte", p: "Wenn du ein Konzert einträgst, speichern wir deinen Namen, deine E-Mail-Adresse und eine mögliche Nachricht. Wir nutzen sie nur, um den Eintrag zu bearbeiten, und sie werden nie auf der Seite gezeigt. Sie werden 30 Tage nach der Veranstaltung gelöscht, und nach sieben Tagen, wenn du nicht bestätigst. Mit dem Link in der E-Mail kannst du das Konzert jederzeit entfernen." },
  { h: "Feedback zum Spiel-Kurs (Learn to Play)", p: "Das ist eine eigenständige Funktion, getrennt vom Gästebuch — Kurs-Feedback wird in einer eigenen Tabelle gespeichert und nie auf der Gästebuchseite angezeigt. Wir speichern deine Bewertung, einen optionalen Kommentar, Name, Land und E-Mail (E-Mail wird nie öffentlich angezeigt — nur genutzt, um dir einen Löschlink zu senden, falls angegeben). Du entscheidest, ob dein Feedback öffentlich gezeigt oder privat, nur für den Redakteur, gehalten wird. Du erhältst einen einmaligen Link, um dein Feedback jederzeit zu löschen; kein Konto nötig." },
  { h: "Analyse", p: "Wir nutzen anonymisierte Besucherstatistiken (keine identifizierenden Cookies). Es wird kein persönliches Profil erstellt." },
  { h: "Bilder und Urheberrecht", p: "Alle historischen Bilder stammen aus der Library of Congress, Wikimedia Commons und anderen öffentlichen Archiven unter Public Domain oder Creative Commons. Atmosphärische Bilder von Unsplash unter deren freier Lizenz. Attribution wird wo nötig angezeigt." },
  { h: "Deine Rechte", p: "Du kannst jederzeit Auskunft, Korrektur oder Löschung der über dich gespeicherten Daten verlangen. Sende uns deine Anfrage über das Kontaktformular — Antwort innerhalb von 14 Tagen." },
  { h: "Cookies", p: "Nur ein lokaler Speicherwert wird verwendet: deine Sprachwahl (\"slowblues-lang\"). Keine Tracking-Cookies." },
];

const SV: Block[] = [
  { h: "Vilka uppgifter sparar vi?", p: "Vi sparar bara din e-postadress om du prenumererar på nyhetsbrevet, och namn + meddelande om du skriver i gästboken eller kontaktformuläret. Vi använder en cookie för att komma ihåg ditt språkval." },
  { h: "Vad använder vi uppgifterna till?", p: "E-postadressen används uteslutande för att skicka det nyhetsbrev du bett om. Gästboksinlägg publiceras synligt på sidan. Vi säljer aldrig uppgifter till tredje part." },
  { h: "Inskickade konserter", p: "Skickar du in en konsert sparar vi ditt namn, din e-postadress och det meddelande du eventuellt skriver. Vi använder dem bara för att hantera det du skickat in, och de visas aldrig på sidan. De raderas 30 dagar efter evenemanget, och efter sju dagar om du inte bekräftar. Med länken i mejlet kan du när som helst ta bort konserten." },
  { h: "Feedback på Spela blues-kursen", p: "Det här är en helt egen funktion, skild från gästboken — kursfeedback sparas i en egen tabell och visas aldrig på gästbokssidan. Vi sparar ditt betyg, en valfri kommentar, namn, land och e-post (e-post visas aldrig offentligt — används bara för att skicka en raderingslänk om du anger en). Du väljer själv om din feedback ska visas offentligt eller hållas privat, synlig endast för redaktören. Du får en engångslänk för att radera din feedback när som helst; inget konto krävs." },
  { h: "Analys", p: "Vi använder anonymiserad besöksstatistik (utan cookies som identifierar dig) för att förstå vilka artiklar folk läser. Ingen personlig profil byggs upp." },
  { h: "Bilder och upphovsrätt", p: "Alla historiska bilder hämtas från Library of Congress, Wikimedia Commons och andra offentliga arkiv under Public Domain eller Creative Commons. Atmosfärbilder kommer från Unsplash under deras fria licens. Attribution visas där det krävs." },
  { h: "Dina rättigheter", p: "Du kan när som helst begära insyn i, rättelse av eller radering av uppgifter vi har om dig. Hör av dig via kontaktformuläret, så svarar vi inom 14 dagar." },
  { h: "Cookies", p: "Endast en lokal lagring används: ditt språkval (\"slowblues-lang\"). Inga spårningscookies." },
];

const PL: Block[] = [
  { h: "Jakie dane przechowujemy?", p: "Przechowujemy wyłącznie Twój adres e-mail, jeśli zapiszesz się na newsletter, oraz imię i wiadomość, jeśli wpiszesz się do księgi gości lub użyjesz formularza kontaktowego. Używamy jednej lokalnej wartości, aby zapamiętać wybrany przez Ciebie język." },
  { h: "Do czego wykorzystujemy te dane?", p: "Adres e-mail jest wykorzystywany wyłącznie do wysyłania newslettera, na który się zapisałeś/aś. Wpisy w księdze gości są publikowane jawnie na stronie. Nigdy nie sprzedajemy danych stronom trzecim." },
  { h: "Zgłoszone koncerty", p: "Jeśli zgłosisz koncert, przechowujemy Twoje imię i nazwisko, adres e-mail oraz ewentualną wiadomość. Używamy ich tylko do obsługi zgłoszenia i nigdy nie pokazujemy ich na stronie. Usuwamy je 30 dni po wydarzeniu, a po siedmiu dniach, jeśli nie potwierdzisz zgłoszenia. Link w e-mailu pozwala w każdej chwili usunąć koncert." },
  { h: "Opinie o kursie Graj bluesa", p: "To osobna funkcja, oddzielona od księgi gości — opinie o kursie są przechowywane we własnej tabeli i nigdy nie są wyświetlane na stronie księgi gości. Przechowujemy Twoją ocenę, opcjonalny komentarz, imię, kraj i e-mail (e-mail nigdy nie jest widoczny publicznie — służy jedynie do wysłania linku do usunięcia, jeśli go podasz). Sam/a decydujesz, czy Twoja opinia ma być widoczna publicznie, czy pozostać prywatna, widoczna tylko dla redaktora. Otrzymasz jednorazowy link, aby w każdej chwili usunąć swoją opinię; konto nie jest wymagane." },
  { h: "Statystyki", p: "Korzystamy z anonimowych statystyk odwiedzin (bez plików cookie identyfikujących Cię), aby zrozumieć, które artykuły czytają użytkownicy. Nie tworzymy żadnego profilu osobowego." },
  { h: "Zdjęcia i prawa autorskie", p: "Wszystkie zdjęcia historyczne pochodzą z Library of Congress, Wikimedia Commons i innych publicznych archiwów w ramach domeny publicznej lub Creative Commons. Zdjęcia klimatyczne pochodzą z Unsplash na podstawie ich darmowej licencji. Podanie autora widnieje tam, gdzie jest to wymagane." },
  { h: "Twoje prawa", p: "W każdej chwili możesz poprosić o dostęp do, poprawienie lub usunięcie danych, które o Tobie przechowujemy. Napisz do nas przez formularz kontaktowy, a odpowiemy w ciągu 14 dni." },
  { h: "Pliki cookie", p: "Wykorzystywana jest tylko jedna lokalna wartość: Twój wybór języka (\"slowblues-lang\"). Brak plików cookie śledzących." },
];

const CONTENT: Record<"no" | "en" | "sv" | "de" | "pl", Block[]> = { no: NO, en: EN, sv: SV, de: DE, pl: PL };
