import { LEARN_PHOTOS, learnPhotoSrc, type LearnPhotoId } from "@/data/learnPhotos";
import type { ArtistLocale } from "@/lib/locale";

const PHOTO: Record<ArtistLocale, string> = { en: "Photo", no: "Foto", sv: "Foto", de: "Foto", pl: "Fot." };

export function PhotoCredit({ id, locale }: { id: LearnPhotoId; locale: ArtistLocale }) {
  const { credit, license, licenseUrl, source } = LEARN_PHOTOS[id];
  const link = "underline underline-offset-2 hover:text-gold";
  return (
    <>
      {PHOTO[locale]}: <a href={source} target="_blank" rel="noopener noreferrer" className={link}>{credit}</a>,{" "}
      {licenseUrl ? <a href={licenseUrl} target="_blank" rel="noopener noreferrer" className={link}>{license}</a> : license}
    </>
  );
}

/** A photograph in a guide, with its caption and the credit the licence asks for. */
export function GuidePhoto({ id, caption, locale }: { id: LearnPhotoId; caption: string; locale: ArtistLocale }) {
  return (
    <figure className="max-w-2xl mx-auto rounded-xl border border-border bg-card/60 p-4 sm:p-6">
      <img src={learnPhotoSrc(id)} alt={caption} loading="lazy" decoding="async" className="mx-auto max-h-[34rem] w-auto max-w-full rounded-lg" />
      <figcaption className="mt-4 text-sm text-muted-foreground">
        {caption} <span className="block mt-1 text-xs"><PhotoCredit id={id} locale={locale} /></span>
      </figcaption>
    </figure>
  );
}
