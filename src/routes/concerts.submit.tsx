import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Send } from "lucide-react";
import { PageHero, PageShell } from "@/components/PageShell";
import { IMG } from "@/data/images";
import { tr, useI18n } from "@/i18n";
import { addDays, countryLabel, localNow } from "@/lib/concerts";
import { submitConcert } from "@/lib/concertSubmissions.functions";
import { SENDERS, SUBMISSION_COUNTRIES, submissionSchema, type Sender, type SubmissionInput } from "@/lib/concertSubmissions";
import { pageHead } from "@/lib/pageSeo";

export const Route = createFileRoute("/concerts/submit")({
  component: SubmitConcertPage,
  head: () => pageHead("/concerts/submit", "en"),
});

const EMPTY = {
  title: "",
  artist: "",
  organiser: "",
  venue: "",
  city: "",
  country: "",
  date: "",
  endDate: "",
  time: "",
  link: "",
  tickets: "",
  name: "",
  email: "",
  note: "",
  website: "",
};
type Fields = typeof EMPTY;

// Which field to mark when the checks turn something down.
const FIELD_OF: Record<string, keyof Fields> = {
  title: "title",
  artist_name: "artist",
  organiser: "organiser",
  venue: "venue",
  city: "city",
  country: "country",
  event_date: "date",
  end_date: "endDate",
  start_time: "time",
  source_url: "link",
  ticket_url: "tickets",
  contact_name: "name",
  contact_email: "email",
  note: "note",
};

const LABEL = "text-[10px] tracking-[0.25em] text-gold uppercase block mb-1.5";
const INPUT = "w-full bg-background border border-border rounded-md px-3 py-2 focus:border-gold outline-none [color-scheme:dark]";

type Status =
  | { is: "idle" | "sending" | "failed" | "too_many" | "invalid" }
  | { is: "duplicate"; title: string; path: string }
  | { is: "sent"; next: "email" | "editor" };

