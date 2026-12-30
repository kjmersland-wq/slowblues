import type { ArtistLocale } from "@/lib/locale";
import type { LearnGuideId } from "./index";

type Source = { name: string | Record<ArtistLocale, string>; url: string };

// Our own pages, named in the reader's language. The path goes through localizedPath().
const COURSES: Source = {
  name: {
    no: "De gratis SlowBlues-kursene i gitar og munnspill",
    en: "The free SlowBlues courses in guitar and harmonica",
    sv: "De kostnadsfria SlowBlues-kurserna i gitarr och munspel",
    de: "Die kostenlosen SlowBlues-Kurse für Gitarre und Mundharmonika",
    pl: "Bezpłatne kursy SlowBlues gry na gitarze i harmonijce",
  },
  url: "/learn/play",
};
const ARCHIVE: Source = {
  name: {
    no: "Innspillinger og artistprofiler i SlowBlues-arkivet",
    en: "Recordings and artist profiles in the SlowBlues archive",
    sv: "Inspelningar och artistprofiler i SlowBlues-arkivet",
    de: "Aufnahmen und Künstlerprofile im SlowBlues-Archiv",
    pl: "Nagrania i profile artystów w archiwum SlowBlues",
  },
  url: "/artists",
};
const HOUND_DOG_TAYLOR: Source = {
  name: {
    no: "Hound Dog Taylor på SlowBlues, med kilder",
    en: "Hound Dog Taylor on SlowBlues, with sources",
    sv: "Hound Dog Taylor på SlowBlues, med källor",
    de: "Hound Dog Taylor auf SlowBlues, mit Quellen",
    pl: "Hound Dog Taylor na SlowBlues, ze źródłami",
  },
  url: "/artists/hound-dog-taylor",
};

