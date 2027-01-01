/**
 * Albums seen for sale in Thalia's music section. Only these get a link; everything else is
 * shown without one. Add an album only after checking that Thalia has that very release.
 * The names must be written as on the site.
 */
export const THALIA_ALBUMS: Record<string, string[]> = {
  // Checked on 1 January 2027.
  "Albert King": ["Born Under a Bad Sign"],
  "Bjørn Berge": ["Introducing SteelFinger Slim"],
  "Howlin' Wolf": ["Moanin' in the Moonlight"],
  "Muddy Waters": ["Folk Singer", "Hard Again"],
  "Robert Johnson": ["King of the Delta Blues Singers"],
  "Stevie Ray Vaughan": ["Texas Flood"],
};