export function SubmitConcertPage() {
  const { lang } = useI18n();
  const [sender, setSender] = useState<Sender>("band");
  const [f, setF] = useState<Fields>(EMPTY);
  const [jam, setJam] = useState(false);
  const [free, setFree] = useState(false);
  const [consent, setConsent] = useState(false);
  const [bad, setBad] = useState<(keyof Fields)[]>([]);
  const [status, setStatus] = useState<Status>({ is: "idle" });
  const openedAt = useRef(0);
  const message = useRef<HTMLDivElement>(null);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);
  useEffect(() => {
    if (status.is !== "idle" && status.is !== "sending") message.current?.focus();
  }, [status]);

  const festival = sender === "festival";
  const isJam = jam && !festival;
  const today = localNow().date;

  const send = async (confirmed: boolean) => {
    if (status.is === "sending") return;
    const input: SubmissionInput = {
      sender,
      event_type: festival ? "festival" : isJam ? "jam" : "concert",
      title: f.title.trim() || (festival || isJam ? "" : f.artist),
      artist_name: f.artist,
      organiser: festival ? "" : f.organiser,
      venue: f.venue,
      city: f.city,
      country: f.country as SubmissionInput["country"],
      event_date: f.date,
      end_date: festival && f.endDate !== f.date ? f.endDate : "",
      start_time: f.time,
      ticket_url: f.tickets,
      ticket_status: free ? "free" : null,
      source_url: f.link,
      contact_name: f.name,
      contact_email: f.email,
      note: f.note,
      locale: lang,
      confirmed,
      website: f.website,
      elapsed_ms: Date.now() - openedAt.current,
    };
    const checked = submissionSchema.safeParse(input);
    if (!checked.success) {
      setBad(checked.error.issues.map((i) => (i.path[0] === "title" && !festival && !f.title.trim() && !isJam ? "artist" : FIELD_OF[String(i.path[0])])));
      setStatus({ is: "invalid" });
      return;
    }
    setBad([]);
    setStatus({ is: "sending" });
    try {
      const result = await submitConcert({ data: input });
      if (result.ok) setStatus({ is: "sent", next: result.next });
      else if (result.reason === "duplicate") setStatus({ is: "duplicate", title: result.title, path: result.path });
      else setStatus({ is: "too_many" });
    } catch {
      setStatus({ is: "failed" });
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void send(false);
  };

  const another = () => {
    setF({ ...EMPTY, name: f.name, email: f.email, organiser: f.organiser, link: f.link, country: f.country, ...(sender === "band" ? { artist: f.artist } : { venue: f.venue, city: f.city }) });
    setJam(false);
    setFree(false);
    setStatus({ is: "idle" });
  };

  const field = (key: keyof Fields, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, hint?: ReactNode) => (
    <div>
      <label htmlFor={`concert-${key}`} className={LABEL}>
        {label}
        {!props.required && <span className="text-muted-foreground"> ({tr(lang, { no: "valgfritt", en: "optional", sv: "valfritt", de: "optional", pl: "opcjonalnie" })})</span>}
      </label>
      <input
        id={`concert-${key}`}
        value={f[key]}
        onChange={(e) => setF({ ...f, [key]: e.target.value })}
        maxLength={120}
        className={`${INPUT} ${bad.includes(key) ? "border-destructive" : ""}`}
        aria-invalid={bad.includes(key) || undefined}
        aria-describedby={hint ? `concert-${key}-hint` : undefined}
        {...props}
      />
      {hint && (
        <p id={`concert-${key}-hint`} className="text-[11px] text-muted-foreground mt-1">
          {hint}
        </p>
      )}
    </div>
  );

  const senderLabel: Record<Sender, string> = {
    band: tr(lang, { no: "Band eller artist", en: "Band or artist", sv: "Band eller artist", de: "Band oder Künstler", pl: "Zespół lub artysta" }),
    club: tr(lang, { no: "Klubb eller arrangør", en: "Club or promoter", sv: "Klubb eller arrangör", de: "Club oder Veranstalter", pl: "Klub lub organizator" }),
    festival: tr(lang, { no: "Festival", en: "Festival", sv: "Festival", de: "Festival", pl: "Festiwal" }),
  };

  return (
    <PageShell hideMerchCta>
      <PageHero
        eyebrow={tr(lang, { no: "Konserter & festivaler", en: "Concerts & Festivals", sv: "Konserter & festivaler", de: "Konzerte & Festivals", pl: "Koncerty i festiwale" })}
        title={tr(lang, { no: "Send inn en konsert", en: "Submit a concert", sv: "Skicka in en konsert", de: "Konzert eintragen", pl: "Zgłoś koncert" })}
        lead={tr(lang, {
          no: "Spiller du blues, driver du en klubb eller lager du festival? Fortell oss når og hvor, så hjelper vi folk med å finne veien. Det koster ingenting.",
          en: "Do you play the blues, run a club or put on a festival? Tell us when and where, and we'll help people find their way there. It costs nothing.",
          sv: "Spelar du blues, driver du en klubb eller ordnar du en festival? Berätta när och var, så hjälper vi folk att hitta dit. Det kostar ingenting.",
          de: "Spielst du Blues, führst du einen Club oder machst du ein Festival? Sag uns wann und wo, und wir helfen den Leuten, hinzufinden. Es kostet nichts.",
          pl: "Grasz bluesa, prowadzisz klub albo organizujesz festiwal? Napisz, kiedy i gdzie, a pomożemy ludziom tam trafić. To nic nie kosztuje.",
        })}
        img={IMG.crowd}
      />
      <section className="max-w-3xl mx-auto px-6 py-12">
        {status.is === "sent" ? (
          <div ref={message} tabIndex={-1} role="status" className="bg-card/60 border border-border rounded-xl p-6 space-y-4 outline-none">
            <h2 className="font-display text-2xl text-gold">
              {status.next === "email"
                ? tr(lang, { no: "Sjekk e-posten din", en: "Check your email", sv: "Kolla din mejl", de: "Schau in deine E-Mails", pl: "Sprawdź swoją pocztę" })
                : tr(lang, { no: "Takk, den er mottatt", en: "Thanks, we've got it", sv: "Tack, den är mottagen", de: "Danke, ist angekommen", pl: "Dziękujemy, dotarło" })}
            </h2>
            <p className="text-foreground/85">
              {status.next === "email"
                ? tr(lang, {
                    no: `Vi har sendt en lenke til ${f.email}. Åpne den og trykk på knappen, så legges det ut på siden. Finner du den ikke, så se i søppelposten.`,
                    en: `We have sent a link to ${f.email}. Open it and press the button to put it on the site. If you can't find it, look in your spam folder.`,
                    sv: `Vi har skickat en länk till ${f.email}. Öppna den och tryck på knappen, så läggs det ut på sidan. Hittar du den inte, titta i skräpposten.`,
                    de: `Wir haben einen Link an ${f.email} geschickt. Öffne ihn und drücke auf den Knopf, dann kommt es auf die Seite. Falls du ihn nicht findest, schau im Spam-Ordner nach.`,
                    pl: `Wysłaliśmy link na adres ${f.email}. Otwórz go i naciśnij przycisk, a wpis pojawi się na stronie. Jeśli go nie widzisz, zajrzyj do spamu.`,
                  })
                : tr(lang, {
                    no: "Kjell ser på den før den legges ut på siden.",
                    en: "Kjell will take a look at it before it goes on the site.",
                    sv: "Kjell tittar på den innan den läggs ut på sidan.",
                    de: "Kjell schaut es sich an, bevor es auf die Seite kommt.",
                    pl: "Kjell przejrzy zgłoszenie, zanim pojawi się na stronie.",
                  })}
            </p>
            <button type="button" onClick={another} className="px-5 py-2.5 rounded-md border border-border hover:border-gold">
              {tr(lang, { no: "Send inn en til", en: "Submit another", sv: "Skicka in en till", de: "Noch eins eintragen", pl: "Zgłoś kolejny" })}
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-5 bg-card/60 border border-border rounded-xl p-6">
            <fieldset>
              <legend className={LABEL}>{tr(lang, { no: "Hvem sender inn?", en: "Who is submitting?", sv: "Vem skickar in?", de: "Wer trägt ein?", pl: "Kto zgłasza?" })}</legend>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {SENDERS.map((s) => (
                  <label key={s} className="flex items-center gap-2 text-sm">
                    <input type="radio" name="sender" checked={sender === s} onChange={() => setSender(s)} className="accent-[var(--color-gold)]" />
                    {senderLabel[s]}
                  </label>
                ))}
              </div>
            </fieldset>

            {festival ? (
              <>
                {field("title", tr(lang, { no: "Festivalens navn", en: "Festival name", sv: "Festivalens namn", de: "Name des Festivals", pl: "Nazwa festiwalu" }), { required: true, maxLength: 150 })}
                {field("artist", tr(lang, { no: "Hvem spiller?", en: "Who is playing?", sv: "Vilka spelar?", de: "Wer spielt?", pl: "Kto gra?" }), { maxLength: 200 })}
              </>
            ) : (
              <>
                {field("artist", tr(lang, { no: "Band eller artist", en: "Band or artist", sv: "Band eller artist", de: "Band oder Künstler", pl: "Zespół lub artysta" }), { required: !isJam, maxLength: 150 })}
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={jam} onChange={(e) => setJam(e.target.checked)} className="accent-[var(--color-gold)]" />
                  {tr(lang, { no: "Dette er en bluesjam", en: "This is a blues jam", sv: "Det här är en bluesjam", de: "Das ist eine Bluesjam", pl: "To jest jam bluesowy" })}
                </label>
                {field(
                  "title",
                  tr(lang, { no: "Navn på kvelden", en: "Name of the event", sv: "Kvällens namn", de: "Name des Abends", pl: "Nazwa wydarzenia" }),
                  { required: isJam, maxLength: 150 },
                )}
                {field("organiser", tr(lang, { no: "Klubb eller arrangør", en: "Club or promoter", sv: "Klubb eller arrangör", de: "Club oder Veranstalter", pl: "Klub lub organizator" }), { required: sender === "club" })}
              </>
            )}

            <div className="grid sm:grid-cols-2 gap-5">
              {field("date", festival ? tr(lang, { no: "Første dag", en: "First day", sv: "Första dagen", de: "Erster Tag", pl: "Pierwszy dzień" }) : tr(lang, { no: "Dato", en: "Date", sv: "Datum", de: "Datum", pl: "Data" }), {
                type: "date",
                required: true,
                min: festival ? undefined : today,
                max: addDays(today, 730),
              })}
              {festival
                ? field("endDate", tr(lang, { no: "Siste dag", en: "Last day", sv: "Sista dagen", de: "Letzter Tag", pl: "Ostatni dzień" }), { type: "date", required: true, min: f.date || today })
                : field("time", tr(lang, { no: "Klokkeslett", en: "Start time", sv: "Klockslag", de: "Beginn", pl: "Godzina" }), { type: "time", required: true })}
              {field("venue", tr(lang, { no: "Spillested", en: "Venue", sv: "Spelställe", de: "Spielort", pl: "Miejsce" }), { required: !festival })}
              {field("city", tr(lang, { no: "By eller sted", en: "Town or city", sv: "Ort", de: "Ort", pl: "Miejscowość" }), { required: true, maxLength: 80 })}
              <div>
                <label htmlFor="concert-country" className={LABEL}>
                  {tr(lang, { no: "Land", en: "Country", sv: "Land", de: "Land", pl: "Kraj" })}
                </label>
                <select id="concert-country" required value={f.country} onChange={(e) => setF({ ...f, country: e.target.value })} className={INPUT}>
                  <option value="">{tr(lang, { no: "Velg land", en: "Choose a country", sv: "Välj land", de: "Land wählen", pl: "Wybierz kraj" })}</option>
                  {[...SUBMISSION_COUNTRIES]
                    .sort((a, b) => countryLabel(a, lang).localeCompare(countryLabel(b, lang), lang))
                    .map((c) => (
                      <option key={c} value={c}>
                        {countryLabel(c, lang)}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            {field(
              "link",
              tr(lang, { no: "Nettside om arrangementet", en: "Web page about the event", sv: "Webbsida om evenemanget", de: "Webseite zur Veranstaltung", pl: "Strona wydarzenia" }),
              { required: true, inputMode: "url", maxLength: 500, placeholder: "https://" },
              tr(lang, {
                no: "For eksempel klubbens side eller arrangementet på Facebook.",
                en: "For example the club's page or the event on Facebook.",
                sv: "Till exempel klubbens sida eller evenemanget på Facebook.",
                de: "Zum Beispiel die Seite des Clubs oder die Veranstaltung auf Facebook.",
                pl: "Na przykład strona klubu albo wydarzenie na Facebooku.",
              }),
            )}
            {field("tickets", tr(lang, { no: "Lenke til billetter", en: "Link to tickets", sv: "Länk till biljetter", de: "Link zu Tickets", pl: "Link do biletów" }), { inputMode: "url", maxLength: 500, placeholder: "https://" })}
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={free} onChange={(e) => setFree(e.target.checked)} className="accent-[var(--color-gold)]" />
              {tr(lang, { no: "Gratis inngang", en: "Free entry", sv: "Fri entré", de: "Eintritt frei", pl: "Wstęp wolny" })}
            </label>

            <div className="border-t border-border pt-5 grid sm:grid-cols-2 gap-5">
              {field("name", tr(lang, { no: "Navnet ditt", en: "Your name", sv: "Ditt namn", de: "Dein Name", pl: "Twoje imię i nazwisko" }), { required: true, maxLength: 100, autoComplete: "name" })}
              {field(
                "email",
                tr(lang, { no: "E-posten din", en: "Your email", sv: "Din e-post", de: "Deine E-Mail", pl: "Twój e-mail" }),
                { type: "email", required: true, maxLength: 255, autoComplete: "email" },
                tr(lang, { no: "Vises aldri på siden.", en: "Never shown on the site.", sv: "Visas aldrig på sidan.", de: "Wird nie auf der Seite gezeigt.", pl: "Nigdy nie pokazujemy go na stronie." }),
              )}
            </div>
            <div>
              <label htmlFor="concert-note" className={LABEL}>
                {tr(lang, { no: "Melding til Kjell", en: "Message to Kjell", sv: "Meddelande till Kjell", de: "Nachricht an Kjell", pl: "Wiadomość do Kjella" })}
                <span className="text-muted-foreground"> ({tr(lang, { no: "valgfritt", en: "optional", sv: "valfritt", de: "optional", pl: "opcjonalnie" })})</span>
              </label>
              <textarea id="concert-note" value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} rows={3} maxLength={1000} className={INPUT} aria-describedby="concert-note-hint" />
              <p id="concert-note-hint" className="text-[11px] text-muted-foreground mt-1">
                {tr(lang, {
                  no: "Skriver du noe her, leser Kjell det før konserten legges ut.",
                  en: "If you write something here, Kjell reads it before the concert goes on the site.",
                  sv: "Skriver du något här läser Kjell det innan konserten läggs ut.",
                  de: "Wenn du hier etwas schreibst, liest Kjell es, bevor das Konzert auf die Seite kommt.",
                  pl: "Jeśli coś tu napiszesz, Kjell przeczyta to przed publikacją koncertu.",
                })}
              </p>
            </div>

            {/* People don't see this field; robots fill it in. */}
            <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
              <label htmlFor="concert-website">Website</label>
              <input id="concert-website" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} />
            </div>

            <label className="flex items-start gap-2 text-xs text-muted-foreground">
              <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 accent-[var(--color-gold)]" />
              <span>
                {tr(lang, {
                  no: "Jeg samtykker til at Kjell Mersland lagrer navnet og e-posten min for å behandle innsendingen. De slettes 30 dager etter arrangementet.",
                  en: "I consent to Kjell Mersland storing my name and email to handle this submission. They are deleted 30 days after the event.",
                  sv: "Jag samtycker till att Kjell Mersland sparar mitt namn och min e-post för att hantera det jag skickar in. De raderas 30 dagar efter evenemanget.",
                  de: "Ich stimme zu, dass Kjell Mersland meinen Namen und meine E-Mail speichert, um den Eintrag zu bearbeiten. Sie werden 30 Tage nach der Veranstaltung gelöscht.",
                  pl: "Zgadzam się, aby Kjell Mersland przechowywał moje imię i nazwisko oraz e-mail w celu obsługi zgłoszenia. Dane są usuwane 30 dni po wydarzeniu.",
                })}{" "}
                <a href="/gdpr" className="text-gold hover:underline">
                  {tr(lang, { no: "Les mer om personvern", en: "Read more about privacy", sv: "Läs mer om integritet", de: "Mehr zum Datenschutz", pl: "Więcej o prywatności" })}
                </a>
              </span>
            </label>

            <div ref={message} tabIndex={-1} role="alert" className="outline-none text-sm">
              {status.is === "duplicate" && (
                <div className="border border-gold/50 rounded-md p-4 space-y-3">
                  <p>
                    {tr(lang, {
                      no: "Denne ser ut til å ligge på siden allerede:",
                      en: "This one seems to be on the site already:",
                      sv: "Den här verkar redan finnas på sidan:",
                      de: "Das steht anscheinend schon auf der Seite:",
                      pl: "Wygląda na to, że to już jest na stronie:",
                    })}{" "}
                    <a href={status.path} target="_blank" rel="noopener" className="text-gold underline underline-offset-4">
                      {status.title}
                    </a>
                  </p>
                  <button type="button" onClick={() => void send(true)} className="px-4 py-2 rounded-md border border-border hover:border-gold">
                    {tr(lang, { no: "Det er ikke den samme, send inn likevel", en: "It's not the same one, submit anyway", sv: "Det är inte samma, skicka in ändå", de: "Das ist nicht dasselbe, trotzdem eintragen", pl: "To nie to samo, zgłoś mimo to" })}
                  </button>
                </div>
              )}
              {status.is === "invalid" && (
                <p className="text-destructive">
                  {tr(lang, {
                    no: "Noe mangler eller er feil i feltene med rød kant. Datoen må være fram i tid, og lenker hører bare hjemme i lenkefeltene.",
                    en: "Something is missing or wrong in the fields with a red border. The date must be in the future, and links belong only in the link fields.",
                    sv: "Något saknas eller är fel i fälten med röd kant. Datumet måste vara framåt i tiden, och länkar hör bara hemma i länkfälten.",
                    de: "In den rot umrandeten Feldern fehlt etwas oder ist etwas falsch. Das Datum muss in der Zukunft liegen, und Links gehören nur in die Link-Felder.",
                    pl: "W polach z czerwoną ramką czegoś brakuje albo coś się nie zgadza. Data musi być w przyszłości, a linki wpisuj tylko w pola na linki.",
                  })}
                </p>
              )}
              {status.is === "too_many" && (
                <p className="text-destructive">
                  {tr(lang, {
                    no: "Det har kommet inn veldig mange konserter i dag. Prøv igjen i morgen.",
                    en: "A great many concerts have come in today. Please try again tomorrow.",
                    sv: "Det har kommit in väldigt många konserter i dag. Försök igen i morgon.",
                    de: "Heute sind sehr viele Konzerte eingegangen. Bitte versuch es morgen noch einmal.",
                    pl: "Dzisiaj wpłynęło bardzo dużo koncertów. Spróbuj ponownie jutro.",
                  })}
                </p>
              )}
              {status.is === "failed" && (
                <p className="text-destructive">
                  {tr(lang, {
                    no: "Det gikk ikke å sende. Prøv igjen om litt.",
                    en: "It couldn't be sent. Please try again in a little while.",
                    sv: "Det gick inte att skicka. Försök igen om en stund.",
                    de: "Das Senden hat nicht geklappt. Bitte versuch es gleich noch einmal.",
                    pl: "Nie udało się wysłać. Spróbuj ponownie za chwilę.",
                  })}
                </p>
              )}
            </div>

            <button disabled={status.is === "sending"} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-gold text-primary-foreground font-medium hover:bg-gold/90 disabled:opacity-60">
              <Send className="size-4" aria-hidden="true" />
              {status.is === "sending"
                ? tr(lang, { no: "Sender …", en: "Sending…", sv: "Skickar …", de: "Wird gesendet …", pl: "Wysyłanie…" })
                : tr(lang, { no: "Send inn", en: "Submit", sv: "Skicka in", de: "Eintragen", pl: "Zgłoś" })}
            </button>
          </form>
        )}
      </section>
    </PageShell>
  );
}
