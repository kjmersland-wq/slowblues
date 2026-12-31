/**
 * Photos that are never cropped, and whose credit links to the photographer. Blues
 * Magazine asked that theirs keeps its original composition, and Pete Dovgan's carry a
 * signature that a crop would cut off. Stefano Galli's shows two artists, so a crop could
 * lose one of them. Kraków Street Band and Onus Blues are group photos the bands sent
 * for use at an adjusted size, with everyone in the frame. Frank Get, Vibe Brothers
 * Band and Robbert Duijf sent theirs too, and Two Timer's is from their press kit. The
 * free photos added 30.12.2026 link to the page that states their licence. The profile shows the photo whole, and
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
  "danny-gatton": {
    whole: true,
    shareImage: "/images/share/danny-gatton-photo.jpg",
    creditUrl: "https://www.flickr.com/photos/sabbataieye/5212315530/",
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
  "krakow-street-band": {
    whole: true,
    shareImage: "/images/share/krakow-street-band-photo.jpg",
    creditUrl: "https://krakowstreetband.com/pl/",
  },
  "frank-get": {
    whole: true,
    shareImage: "/images/share/frank-get-photo.jpg",
    creditUrl: "https://www.giuseppevergara.com/",
  },
  "onus-blues": {
    whole: true,
    shareImage: "/images/share/onus-blues-photo.jpg",
    creditUrl: "https://www.facebook.com/onusbluesband/",
  },
  "fiona-boyes": {
    whole: true,
    shareImage: "/images/share/fiona-boyes-photo.jpg",
    creditUrl: "https://www.flickr.com/photos/bobistraveling/14113683905/",
  },
  "gloria-and-the-doctors": {
    whole: true,
    shareImage: "/images/share/gloria-and-the-doctors-photo.jpg",
    creditUrl: "https://www.flickr.com/photos/biopresto68/28571255735/",
  },
  "buddy-moss": {
    whole: true,
    shareImage: "/images/share/buddy-moss-photo.jpg",
    creditUrl: "https://commons.wikimedia.org/wiki/File:BuddyMossGreeneCountyConvictCampCropped.jpg",
  },
  "kaleo": {
    whole: true,
    shareImage: "/images/share/kaleo-photo.jpg",
    creditUrl: "https://commons.wikimedia.org/wiki/File:20180603_N%C3%BCrnberg_Rock_im_Park_Kaleo_0118.jpg",
  },
  "bukka-white": {
    whole: true,
    shareImage: "/images/share/bukka-white-photo.jpg",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Booker_White_1968_by_JT.jpg",
  },
  "siena-root": {
    whole: true,
    shareImage: "/images/share/siena-root-photo.jpg",
    creditUrl: "https://commons.wikimedia.org/wiki/File:2022_Burg_Herzberg_Festival_-_Siena_Root_-_Tag_II_-_Mr._Rossi_-_IMG_9950_-_2.jpg",
  },
  "two-timer": {
    whole: true,
    shareImage: "/images/share/two-timer-photo.jpg",
    creditUrl: "https://twotimer.pl",
  },
  "robbert-duijf-band": {
    whole: true,
    shareImage: "/images/share/robbert-duijf-band-photo.jpg",
    creditUrl: "https://www.kovasphotography.com",
  },
  "vibe-brothers-band": {
    whole: true,
    shareImage: "/images/share/vibe-brothers-band-photo.jpg",
    creditUrl: "https://www.youtube.com/@vibebrothersband",
  },
};

export const artistPhotoTerms = (slug: string): PhotoTerms | null => TERMS[slug] ?? null;
