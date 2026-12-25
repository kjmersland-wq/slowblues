/**
 * Photos whose photographer set terms for how they may be shown. Blues Magazine asked
 * that this one keeps its original composition, so it is never cropped: the profile
 * shows it whole, and `shareImage` is the whole photo padded to the 1200x630 that
 * social networks would otherwise crop to.
 */
type PhotoTerms = { whole: true; shareImage: string; creditUrl: string };

const TERMS: Record<string, PhotoTerms> = {
  "danny-bryant": {
    whole: true,
    shareImage: "/images/share/danny-bryant-photo.jpg",
    creditUrl: "https://www.bluesmagazine.nl",
  },
};

export const artistPhotoTerms = (slug: string): PhotoTerms | null => TERMS[slug] ?? null;
