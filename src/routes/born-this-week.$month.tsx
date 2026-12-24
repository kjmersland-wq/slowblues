import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BirthdayList, MonthNav } from "@/components/Birthdays";
import { PageShell, PageHero } from "@/components/PageShell";
import { IMG } from "@/data/images";
import { tr, useI18n } from "@/i18n";
import { MONTH_SLUGS, monthName, type Birthday, type MonthSlug } from "@/lib/birthdays";
import { fetchBornInMonth } from "@/lib/birthdays.functions";
import { BORN_LABEL, birthdayListLd, bornInMonth, monthPath } from "@/lib/birthdaySeo";
import { localizedPath, type ArtistLocale } from "@/lib/locale";
import { breadcrumbs, localizedHead } from "@/lib/pageSeo";

export const Route = createFileRoute("/born-this-week/$month")({
  beforeLoad: ({ params }) => {
    if (!monthNumber(params.month)) throw notFound();
  },
  loader: ({ params }) => fetchBornInMonth({ data: { month: monthNumber(params.month) } }),
  component: () => <BornInMonthPage month={monthNumber(Route.useParams().month)} birthdays={Route.useLoaderData()} />,
  head: ({ params, loaderData }) => bornInMonthHead(params.month, "en", loaderData),
});

/** 1 to 12, or 0 for anything that is not a month. */
export const monthNumber = (slug: string) => MONTH_SLUGS.indexOf(slug as MonthSlug) + 1;

export function bornInMonthHead(slug: string, locale: ArtistLocale, birthdays: Birthday[] = []) {
  const month = monthNumber(slug);
  if (!month) return { meta: [{ title: "SlowBlues" }] };
  const title = bornInMonth(month, locale);
  const path = monthPath(month, locale);
  const names = birthdays.slice(0, 6).map((b) => b.name).join(", ");
  return {
    ...localizedHead({ path: `/born-this-week/${slug}`, locale, title: `${title} — SlowBlues`, description: names ? `${title}: ${names}.` : title, image: IMG.vinyl }),
    scripts: [
      breadcrumbs(locale, { name: BORN_LABEL[locale], path: localizedPath("/born-this-week", locale)! }, { name: monthName(month, locale), path }),
      birthdayListLd(birthdays, locale, path),
    ].map((ld) => ({ type: "application/ld+json", children: JSON.stringify(ld) })),
  };
}

export function BornInMonthPage({ month, birthdays }: { month: number; birthdays: Birthday[] }) {
  const { lang } = useI18n();
  return (
    <PageShell>
      <PageHero
        eyebrow={BORN_LABEL[lang]}
        title={bornInMonth(month, lang)}
        lead={tr(lang, {
          no: "Dag for dag gjennom måneden, med en vei inn til hver av dem.",
          en: "Day by day through the month, with a way in to each of them.",
          sv: "Dag för dag genom månaden, med en väg in till var och en.",
          de: "Tag für Tag durch den Monat, mit einem Weg zu jedem Einzelnen.",
          pl: "Dzień po dniu przez cały miesiąc, z drogą do każdego z nich.",
        })}
        img={IMG.vinyl}
      />
      <section className="max-w-4xl mx-auto px-6 py-12 space-y-12">
        <BirthdayList birthdays={birthdays} lang={lang} />
        <p className="text-sm text-muted-foreground">
          {tr(lang, {
            no: "Listen har bare med artister som har en full fødselsdato i profilen sin. «c.» betyr at kildene er uenige.",
            en: "The list only includes artists with a full birth date in their profile. “c.” means the sources disagree.",
            sv: "Listan tar bara med artister som har ett fullständigt födelsedatum i sin profil. ”c.” betyder att källorna är oense.",
            de: "Die Liste enthält nur Künstler, in deren Profil ein vollständiges Geburtsdatum steht. „c.“ heißt, dass die Quellen sich widersprechen.",
            pl: "Lista obejmuje tylko artystów, którzy mają w profilu pełną datę urodzenia. „c.” oznacza, że źródła się różnią.",
          })}
        </p>
        <MonthNav lang={lang} current={month} />
        <Link to={localizedPath("/born-this-week", lang) as any} className="text-gold hover:underline text-sm">{BORN_LABEL[lang]}</Link>
      </section>
    </PageShell>
  );
}
