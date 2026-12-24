import { Link } from "@tanstack/react-router";
import { tr, type Lang } from "@/i18n";
import { MONTH_SLUGS, dayIn, monthName, type Birthday } from "@/lib/birthdays";
import { monthPath } from "@/lib/birthdaySeo";
import { artistDetailPath } from "@/lib/locale";

export function BirthdayList({ birthdays, lang }: { birthdays: Birthday[]; lang: Lang }) {
  return (
    <ul className="space-y-3">
      {birthdays.map((b) => (
        <li key={b.slug}>
          <Link to={artistDetailPath(lang, b.slug) as any} className="block bg-card/60 border border-border rounded-lg p-5 hover:border-gold/60 transition">
            <div className="text-[10px] tracking-[0.25em] text-gold uppercase">{dayIn(b, lang)}</div>
            <h2 className="font-display text-xl mt-1">{b.name} <span className="text-sm text-muted-foreground">{b.years}</span></h2>
            {b.short[lang] && <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{b.short[lang]}</p>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function MonthNav({ lang, current }: { lang: Lang; current?: number }) {
  return (
    <nav aria-labelledby="birthday-months">
      <h2 id="birthday-months" className="font-display text-2xl mb-3">{tr(lang, { no: "Hele året", en: "The whole year", sv: "Hela året", de: "Das ganze Jahr", pl: "Cały rok" })}</h2>
      <ul className="flex flex-wrap gap-2 text-sm">
        {MONTH_SLUGS.map((slug, i) => (
          <li key={slug}>
            <Link
              to={monthPath(i + 1, lang) as any}
              aria-current={current === i + 1 ? "page" : undefined}
              className={`inline-block px-3 py-1.5 rounded-full border transition hover:border-gold hover:text-gold ${current === i + 1 ? "border-gold text-gold" : "border-border"}`}
            >
              {monthName(i + 1, lang)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
