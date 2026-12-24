import { useI18n, tr } from "@/i18n";

/**
 * Front-page notice about the new legal texts. The terms (section 7) promise
 * notice at least 14 days before material changes take effect, so publish this
 * no later than 14 days before EFFECTIVE_DATE, or move the date. The notice
 * hides itself once the date arrives.
 */
const EFFECTIVE_DATE = "2027-01-15";

export function LegalChangeNotice() {
  const { lang } = useI18n();
  const effective = new Date(`${EFFECTIVE_DATE}T00:00:00Z`);
  if (Date.now() >= effective.getTime()) return null;

  const locale = { no: "nb-NO", en: "en-GB", sv: "sv-SE", de: "de-DE", pl: "pl-PL" }[lang];
  const date = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(effective);

  return (
    <aside aria-labelledby="legal-change-title" className="max-w-4xl mx-auto px-6 pt-10">
      <div className="rounded-lg border border-gold/30 bg-card/50 p-5 text-sm leading-relaxed">
        <h2 id="legal-change-title" className="font-display text-lg text-gold mb-2">
          {tr(lang, {
            no: `Nye vilkår fra ${date}`,
            en: `New terms from ${date}`,
            sv: `Nya villkor från ${date}`,
            de: `Neue Bedingungen ab ${date}`,
            pl: `Nowe warunki od ${date}`,
          })}
        </h2>
        <p className="text-foreground/85">
          {tr(lang, {
            no: "Slow-Blues blir med meg til Polen. Fra denne datoen er det jeg, Kjell Mersland, som står bak Slow-Blues.com, ikke lenger KM TECH LABS. Vilkårene følger da polsk rett, og klager om personvern kan sendes til det polske datatilsynet, UODO. Hvilke opplysninger vi lagrer og hva vi bruker dem til, er det samme som før. Er du forbruker, beholder du rettighetene loven gir deg der du bor.",
            en: "Slow-Blues is coming with me to Poland. From this date, Slow-Blues.com is run by me, Kjell Mersland, and no longer by KM TECH LABS. The terms will then follow Polish law, and privacy complaints can go to the Polish data protection office, UODO. What we store about you and what we use it for stays the same. If you are a consumer, you keep the rights the law gives you where you live.",
            sv: "Slow-Blues följer med mig till Polen. Från detta datum är det jag, Kjell Mersland, som står bakom Slow-Blues.com, inte längre KM TECH LABS. Villkoren följer då polsk rätt, och klagomål om integritet kan skickas till den polska dataskyddsmyndigheten, UODO. Vilka uppgifter vi lagrar och vad vi använder dem till är detsamma som förut. Är du konsument behåller du de rättigheter lagen ger dig där du bor.",
            de: "Slow-Blues kommt mit mir nach Polen. Ab diesem Datum stehe ich, Kjell Mersland, hinter Slow-Blues.com und nicht mehr KM TECH LABS. Die Bedingungen unterliegen dann polnischem Recht, und Datenschutzbeschwerden können an die polnische Datenschutzbehörde UODO gerichtet werden. Welche Daten wir speichern und wofür wir sie nutzen, bleibt gleich. Als Verbraucher behalten Sie die Rechte, die Ihnen das Gesetz an Ihrem Wohnort gibt.",
            pl: "Slow-Blues przenosi się ze mną do Polski. Od tego dnia Slow-Blues.com prowadzę ja, Kjell Mersland, a nie KM TECH LABS. Warunki będą podlegać prawu polskiemu, a skargi dotyczące ochrony danych można kierować do Prezesa Urzędu Ochrony Danych Osobowych (UODO). To, jakie dane przechowujemy i do czego ich używamy, się nie zmienia. Jeśli jesteś konsumentem, zachowujesz prawa, które daje Ci prawo w miejscu zamieszkania.",
          })}{" "}
          <a href="/contact" className="text-gold hover:underline">
            {tr(lang, { no: "Spørsmål? Skriv til meg.", en: "Questions? Write to me.", sv: "Frågor? Skriv till mig.", de: "Fragen? Schreiben Sie mir.", pl: "Pytania? Napisz do mnie." })}
          </a>
        </p>
      </div>
    </aside>
  );
}
