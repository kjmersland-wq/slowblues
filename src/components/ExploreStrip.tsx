import { Link } from "@tanstack/react-router";
import { HelpCircle, Radio } from "lucide-react";
import { localizedPath } from "@/lib/locale";
import { useI18n, tr } from "@/i18n";

/** Footer strip that sends readers on to the quiz and the radio. */
export function ExploreStrip() {
  const { lang } = useI18n();
  const button = "inline-flex items-center gap-2 px-4 py-2 rounded-md border border-gold/40 text-gold hover:bg-gold hover:text-primary-foreground transition text-sm font-medium";
  return (
    <div className="border-t border-gold/20 bg-gold/5">
      <div className="max-w-7xl mx-auto px-6 py-7 flex flex-col md:flex-row items-center justify-center md:justify-between gap-5 text-center md:text-left">
        <p className="font-display text-lg md:text-xl text-foreground/90">
          {tr(lang, {
            no: "Reisen fortsetter — test røttene dine eller skru på radioen.",
            en: "Continue the journey — test your roots or tune in.",
            sv: "Resan fortsätter — testa dina rötter eller slå på radion.",
            de: "Die Reise geht weiter — teste deine Wurzeln oder schalte ein.",
            pl: "Podróż trwa — sprawdź swoje korzenie albo włącz radio.",
          })}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link to={localizedPath("/quiz", lang) as any} className={button}>
            <HelpCircle className="size-4" aria-hidden="true" />
            {tr(lang, { no: "Ta bluesquizen", en: "Take the Blues Quiz", sv: "Gör bluesquizet", de: "Zum Blues-Quiz", pl: "Rozwiąż quiz bluesowy" })}
          </Link>
          <Link to={localizedPath("/radio", lang) as any} className={button}>
            <Radio className="size-4" aria-hidden="true" />
            {tr(lang, { no: "Hør på bluesradio", en: "Listen to Blues Radio", sv: "Lyssna på bluesradio", de: "Blues-Radio hören", pl: "Słuchaj radia bluesowego" })}
          </Link>
        </div>
      </div>
    </div>
  );
}
