import { createFileRoute, Link } from "@tanstack/react-router";
import { BirthdayList, MonthNav } from "@/components/Birthdays";
import { PageShell, PageHero } from "@/components/PageShell";
import { IMG } from "@/data/images";
import { tr, useI18n } from "@/i18n";
import { dayIn } from "@/lib/birthdays";
import { fetchBornThisWeek } from "@/lib/birthdays.functions";
import { BORN_LABEL, birthdayListLd } from "@/lib/birthdaySeo";
import { artistsListPath, localizedPath, type ArtistLocale } from "@/lib/locale";
import { breadcrumbs, pageHead } from "@/lib/pageSeo";

export type BornThisWeek = Awaited<ReturnType<typeof fetchBornThisWeek>>;

export const Route = createFileRoute("/born-this-week/")({
  loader: () => fetchBornThisWeek(),
  component: () => <BornThisWeekPage data={Route.useLoaderData()} />,
  head: ({ loaderData }) => bornThisWeekHead("en", loaderData),
});

export function bornThisWeekHead(locale: ArtistLocale, data?: BornThisWeek) {
  const path = localizedPath("/born-this-week", locale)!;
  return {
    ...pageHead("/born-this-week", locale),
    scripts: [breadcrumbs(locale, { name: BORN_LABEL[locale], path }), ...(data ? [birthdayListLd(data.birthdays, locale, path)] : [])].map((ld) => ({ type: "application/ld+json", children: JSON.stringify(ld) })),
  };
}

export function BornThisWeekPage({ data }: { data: BornThisWeek }) {
  const { t, lang } = useI18n();
  return (
    <PageShell>
      <PageHero
        eyebrow={`${dayIn(data.from, lang)} – ${dayIn(data.to, lang)}`}
        title={BORN_LABEL[lang]}
        lead={tr(lang, {
          no: "Bluesfolk med bursdag denne uka. Finn frem en plate og feir med dem.",
          en: "Blues people with a birthday this week. Pull out a record and celebrate with them.",
          sv: "Bluesfolk som fyller år den här veckan. Ta fram en skiva och fira med dem.",
          de: "Bluesleute, die diese Woche Geburtstag haben. Hol eine Platte raus und feiere mit.",
          pl: "Ludzie bluesa, którzy mają urodziny w tym tygodniu. Wyjmij płytę i świętuj razem z nimi.",
        })}
        img={IMG.vinyl}
      />
      <section className="max-w-4xl mx-auto px-6 py-12 space-y-12">
        {data.upcoming && (
          <p className="text-foreground/85">
            {tr(lang, {
              no: "Ingen i arkivet vårt har bursdag denne uka. Neste ut er:",
              en: "Nobody in our archive has a birthday this week. Next up:",
              sv: "Ingen i vårt arkiv fyller år den här veckan. Näst på tur:",
              de: "Diese Woche hat niemand aus unserem Archiv Geburtstag. Als Nächstes:",
              pl: "Nikt z naszego archiwum nie ma urodzin w tym tygodniu. Następni w kolejce:",
            })}
          </p>
        )}
        <BirthdayList birthdays={data.birthdays} lang={lang} />
        <MonthNav lang={lang} />
        <Link to={artistsListPath(lang) as any} className="text-gold hover:underline text-sm">{t.nav.artists}</Link>
      </section>
    </PageShell>
  );
}
