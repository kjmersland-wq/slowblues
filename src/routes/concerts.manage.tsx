import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageHero, PageShell } from "@/components/PageShell";
import { tr, useI18n } from "@/i18n";
import { formatConcertDays, placeLine } from "@/lib/concerts";
import { confirmSubmission, getSubmission, withdrawSubmission, type ManagedSubmission } from "@/lib/concertSubmissions.functions";

// The page behind the links in the emails. The key is in the "#" part of the address.
// This runs before the visitor counters and takes it out of the address, so they never see it.
const TAKE_KEY = `window.__concertKey=location.hash.slice(1);history.replaceState(history.state,"",location.pathname+location.search)`;

export const Route = createFileRoute("/concerts/manage")({
  component: ManageConcertPage,
  head: () => ({ meta: [{ title: "Your concert — SlowBlues" }, { name: "robots", content: "noindex" }, { name: "referrer", content: "no-referrer" }], scripts: [{ children: TAKE_KEY }] }),
});

const BUTTON = "px-5 py-2.5 rounded-md font-medium disabled:opacity-60";

function ManageConcertPage() {
  const { lang } = useI18n();
  const [token, setToken] = useState("");
  const [concert, setConcert] = useState<ManagedSubmission | null>();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [askRemove, setAskRemove] = useState(false);

  useEffect(() => {
    const key = (window as { __concertKey?: string }).__concertKey ?? "";
    setToken(key);
    if (!/^[0-9a-f-]{36}$/.test(key)) return setConcert(null);
    getSubmission({ data: { token: key } }).then(setConcert, () => setFailed(true));
  }, []);

  const run = async (action: typeof confirmSubmission | typeof withdrawSubmission) => {
    setBusy(true);
    setFailed(false);
    try {
      setConcert(await action({ data: { token } }));
      setAskRemove(false);
    } catch {
      setFailed(true);
    }
    setBusy(false);
  };

  const canPublish = concert && !concert.over && (concert.status === "unconfirmed" || (concert.editor && concert.status === "pending"));
  const canRemove = concert && (concert.status === "published" || concert.status === "pending" || concert.status === "unconfirmed");

  const text = (c: ManagedSubmission) => {
    if (c.status === "published")
      return tr(lang, { no: "Den ligger ute på siden nå.", en: "It is on the site now.", sv: "Den ligger ute på sidan nu.", de: "Es steht jetzt auf der Seite.", pl: "Wpis jest już na stronie." });
    if (c.status === "withdrawn" || c.status === "rejected")
      return tr(lang, { no: "Den ligger ikke på siden.", en: "It is not on the site.", sv: "Den ligger inte på sidan.", de: "Es steht nicht auf der Seite.", pl: "Wpisu nie ma na stronie." });
    if (c.over)
      return tr(lang, { no: "Datoen er passert, så den kan ikke legges ut.", en: "The date has passed, so it can't be published.", sv: "Datumet har passerat, så den kan inte läggas ut.", de: "Das Datum ist vorbei, deshalb kann es nicht veröffentlicht werden.", pl: "Termin już minął, więc nie można tego opublikować." });
    if (c.status === "pending" && !c.editor)
      return tr(lang, {
        no: "Takk for bekreftelsen! Kjell tar en titt før den legges ut.",
        en: "Thanks for confirming! Kjell will take a look before it goes on the site.",
        sv: "Tack för bekräftelsen! Kjell tar en titt innan den läggs ut.",
        de: "Danke für die Bestätigung! Kjell schaut noch darüber, bevor es auf die Seite kommt.",
        pl: "Dziękujemy za potwierdzenie! Kjell rzuci okiem, zanim wpis pojawi się na stronie.",
      });
    return tr(lang, { no: "Stemmer alt? Trykk på knappen, så legges den ut.", en: "Is everything right? Press the button to publish it.", sv: "Stämmer allt? Tryck på knappen, så läggs den ut.", de: "Stimmt alles? Drücke auf den Knopf, dann wird es veröffentlicht.", pl: "Wszystko się zgadza? Naciśnij przycisk, aby opublikować." });
  };

  return (
    <PageShell hideMerchCta>
      <PageHero
        eyebrow={tr(lang, { no: "Konserter & festivaler", en: "Concerts & Festivals", sv: "Konserter & festivaler", de: "Konzerte & Festivals", pl: "Koncerty i festiwale" })}
        title={tr(lang, { no: "Konserten din", en: "Your concert", sv: "Din konsert", de: "Dein Konzert", pl: "Twój koncert" })}
        lead={tr(lang, {
          no: "Her legger du ut konserten, og her kan du fjerne den igjen hvis planene endrer seg.",
          en: "Publish your concert here, and take it off again if plans change.",
          sv: "Här lägger du ut konserten, och här kan du ta bort den igen om planerna ändras.",
          de: "Hier veröffentlichst du dein Konzert, und hier nimmst du es wieder herunter, falls sich etwas ändert.",
          pl: "Tutaj opublikujesz swój koncert i tutaj go usuniesz, jeśli plany się zmienią.",
        })}
      />
      <section className="max-w-3xl mx-auto px-6 py-12">
        <div className="bg-card/60 border border-border rounded-xl p-6 space-y-4" aria-live="polite">
          {concert === undefined && !failed && <p>{tr(lang, { no: "Henter …", en: "Loading…", sv: "Hämtar …", de: "Wird geladen …", pl: "Wczytywanie…" })}</p>}
          {concert === null && (
            <p>
              {tr(lang, {
                no: "Vi finner ikke denne konserten. Åpne lenken i e-posten en gang til. Den må bekreftes innen sju dager, og etter det må du sende den inn på nytt.",
                en: "We can't find this concert. Open the link in the email once more. It must be confirmed within seven days, and after that you need to submit it again.",
                sv: "Vi hittar inte den här konserten. Öppna länken i mejlet en gång till. Den måste bekräftas inom sju dagar, och efter det behöver du skicka in den igen.",
                de: "Wir finden dieses Konzert nicht. Öffne den Link in der E-Mail noch einmal. Es muss innerhalb von sieben Tagen bestätigt werden, danach musst du es neu eintragen.",
                pl: "Nie znajdujemy tego koncertu. Otwórz link z e-maila jeszcze raz. Zgłoszenie trzeba potwierdzić w ciągu siedmiu dni, a potem trzeba je wysłać od nowa.",
              })}
            </p>
          )}
          {concert && (
            <>
              <div>
                <h2 className="font-display text-2xl text-gold">{concert.title}</h2>
                {concert.artist_name && concert.artist_name !== concert.title && <p>{concert.artist_name}</p>}
                <p className="text-foreground/85">{[formatConcertDays(concert, lang), concert.start_time].filter(Boolean).join(", ")}</p>
                <p className="text-foreground/85">{placeLine(concert, lang, true)}</p>
              </div>
              <p>{text(concert)}</p>
              <div className="flex flex-wrap items-center gap-3">
                {canPublish && (
                  <button type="button" disabled={busy} onClick={() => void run(confirmSubmission)} className={`${BUTTON} bg-gold text-primary-foreground hover:bg-gold/90`}>
                    {tr(lang, { no: "Legg ut konserten", en: "Publish the concert", sv: "Lägg ut konserten", de: "Konzert veröffentlichen", pl: "Opublikuj koncert" })}
                  </button>
                )}
                {concert.status === "published" && (
                  <a href={`/concerts/${concert.slug}`} className={`${BUTTON} bg-gold text-primary-foreground hover:bg-gold/90`}>
                    {tr(lang, { no: "Se konserten", en: "See the concert", sv: "Se konserten", de: "Konzert ansehen", pl: "Zobacz koncert" })}
                  </a>
                )}
                {canRemove && (
                  <button type="button" disabled={busy} onClick={() => (askRemove ? void run(withdrawSubmission) : setAskRemove(true))} className={`${BUTTON} border border-border hover:border-gold`}>
                    {askRemove
                      ? tr(lang, { no: "Ja, fjern den for godt", en: "Yes, remove it for good", sv: "Ja, ta bort den för gott", de: "Ja, endgültig entfernen", pl: "Tak, usuń na stałe" })
                      : tr(lang, { no: "Fjern konserten", en: "Remove the concert", sv: "Ta bort konserten", de: "Konzert entfernen", pl: "Usuń koncert" })}
                  </button>
                )}
              </div>
            </>
          )}
          {failed && (
            <p role="alert" className="text-destructive">
              {tr(lang, { no: "Noe gikk galt. Prøv igjen om litt.", en: "Something went wrong. Please try again in a little while.", sv: "Något gick fel. Försök igen om en stund.", de: "Etwas ist schiefgelaufen. Bitte versuch es gleich noch einmal.", pl: "Coś poszło nie tak. Spróbuj ponownie za chwilę." })}
            </p>
          )}
        </div>
      </section>
    </PageShell>
  );
}
