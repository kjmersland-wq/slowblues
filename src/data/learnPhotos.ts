// Photographs on the learning pages, all from Wikimedia Commons under a free licence.
// The files are smaller copies in /public/images/learn; the credit is shown with every photo.

const BY = { license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" };
const BY_SA_2 = { license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/" };
const BY_SA_4 = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;

export const LEARN_PHOTOS = {
  "alex-dixon-basses": { credit: "Dixon324", ...BY_SA_4, source: commons("Alex Dixon with his Upright and Bass Guitar.jpg") },
  "precision-bass": { credit: "Cormac Parle", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: commons("Fender us precision bass.jpg") },
  "bass-headstock": { credit: "Nimbus227", license: "Public domain", licenseUrl: undefined, source: commons("Fender Precision Bass 1981 2.jpg") },
  "bass-and-amp": { credit: "Tim", ...BY, source: commons("Fender Bassman 100 & Precision Bass (99 Mex).jpg") },
  "rob-townsend-drums": { credit: "Mark Kent", ...BY_SA_2, source: commons("The Blues Band - Rob Townsend.jpg") },
  "ludwig-kit": { credit: "marktristan", ...BY_SA_2, source: commons("Ludwig Super Classic vintage drum kit.jpg") },
  "simon-lundin-drums": { credit: "Simlun03", ...BY_SA_4, source: commons("Simon Lundin Dala Blues Festival.jpg") },
  "hammond-b3": { credit: "bobistraveling", ...BY, source: commons("Hammond B-3 (1958) tone-wheel organ - MIM Phoenix AZ (2017-12-04 14.14.22 by bobistraveling 141422).jpg") },
  "pinetop-perkins": { credit: "Carl Lender", ...BY, source: commons("Pinetop Perkins 1.jpg") },
  "blues-band-stage": { credit: "Roger Green", ...BY_SA_2, source: commons("Geoff Garbow Band at Ealing Blues Festival (48412088417).jpg") },
  "stage-box": { credit: "VK1LW", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: commons("Audio multicore cable with XLR connectors and stage box.JPG") },
} satisfies Record<string, { credit: string; license: string; licenseUrl: string | undefined; source: string }>;

export type LearnPhotoId = keyof typeof LEARN_PHOTOS;

export const learnPhotoSrc = (id: LearnPhotoId) => `/images/learn/${id}.webp`;
