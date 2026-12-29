/**
 * Photos that are never cropped, and whose credit links to the photographer. Blues
 * Magazine asked that theirs keeps its original composition, and Pete Dovgan's carry a
 * signature that a crop would cut off. Stefano Galli's shows two artists, so a crop could
 * lose one of them. The profile shows the photo whole, and
 * `shareImage` is the whole photo padded to the 1200x630 that social networks would
 * otherwise crop to.
 */
type PhotoTerms = { whole: true; shareImage: string; creditUrl: string };

const TERMS: Record<string, PhotoTerms> = {
  "danny-bryant": {
    whole: true,
    shareImage: "/images/share/danny-bryant-photo.jpg",
    creditUrl: "https://www.bluesmagazine.nl",
  },
  "la-perra-blanco": {
    whole: true,
    shareImage: "/images/share/la-perra-blanco-photo.jpg",
    creditUrl: "https://www.bluesmagazine.nl",
  },
  "marco-pandolfi": {
    whole: true,
    shareImage: "/images/share/marco-pandolfi-mauro-ferrarese-photo.jpg",
    creditUrl: "https://www.stefanogalli.me",
  },
  "mauro-ferrarese": {
    whole: true,
    shareImage: "/images/share/marco-pandolfi-mauro-ferrarese-photo.jpg",
    creditUrl: "https://www.stefanogalli.me",
  },
  "dave-hole": {
    whole: true,
    shareImage: "/images/share/dave-hole-photo.jpg",
    creditUrl: "https://www.flickr.com/photos/petedov/",
  },
  "kevin-borich": {
    whole: true,
    shareImage: "/images/share/kevin-borich-photo.jpg",
    creditUrl: "https://www.flickr.com/photos/petedov/",
  },
};

export const artistPhotoTerms = (slug: string): PhotoTerms | null => TERMS[slug] ?? null;