export const LEARN_GUIDE_SOURCES: Record<LearnGuideId, Source[]> = {
  instruments: [
    { name: "Resonator guitar, Wikipedia", url: "https://en.wikipedia.org/wiki/Resonator_guitar" },
    {
      name: "Blues tools: the Hohner Marine Band, American Blues Scene",
      url: "https://www.americanbluesscene.com/2012/02/blues-tools-the-hohner-marine-band-unintended-consequences/",
    },
  ],
  "best-blues-guitar-for-beginners": [
    {
      name: "Which guitar should I buy?, Gear4music",
      url: "https://www.gear4music.com/blog/which-guitar-should-i-buy-beginners-electric-guitar-guide/",
    },
    { name: "How to dial in any guitar amp, Guitar World", url: "https://www.guitarworld.com/gear/amps/how-to-dial-in-any-guitar-amp" },
    {
      name: "Amp settings for humbucking pickups, Gibson Gazette",
      url: "https://gazette.gibson.com/gear/how-to-dial-in-your-amp-settings-for-humbucking-pickups",
    },
  ],
  "best-guitars-for-slow-blues-under-500": [
    { name: "Epiphone ES-339, Gear4music", url: "https://www.gear4music.com/Guitar-and-Bass/Epiphone-ES-339-Rosewood-Cherry/85I8" },
    { name: "Squier Classic Vibe '60s Stratocaster, Gear4music", url: "https://www.gear4music.com/Guitar-and-Bass/Squier-Classic-Vibe-60s-Stratocaster-3-Tone-Sunburst/2ZY1" },
    { name: "Freddie King's Goldtop and ES-345, Guitar Player", url: "https://guitarplayer.com/players/watch-freddie-king-set-the-gold-standard-in-gibson-paf-humbucker-tone" },
    { name: "Buddy Guy on his first Stratocaster, Guitar.com", url: "https://www.guitar.com/news/music-news/buddy-guy-first-stratocaster/" },
    { name: "Albert Collins, Wikipedia", url: "https://en.wikipedia.org/wiki/Albert_Collins" },
  ],
  "beginner-blues-gear-checklist": [
    { name: "Which guitar should I buy?, Gear4music", url: "https://www.gear4music.com/blog/which-guitar-should-i-buy-beginners-electric-guitar-guide/" },
    { name: "D'Addario EXL110, Gear4music", url: "https://www.gear4music.com/Guitar-and-Bass/DAddario-EXL110-10-46-Regular-Light-Electric-Guitar-Strings/6F5" },
    { name: "Dunlop Trigger Fly capo, Gear4music", url: "https://www.gear4music.com/Guitar-and-Bass/Dunlop-Capo-Trigger-Fly-Curved-Black/566G" },
    { name: "Albert Collins, Wikipedia", url: "https://en.wikipedia.org/wiki/Albert_Collins" },
  ],
  "blues-amp-buying-guide": [
    { name: "Stevie Ray Vaughan's guitar tone, Guitar World", url: "https://guitarworld.com/features/how-to-nail-stevie-ray-vaughans-guitar-tone-on-a-budget" },
    { name: "Boss BD-2 Blues Driver, Gear4music", url: "https://www.gear4music.com/Guitar-and-Bass/Boss-BD-2-Blues-Driver/7OQ" },
    {
      name: "Fender Blues Junior IV, Gear4music",
      url: "https://www.gear4music.com/Guitar-and-Bass/Fender-Blues-Junior-IV-1x12-15W-Valve-Combo/28KX",
    },
    {
      name: "Fender Blues Junior, Wikipedia",
      url: "https://en.wikipedia.org/wiki/Fender_Blues_Junior",
    },
    {
      name: "Tubes vs. digital, Fender",
      url: "https://www.fender.com/articles/parts-and-accessories/tubes-vs-digital-whats-the-best-amp-for-you",
    },
    {
      name: "How many watts do you need in a guitar amp?, American Musical Supply",
      url: "https://www.americanmusical.com/blog/how-many-watts-do-you-need-in-a-guitar-amp",
    },
    {
      name: "The ultimate guide to guitar amps, Guitar World",
      url: "https://www.guitarworld.com/gear/amps/the-ultimate-guide-to-guitar-amps",
    },
    {
      name: "The Legacy of B.B. King & Lucille, Chicago Music Exchange (the solid state amp)",
      url: "https://www.chicagomusicexchange.com/blogs/news/the-legacy-of-bb-king-lucille",
    },
  ],
  "how-to-choose-a-blues-harmonica": [
    {
      name: "Blues tools: the Hohner Marine Band, American Blues Scene",
      url: "https://www.americanbluesscene.com/2012/02/blues-tools-the-hohner-marine-band-unintended-consequences/",
    },
    {
      name: "Harmonica keys and positions, Harmonica.com",
      url: "https://www.harmonica.com/harmonica-keys-positions/",
    },
  ],
  "resonator-vs-electric-guitar-for-delta-blues": [
    { name: "Resonator guitar, Wikipedia", url: "https://en.wikipedia.org/wiki/Resonator_guitar" },
    {
      name: "Resonator Guitars 101, Premier Guitar",
      url: "https://www.premierguitar.com/gear/resonator-guitars-101",
    },
  ],
  "muddy-waters-gear": [
    {
      name: "The story of Muddy Waters' \"The Hoss\" Telecaster, Guitar World",
      url: "https://www.guitarworld.com/gear/electric-guitars/the-story-of-muddy-waters-the-hoss-telecaster",
    },
    {
      name: "\"The Hoss\" Telecaster, The Metropolitan Museum of Art",
      url: "https://www.metmuseum.org/art/collection/search/814630",
    },
    {
      name: "What Guitars Did Muddy Waters Play?, American Blues Scene",
      url: "https://www.americanbluesscene.com/2023/04/guitars-muddy-waters-play/",
    },
    {
      name: "Muddy Waters: Life After Chess, Louder",
      url: "https://www.loudersound.com/features/muddy-waters-life-after-chess",
    },
    {
      name: "Muddy Waters quotes and recollections, Don's Tunes",
      url: "https://www.donstunes.com/muddy-waters-quotes-and-recollections-from-the-chicago-blues-legend/",
    },
  ],
  "telecaster-vs-stratocaster-for-blues": [
    {
      name: "Fender in the 1950s, Fender",
      url: "https://www.fender.com/articles/behind-the-scenes/a-decade-of-beginnings-fender-in-the-1950s",
    },
    {
      name: "Buddy Guy on his first Stratocaster, Guitar.com",
      url: "https://www.guitar.com/news/music-news/buddy-guy-first-stratocaster/",
    },
    {
      name: "Albert Collins, Wikipedia",
      url: "https://en.wikipedia.org/wiki/Albert_Collins",
    },
  ],
  "hohner-special-20-vs-marine-band": [
    {
      name: "Hohner Marine Band vs Special 20, The Harmonica Company",
      url: "https://theharmonicacompany.com/harmonica-comparisons/hohner-marine-band-vs-special-20",
    },
    {
      name: "Marine Band vs. Special 20, David Barrett, BluesHarmonica.com",
      url: "https://www.bluesharmonica.com/marine_band_vs_special_20",
    },
    {
      name: "Hohner, Wikipedia",
      url: "https://en.wikipedia.org/wiki/Hohner",
    },
    {
      name: "Little Walter, Wikipedia",
      url: "https://en.wikipedia.org/wiki/Little_Walter",
    },
  ],
  "affordable-blues-instruments": [
    HOUND_DOG_TAYLOR,
  ],
  "first-12-weeks": [
    COURSES,
  ],
  "how-to-play-slow-blues": [
    ARCHIVE,
    {
      name: "How to Play the A Minor Pentatonic Scale, Fender",
      url: "https://www.fender.com/articles/scales/a-minor-pentatonic-guitar-scale",
    },
    {
      name: "The Blues Scale and the Blue Note, Fender",
      url: "https://www.fender.com/articles/how-to/blues-guitar-scale",
    },
    {
      name: "Second Position Harmonica, Harmonica.com",
      url: "https://www.harmonica.com/second-position/",
    },
    {
      name: "Style Guide: Acoustic Blues Guitar, Premier Guitar (steady and alternating thumb)",
      url: "https://www.premierguitar.com/articles/Style_Guide_Acoustic_Blues_Guitar",
    },
    {
      name: "Five Classic Blues Turnarounds: Bars 11 and 12, Guitar World",
      url: "https://www.guitarworld.com/lessons/learn-five-classic-blues-turnarounds-bars-11-and-12-delta-blues-style",
    },
  ],
  "start-blues-at-any-age": [
    {
      name: "A debut album at 81 years old, NPR (Leo Welch)",
      url: "https://www.npr.org/2014/01/05/259432600/a-debut-album-at-81-years-old",
    },
    {
      name: "RIP bluesman T-Model Ford, Exclaim!",
      url: "https://exclaim.ca/music/article/rip_bluesman_t-model_ford",
    },
    {
      name: "Elizabeth Cotten, National Endowment for the Arts",
      url: "https://www.arts.gov/honors/heritage/elizabeth-cotten",
    },
    { name: "Elizabeth Cotten, Wikipedia", url: "https://en.wikipedia.org/wiki/Elizabeth_Cotten" },
    {
      name: "Mississippi John Hurt, Wikipedia",
      url: "https://en.wikipedia.org/wiki/Mississippi_John_Hurt",
    },
    {
      name: 'Christone "Kingfish" Ingram, Wikipedia',
      url: "https://en.wikipedia.org/wiki/Christone_%22Kingfish%22_Ingram",
    },
    { name: "Toby Lee, Wikipedia", url: "https://en.wikipedia.org/wiki/Toby_Lee_(guitarist)" },
    {
      name: "Little Steven's Blues School, European Blues Union",
      url: "https://europeanbluesunion.com/?p=1387",
    },
    {
      name: "Piano training and older adults, 2013 study",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3814522/",
    },
  ],
  "playing-blues-together": [
    COURSES,
  ],
  "start-a-blues-band": [
    {
      name: "Little Steven's Blues School, European Blues Union",
      url: "https://europeanbluesunion.com/?p=1387",
    },
    ARCHIVE,
  ],
  "blues-bass": [
    {
      name: "Bass adjustment and care, Fender",
      url: "https://support.fender.com/en-us/knowledgebase/article/KA-01903",
    },
    {
      name: "The Precision Bass story, Fender",
      url: "https://www.fender.com/articles/behind-the-scenes/legendary-lows-the-precision-bass-story",
    },
    {
      name: "My double bass setup: string spacing and height, No Treble",
      url: "https://www.notreble.com/?p=46315",
    },
    ARCHIVE,
  ],
  "blues-drums": [
    {
      name: "Fred Below, Modern Drummer",
      url: "https://www.moderndrummer.com/2010/05/fred-below/",
    },
    {
      name: "Protecting your hearing, NASM and PAMA (PDF)",
      url: "https://www.bu.edu/cfa/files/2022/07/NASM-PAMA-Hearing-Students.pdf",
    },
    ARCHIVE,
  ],
  "blues-piano-and-organ": [
    {
      name: "Pinetop Perkins, Alligator Records",
      url: "https://www.alligator.com/artists/Pinetop-Perkins/",
    },
    {
      name: "Hammond drawbar registrations, Eddie Landsberg",
      url: "https://eddielandsberg.com/hammond-organ-drawbar-registrations.html",
    },
    ARCHIVE,
  ],
  "blues-bass-and-amp-guide": [
    {
      name: "Bass adjustment and care, Fender",
      url: "https://support.fender.com/en-us/knowledgebase/article/KA-01903",
    },
    {
      name: "The Precision Bass story, Fender",
      url: "https://www.fender.com/articles/behind-the-scenes/legendary-lows-the-precision-bass-story",
    },
    {
      name: "My double bass setup: string spacing and height, No Treble",
      url: "https://www.notreble.com/?p=46315",
    },
    {
      name: "Using mics and DI boxes on stage, Sound On Sound",
      url: "https://www.soundonsound.com/techniques/using-mics-di-boxes-stage",
    },
  ],
  "blues-drum-kit-guide": [
    {
      name: "Guide to tuning and damping drums, Sound On Sound",
      url: "https://www.soundonsound.com/techniques/engineers-guide-tuning-and-damping-drums",
    },
    {
      name: "How to tune drums, Gear4music",
      url: "https://www.gear4music.com/blog/how-to-tune-drums",
    },
    {
      name: "Fred Below, Modern Drummer",
      url: "https://www.moderndrummer.com/2010/05/fred-below/",
    },
    {
      name: "Protecting your hearing, NASM and PAMA (PDF)",
      url: "https://www.bu.edu/cfa/files/2022/07/NASM-PAMA-Hearing-Students.pdf",
    },
  ],
  "blues-piano-organ-keyboard-guide": [
    {
      name: "The history of Hammond, Sound On Sound",
      url: "https://www.soundonsound.com/people/history-hammond",
    },
    {
      name: "Hammond drawbar registrations, Eddie Landsberg",
      url: "https://eddielandsberg.com/hammond-organ-drawbar-registrations.html",
    },
    {
      name: "KC-400 keyboard amplifier, Roland",
      url: "https://www.roland.com/us/products/kc-400/features/",
    },
  ],
  "blues-band-stage-setup": [
    {
      name: "Using mics and DI boxes on stage, Sound On Sound",
      url: "https://www.soundonsound.com/techniques/using-mics-di-boxes-stage",
    },
    {
      name: "Speaker placement for live sound, MusicRadar",
      url: "https://musicradar.com/how-to/how-to-obtain-a-successful-live-sound-with-the-correct-speaker-placement",
    },
    {
      name: "PA beginner’s guide: band setup, Yamaha",
      url: "https://usa.yamaha.com/audio/portable-pa/explore/pa-beginners-guide/setting/band-pa.html",
    },
    {
      name: "Protecting your hearing, NASM and PAMA (PDF)",
      url: "https://www.bu.edu/cfa/files/2022/07/NASM-PAMA-Hearing-Students.pdf",
    },
  ],
};
