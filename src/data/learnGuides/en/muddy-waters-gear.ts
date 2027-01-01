import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Many people picture one red Telecaster from first to last. It was not like that. Here are the guitars, the amp and the slide Muddy Waters actually used, and what you can buy today if you want to head the same way.",
  sections: [
    {
      heading: "From Stovall to Chicago",
      blocks: [
        "At seventeen, McKinley Morganfield bought a Stella guitar from the Sears mail-order catalog. He paid two and a half dollars for it, as the story goes. In 1941 Alan Lomax recorded him on Stovall Plantation. Two years later he took the train to Chicago, and in 1944 he bought his first electric guitar.",
        "You may know the rest of the [Muddy Waters](artist:muddy-waters) story. But his gear is often made out to be simpler than it was.",
      ],
    },
    {
      heading: "The guitars, in the order they came",
      blocks: [
        "The first electric guitar was stolen. The next was a Gretsch Synchromatic, a hollow guitar with an added pickup. It is generally held to be the guitar on \"I Can't Be Satisfied\" from 1948.",
        "In the early 1950s he moved to a Gibson Les Paul with a gold top and P-90 pickups. It was his main guitar in the years when the band with [Little Walter](artist:little-walter) and [Otis Spann](artist:otis-spann) shaped Chicago blues. So much of what people call the Muddy sound was made before the Telecaster came into the picture.",
        "The Telecaster dates from 1957 or 1958. It was pale blonde, with a maple neck and fingerboard. Sources disagree on when it turned red. A photo from 1964 shows it still blonde, and by the summer of 1965 it had been painted. By then it also had a new neck with a rosewood fingerboard, and knobs from a Fender amp. He called it \"The Hoss,\" and it stayed with him until he died in 1983.",
      ],
    },
    {
      heading: "What mattered most",
      blocks: [
        "Muddy was clear about one thing: \"A lot of the sound is the amp.\" In the 1970s he used a Fender Super Reverb with four ten-inch speakers. Bob Margolin, who played guitar in the band, has said the knobs stood on nine, with no reverb, and that Muddy controlled the volume from the guitar.",
        "The strings were heavy, roughly .012 to .056. The slide was short, worn on the little finger, and usually covered just one string. On the early records he often used open G tuning. Later he mostly played in standard tuning with a capo, because retuning between songs was a nuisance.",
        "If you are going to play, it comes down to this:",
        {
          list: [
            "**Tone:** A simple guitar and an amp that gets to work a little matter more than the right name on the headstock.",
            "**Playability:** Slide needs some height under the strings. A repairer can set that up without spoiling the guitar for normal playing.",
            "**Durability:** A simple guitar can be repaired. Muddy's got a new neck, bridge and knobs, and he kept playing it.",
            "**Feel:** He played few notes and let them stand. That costs nothing.",
          ],
        },
        "On the comeback album \"[Hard Again](album:Muddy Waters|Hard Again)\" from 1977 he did not play guitar at all. Bob Margolin and [Johnny Winter](artist:johnny-winter) did. You still hear at once whose record it is. That is worth remembering when you are leafing through a catalog late at night.",
      ],
    },
    {
      heading: "Five things that come close, for ordinary money",
      blocks: [
        "None of these will turn you into Muddy Waters. They give you an honest place to begin.",
        {
          gear: [
            { id: "knoxville-electric-red", text: "Gear4music's own brand. Red body, two single coil pickups and the old type of bridge with three saddles. The fingerboard is maple, like the first one on Muddy's guitar. His got a dark one around the time it turned red. Its strengths are the price and the simple build. It may need a setup before it plays well." },
            { id: "squier-cv60-custom-tele", text: "Bone nut and the old type of bridge with three saddles, as Muddy's guitar had until 1980. It comes with light strings, from .009, so fit a heavier set if you want to play slide. If you are brand new, you will hardly hear the full difference from the Knoxville in the first year." },
            { id: "epiphone-lp-special", text: "For those who love the records from the first half of the 1950s most. Two P90 pickups, thicker in tone than a Telecaster but still with some bite. It is yellow and has two cutaways, so you get the sound of a Goldtop rather than the look. P90s hum a little." },
            { id: "laney-cub-super12", text: "A real Super Reverb is big, heavy and very loud. This one has 15 tube watts, one twelve-inch speaker and spring reverb, and a 1 watt input, so it can work a little without the whole house listening. It has no headphone output." },
            { id: "dunlop-222-slide", text: "An inexpensive metal slide. It is 60 millimeters long, so longer than the short one Muddy used. That is fine across several strings, but slightly in the way when you want to fret notes with the other fingers. Measure your little finger before you order." },
          ],
        },
        "If you live close to others, read [our guide to blues amps](/learn/instruments/blues-amp-buying-guide) instead. It has smaller models too, some with a headphone output.",
      ],
    },
    {
      heading: "If you buy only one thing",
      blocks: [
        "If you have a guitar that works, buy a slide and a heavier set of strings. That is the cheapest way in. If you have no guitar, begin with a simple Telecaster type and a small amp. Leave the rest for later.",
        "Set the amp so it is clean when you play softly and a little rough when you dig in. Turn the volume on the guitar down to six or seven. Keep something in reserve.",
        "Then play \"I Can't Be Satisfied\" at low volume, and listen to how little he does between the lines. The guitar did not decide that. The [guitar course](/learn/play/guitar) has a lesson on slide when you are ready for it.",
      ],
    },
  ],
  faq: [
    { q: "Which guitar is Muddy Waters best known for?", a: "A red Fender Telecaster from 1957 or 1958 that he called \"The Hoss.\" It was blonde when new and was painted red in the 1960s." },
    { q: "Which amp did Muddy Waters use?", a: "In the 1970s, a Fender Super Reverb with four ten-inch speakers. What he used on the early records is less well documented." },
    { q: "Do I need heavy strings to play slide?", a: "No, but they help. Heavier strings and slightly higher action keep the slide from knocking against the frets. Start with a set of .011s and see how it feels." },
  ],
};

export default body;
