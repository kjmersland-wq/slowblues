import { Globe2 } from "lucide-react";
import { useI18n, type Lang } from "@/i18n";

// Inline version of the former full-screen "A New Chapter" modal. Rendered
// only on /about -- never as an overlay, never on artist/history/review pages.
type Copy = {
  title: string;
  greeting: string;
  intro: string;
  newChapter: string;
  thanks: string;
  signature: string;
  polishBadge: string;
  polishNote: string;
  personalNote: string;
};

const COPY: Record<Lang, Copy> = {
  en: {
    title: "A New Chapter for Slow-Blues",
    greeting: "Hello friends,",
    intro: "I want to personally let you know that Slow-Blues is coming with me: I am moving from Norway to Warsaw, Poland.",
    newChapter: "At the same time, this opens a new and exciting chapter for Slow-Blues as a more international blues platform.",
    thanks: "Thank you so much for being part of this journey.",
    signature: "— Kjell Mersland",
    polishBadge: "Now available in Polish",
    polishNote: "I have now also added Polish language support to the website as part of the move to Warsaw, Poland.",
    personalNote: "A personal note",
  },
  no: {
    title: "Et nytt kapittel for Slow-Blues",
    greeting: "Hei venner,",
    intro: "Jeg vil personlig fortelle dere at Slow-Blues blir med meg på flyttelasset: Jeg flytter fra Norge til Warszawa i Polen.",
    newChapter: "Samtidig åpner dette et nytt og spennende kapittel for Slow-Blues som en mer internasjonal blues-plattform.",
    thanks: "Tusen takk for at du er en del av denne reisen.",
    signature: "— Kjell Mersland",
    polishBadge: "Nå tilgjengelig på polsk",
    polishNote: "Jeg har nå også lagt til polsk språkstøtte på nettsiden, som en del av flyttingen til Warszawa i Polen.",
    personalNote: "En personlig hilsen",
  },
  sv: {
    title: "Ett nytt kapitel för Slow-Blues",
    greeting: "Hej vänner,",
    intro: "Jag vill personligen berätta att Slow-Blues följer med mig: Jag flyttar från Norge till Warszawa i Polen.",
    newChapter: "Samtidigt öppnar detta ett nytt och spännande kapitel för Slow-Blues som en mer internationell bluesplattform.",
    thanks: "Tack så mycket för att du är en del av denna resa.",
    signature: "— Kjell Mersland",
    polishBadge: "Nu tillgängligt på polska",
    polishNote: "Jag har nu också lagt till polskt språkstöd på webbplatsen, som en del av flytten till Warszawa i Polen.",
    personalNote: "En personlig hälsning",
  },
  de: {
    title: "Ein neues Kapitel für Slow-Blues",
    greeting: "Hallo Freunde,",
    intro: "Ich möchte euch persönlich mitteilen, dass Slow-Blues mit mir umzieht: Ich ziehe von Norwegen nach Warschau in Polen.",
    newChapter: "Gleichzeitig eröffnet dies ein neues und spannendes Kapitel für Slow-Blues als internationalere Blues-Plattform.",
    thanks: "Vielen Dank, dass ihr Teil dieser Reise seid.",
    signature: "— Kjell Mersland",
    polishBadge: "Jetzt auf Polnisch verfügbar",
    polishNote: "Ich habe nun als Teil des Umzugs nach Warschau auch polnische Sprachunterstützung hinzugefügt.",
    personalNote: "Eine persönliche Nachricht",
  },
  pl: {
    title: "Nowy rozdział Slow-Blues",
    greeting: "Witajcie przyjaciele,",
    intro: "Chcę osobiście poinformować, że Slow-Blues przenosi się razem ze mną: przeprowadzam się z Norwegii do Warszawy w Polsce.",
    newChapter: "Jednocześnie otwiera to nowy i ekscytujący rozdział dla Slow-Blues jako bardziej międzynarodowej platformy bluesowej.",
    thanks: "Bardzo dziękuję, że jesteście częścią tej podróży.",
    signature: "— Kjell Mersland",
    polishBadge: "Teraz dostępne po polsku",
    polishNote: "W ramach przeprowadzki do Warszawy dodałem teraz również wsparcie języka polskiego na stronie.",
    personalNote: "Osobista wiadomość",
  },
};


export function MigrationNotice() {
  const { lang } = useI18n();
  const t = COPY[lang] ?? COPY.en;
  return (
    <section
      id="moved"
      className="rounded-2xl border border-gold/30 p-6 sm:p-8"
      style={{ background: "radial-gradient(120% 80% at 50% 0%, rgba(60,30,30,0.35) 0%, rgba(12,16,32,0.9) 60%)" }}
      aria-labelledby="moved-title"
    >
      <div className="text-[10px] tracking-[0.32em] uppercase text-gold/90 mb-2">{t.personalNote}</div>
      <h2 id="moved-title" className="font-display text-2xl text-gold mb-4">{t.title}</h2>
      <div className="space-y-3 text-[15px] leading-relaxed text-foreground/90">
        <p className="text-gold/90 font-medium">{t.greeting}</p>
        <p>{t.intro}</p>
        <p>{t.newChapter}</p>
        <p>{t.thanks}</p>
        <p className="font-display text-lg text-gold">{t.signature}</p>
      </div>
      <div className="mt-5 flex items-start gap-3 rounded-xl border border-gold/25 p-4 bg-gold/5">
        <Globe2 className="size-4 text-gold mt-1 shrink-0" aria-hidden="true" />
        <div>
          <div className="text-[10px] tracking-[0.28em] uppercase text-gold mb-1">{t.polishBadge}</div>
          <p className="text-sm text-foreground/85 italic">"{t.polishNote}"</p>
        </div>
      </div>
    </section>
  );
}
