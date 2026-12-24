import { useEffect, useId, useRef, useState } from "react";
import { Smartphone, Share, X } from "lucide-react";
import { useI18n, type Lang } from "@/i18n";
import { isOpenedFromHomeScreen, mobilePlatform, type MobilePlatform } from "@/lib/homeScreen";

type Copy = {
  button: string;
  title: string;
  intro: string;
  close: string;
  steps: Record<MobilePlatform, string[]>;
  hint: Record<MobilePlatform, string>;
};

// Menu names are the ones Apple and Google use in each language.
const COPY: Record<Lang, Copy> = {
  no: {
    button: "Legg til på Hjem-skjermen",
    title: "Ha bluesen på Hjem-skjermen",
    intro: "Så er SlowBlues bare et trykk unna.",
    close: "Lukk",
    steps: {
      ios: [
        "Trykk på Del. Ser du den ikke, trykk først på menyknappen ved adressefeltet.",
        "Bla nedover og velg «Legg til på Hjem-skjermen».",
        "Trykk på «Legg til».",
      ],
      android: [
        "Åpne menyen i nettleseren.",
        "Velg «Installer og opprett snarvei» eller «Legg til på startsiden».",
        "Bekreft, så ligger ikonet klart.",
      ],
    },
    hint: {
      ios: "Kom du hit fra Facebook eller Instagram? Åpne siden i Safari først.",
      android: "Kom du hit fra Facebook eller Instagram? Åpne siden i Chrome først.",
    },
  },
  en: {
    button: "Add to Home Screen",
    title: "Keep the blues on your Home Screen",
    intro: "SlowBlues will be just one tap away.",
    close: "Close",
    steps: {
      ios: [
        "Tap Share. If you can't see it, tap the menu button by the address bar first.",
        "Scroll down and choose “Add to Home Screen”.",
        "Tap “Add”.",
      ],
      android: [
        "Open your browser's menu.",
        "Choose “Install and create shortcut” or “Add to Home screen”.",
        "Confirm, and the icon is ready.",
      ],
    },
    hint: {
      ios: "Came here from Facebook or Instagram? Open the page in Safari first.",
      android: "Came here from Facebook or Instagram? Open the page in Chrome first.",
    },
  },
  sv: {
    button: "Lägg till på hemskärmen",
    title: "Ha bluesen på hemskärmen",
    intro: "Då är SlowBlues bara ett tryck bort.",
    close: "Stäng",
    steps: {
      ios: [
        "Tryck på Dela. Ser du inte knappen, tryck först på menyknappen vid adressfältet.",
        "Bläddra nedåt och välj ”Lägg till på hemskärmen”.",
        "Tryck på ”Lägg till”.",
      ],
      android: [
        "Öppna webbläsarens meny.",
        "Välj ”Installera och skapa genväg” eller ”Lägg till på startskärmen”.",
        "Bekräfta, så är ikonen på plats.",
      ],
    },
    hint: {
      ios: "Kom du hit från Facebook eller Instagram? Öppna sidan i Safari först.",
      android: "Kom du hit från Facebook eller Instagram? Öppna sidan i Chrome först.",
    },
  },
  de: {
    button: "Zum Home-Bildschirm",
    title: "Hol dir den Blues auf den Home-Bildschirm",
    intro: "Dann ist SlowBlues nur einen Fingertipp entfernt.",
    close: "Schließen",
    steps: {
      ios: [
        "Tippe auf „Teilen“. Siehst du es nicht, tippe zuerst auf die Menütaste neben der Adresszeile.",
        "Scrolle nach unten und wähle „Zu Home-Bildschirm hinzufügen“.",
        "Tippe auf „Hinzufügen“.",
      ],
      android: [
        "Öffne das Menü deines Browsers.",
        "Wähle „Installieren und Verknüpfung erstellen“ oder „Zum Startbildschirm hinzufügen“.",
        "Bestätige, und das Symbol liegt bereit.",
      ],
    },
    hint: {
      ios: "Kommst du von Facebook oder Instagram? Öffne die Seite zuerst in Safari.",
      android: "Kommst du von Facebook oder Instagram? Öffne die Seite zuerst in Chrome.",
    },
  },
  pl: {
    button: "Dodaj do ekranu głównego",
    title: "Miej bluesa na ekranie głównym",
    intro: "SlowBlues będzie zawsze pod ręką, o jedno stuknięcie stąd.",
    close: "Zamknij",
    steps: {
      ios: [
        "Stuknij w „Udostępnij”. Jeśli go nie widzisz, stuknij najpierw w przycisk menu przy pasku adresu.",
        "Przewiń w dół i wybierz „Do ekranu głównego”.",
        "Stuknij w „Dodaj”.",
      ],
      android: [
        "Otwórz menu przeglądarki.",
        "Wybierz „Zainstaluj i utwórz skrót” lub „Dodaj do ekranu głównego”.",
        "Potwierdź i ikona gotowa.",
      ],
    },
    hint: {
      ios: "Jesteś tu z Facebooka lub Instagrama? Najpierw otwórz stronę w Safari.",
      android: "Jesteś tu z Facebooka lub Instagrama? Najpierw otwórz stronę w Chrome.",
    },
  },
};

/**
 * Shown on phones and tablets only, and not when the site already runs from the Home Screen.
 * Android browsers that can install the site show their own dialog. Everyone else, iPhone
 * included, gets the steps: Safari does not let a web page open that dialog.
 */
export function AddToHomeScreen({ className }: { className: string }) {
  const { lang } = useI18n();
  const copy = COPY[lang];
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [platform, setPlatform] = useState<MobilePlatform | null>(null);

  useEffect(() => {
    if (isOpenedFromHomeScreen()) return;
    setPlatform(mobilePlatform());
    const onInstalled = () => setPlatform(null);
    window.addEventListener("appinstalled", onInstalled);
    return () => window.removeEventListener("appinstalled", onInstalled);
  }, []);

  if (!platform) return null;

  const onClick = async () => {
    const offer = window.__installPrompt;
    if (offer) {
      window.__installPrompt = null; // The browser allows each offer to be used once.
      try {
        await offer.prompt();
        return;
      } catch {
        // The offer has expired: show the steps instead.
      }
    }
    dialogRef.current?.showModal();
  };

  return (
    <>
      <button type="button" onClick={onClick} className={className}>
        <Smartphone className="size-3.5 shrink-0" aria-hidden="true" />
        {copy.button}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="fixed inset-x-0 top-auto bottom-0 m-0 mx-auto w-full max-w-lg rounded-t-xl border border-gold/30 bg-card text-foreground backdrop:bg-black/70"
      >
        <div className="p-6 pb-10 text-left text-sm">
          <div className="flex items-start justify-between gap-4">
            <h2 id={titleId} className="font-display text-xl">
              {copy.title}
            </h2>
            <button
              type="button"
              aria-label={copy.close}
              onClick={() => dialogRef.current?.close()}
              className="-m-2 p-2 text-muted-foreground hover:text-gold"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-1 text-muted-foreground">{copy.intro}</p>
          <ol className="mt-5 space-y-3">
            {copy.steps[platform].map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-gold/40 text-xs text-gold">
                  {i + 1}
                </span>
                <span className="pt-0.5">
                  {step}
                  {platform === "ios" && i === 0 && (
                    <Share
                      className="ml-1.5 inline size-4 align-text-bottom text-gold"
                      aria-hidden="true"
                    />
                  )}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-xs text-muted-foreground">{copy.hint[platform]}</p>
        </div>
      </dialog>
    </>
  );
}
