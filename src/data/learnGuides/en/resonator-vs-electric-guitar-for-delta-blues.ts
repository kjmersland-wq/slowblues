import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "If you want to play Delta blues at home, an ordinary acoustic you already own is enough. A resonator gives you the bark of the old records. An electric gives you the road from Clarksdale to Chicago. Here is how to choose without regret.",
  sections: [
    {
      heading: "What is a resonator?",
      blocks: [
        "It is a guitar with a thin metal cone inside, a bit like a loudspeaker. The strings shake the cone, and the cone throws the sound out. John Dopyera built the first ones in the 1920s because guitar players were drowned out by the rest of the band. Blues players heard something else in it: a guitar that could fill a room on its own, long before there was a socket in the wall.",
        "[Son House](artist:son-house), [Bukka White](artist:bukka-white) and [Tampa Red](artist:tampa-red) all played Nationals. Put on Son House, and you hear why. It is half guitar, half blacksmith.",
      ],
    },
    {
      heading: "Side by side",
      blocks: [
        {
          table: {
            columns: ["", "Resonator", "Wooden acoustic", "Electric"],
            rows: [
              ["Sound", "Metallic, loud, short notes", "Warm, round, even", "Long notes, anything from clean to dirty"],
              ["Slide", "Its home ground", "Fine", "Very good, sings longest"],
              ["Fingerpicking", "Good, with bite", "Best", "Good"],
              ["Bending", "Heavy", "Heavy", "Easy"],
              ["Weight", "Metal bodies are heavy", "Light", "Medium"],
              ["To get started", "In the middle", "Cheapest", "Dearest, since you need an amp"],
              ["Listen to", "[Son House](artist:son-house)", "[Mississippi John Hurt](artist:mississippi-john-hurt)", "[Muddy Waters](artist:muddy-waters)"],
            ],
          },
        },
      ],
    },
    {
      heading: "Choose this one if",
      blocks: [
        {
          list: [
            "**You are just starting:** a wooden acoustic. It does everything, and you can put it in open tuning and play slide tonight.",
            "**You already play and dream of slide:** a resonator with a round neck.",
            "**You want to play in a band:** an electric. A resonator is hard to amplify next to drums without howling.",
            "**You live in a flat with thin walls:** an electric with headphones. A metal resonator is made to be loud, and it is.",
            "**You have stiff or sore hands:** an electric with thin strings, or slide in open tuning, where one finger can do the work of three.",
          ],
        },
      ],
    },
    {
      heading: "The trap: round neck or square neck",
      blocks: [
        "There are two kinds of resonator, and the shops do not always make it clear. **Round neck** is held and played like any guitar. That is the blues one. **Square neck** lies flat on your lap, with the strings high above the neck, and is mostly used in bluegrass and country.",
        "Do not trust the name. At the time of writing there is a guitar on sale with \"Delta Blues\" in its name and a square neck. Read the line that says neck shape before you pay.",
        "Next, the cone. **Biscuit** (one cone, National style) gives the hard Delta bark. **Spider** (Dobro style) is sweeter and more nasal. **Tricone** has three small cones and a longer, silkier note. For Delta blues, biscuit is the usual choice.",
      ],
    },
    {
      heading: "Our picks at three prices",
      blocks: [
        {
          gear: [
            { id: "yamaha-f370", text: "Not a resonator at all, and that is the point. With a slide and an open tuning you find out if this is for you." },
            { id: "hartwood-electro-resonator", text: "An affordable resonator you can hold like a guitar, with a pickup for small gigs. Have it set up." },
            { id: "gretsch-honey-dipper", text: "Metal body, round neck, one cone. It is often out of stock, so ask before you travel." },
          ],
        },
        "New National guitars cost many times that. They are wonderful, and you do not need one.",
        "The cheapest upgrade of all is a slide. A [glass slide](gear:dunlop-202-slide) costs little more than a set of strings. Glass is smooth and soft in tone, steel is brighter and harder. It should sit snugly on your ring finger or little finger without falling off when you shake your hand.",
      ],
    },
    {
      heading: "Try open G tonight",
      blocks: [
        {
          steps: [
            { title: "Tune down three strings", text: "Lowest E down to D, A down to G, and the highest E down to D. From low to high you now have D G D G B D." },
            { title: "Strum without touching anything", text: "That is a G chord. The guitar already knows the blues." },
            { title: "Lay the slide over the 5th fret", text: "Right above the metal, not behind it, and hardly press. That is your second chord, C. The 7th fret is the third, D." },
            { title: "Let the other fingers rest behind the slide", text: "They keep the rattle away." },
            { title: "Slide up to the 12th fret slowly", text: "Stop when your ear says so, not your eye. Shake your hand a little. There it is." },
          ],
        },
        "Tuning down is safe for the guitar. There is a [slide lesson in the guitar course](/learn/play/guitar) for the next step, and [Delta blues against Chicago blues](/guides/delta-blues-vs-chicago-blues) explains where the sound went afterwards.",
        { figure: "slide" },
      ],
    },
  ],
  faq: [
    { q: "Do I need a resonator to play Delta blues?", a: "No. Charley Patton and Robert Johnson recorded on wooden guitars. A resonator adds volume and a metallic edge, but the style is in the right hand." },
    { q: "Can I play an ordinary guitar with a slide?", a: "Yes. If the slide knocks against the frets, press less or have the strings raised a little. A second, cheap guitar set up only for slide is a good use of an old instrument." },
    { q: "Is a resonator good for beginners?", a: "It can be, if it has a round neck and is set up well. But it is louder, heavier and less forgiving than a wooden acoustic, so most people are happier with one as their second guitar." },
  ],
};

export default body;
