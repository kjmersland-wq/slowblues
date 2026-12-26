import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { useI18n, tr } from "@/i18n";
import { resolveArtistImage } from "@/lib/artistImageMap";
import type { SearchedArtists } from "@/lib/artists";
import { artistDetailPath } from "@/lib/locale";

/** Front page: links to the profiles readers find through Google (see data/searchedArtists.ts). */
export function HomeSearchedArtists({ artists }: { artists: SearchedArtists[keyof SearchedArtists] }) {
  const { lang } = useI18n();
  if (artists.cards.length === 0) return null;
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <div className="text-xs tracking-[0.3em] text-gold uppercase mb-3">
          {tr(lang, { no: "Ofte søkt", en: "Often searched", sv: "Ofta sökt", de: "Oft gesucht", pl: "Często szukane" })}
        </div>
        <h2 className="font-display text-5xl">
          {tr(lang, {
            no: "Navnene folk leter etter",
            en: "The names people come looking for",
            sv: "Namnen folk letar efter",
            de: "Die Namen, nach denen ihr sucht",
            pl: "Kogo tu szukacie",
          })}
        </h2>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
          {tr(lang, {
            no: "Bluesen stoppet ikke i deltaet. Her er noen av dem leserne finner veien hit for.",
            en: "The blues didn't stop in the Delta. Here are some of the artists readers find their way here for.",
            sv: "Bluesen stannade inte i deltat. Här är några av dem läsarna hittar hit för.",
            de: "Der Blues blieb nicht im Delta stehen. Hier sind einige, für die Leser den Weg hierher finden.",
            pl: "Blues nie zatrzymał się w Delcie. Oto kilkoro artystów, dla których czytelnicy tu trafiają.",
          })}
        </p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {artists.cards.map((a) => (
          <Link
            key={a.slug}
            to={artistDetailPath(lang, a.slug) as any}
            className="group bg-card/40 border border-border rounded-lg overflow-hidden hover:border-gold/50 transition block"
          >
            <div className="relative aspect-[3/4] bg-gradient-to-br from-stone-800 to-stone-900 overflow-hidden">
              <SafeImage src={resolveArtistImage(a.img, "card") ?? ""} alt={a.name} thumb loading="lazy" className="size-full object-cover group-hover:scale-105 transition duration-700" />
              {a.image_credit && (
                <span
                  title={a.image_credit}
                  aria-label={a.image_credit}
                  className="absolute bottom-1.5 right-1.5 size-5 rounded-full bg-black/60 text-gold text-[11px] font-bold flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                >
                  i
                </span>
              )}
            </div>
            <div className="p-4 sm:p-5">
              <h3 className="font-display text-lg sm:text-xl">{a.name}</h3>
              {a.short && <p className="mt-2 text-xs text-muted-foreground leading-relaxed line-clamp-4">{a.short}</p>}
              <div className="mt-4 inline-flex items-center gap-1 text-sm text-gold group-hover:gap-2 transition-all">
                {tr(lang, { no: "Utforsk profil", en: "Explore profile", pl: "Przeglądaj profil", sv: "Utforska profil", de: "Profil entdecken" })} <ArrowRight className="size-4" />
              </div>
            </div>
          </Link>
        ))}
      </div>
      {artists.more.length > 0 && (
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {artists.more.map((a) => (
            <li key={a.slug}>
              <Link to={artistDetailPath(lang, a.slug) as any} className="inline-block px-4 py-1.5 rounded-full text-sm bg-card border border-border hover:border-gold/50 hover:text-gold transition">
                {a.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
