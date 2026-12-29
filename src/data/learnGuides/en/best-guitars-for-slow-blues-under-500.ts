import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Slow blues does not ask for an expensive guitar. It asks for a note that can hang in the air for a while. Here are six guitars in the Strat, Tele, Les Paul and 335 shapes, all under 500 euros new when we checked at Gear4music in late 2026.",
  sections: [
    {
      heading: "What slow blues asks of a guitar",
      blocks: [
        "At a slow tempo there is nowhere to hide. You play fewer notes, and each one has to carry more.",
        {
          list: [
            "**A long note.** Play one on the 3rd string around the 9th fret and count. If it dies before you reach four, try another guitar.",
            "**Easy bends.** You will push strings in every single phrase. A set of 9s or 10s and a smooth neck save your fingers.",
            "**A good neck pickup.** That is where the round, warm voice lives. Try it before you try the one by the bridge.",
            "**Tuning that holds.** Bend hard ten times and check. A slow song gives everybody time to hear it.",
          ],
        },
      ],
    },
    {
      heading: "Four shapes, four voices",
      blocks: [
        {
          table: {
            columns: ["Shape", "Voice", "Listen to", "Think about"],
            rows: [
              [
                "Stratocaster",
                "Clear and glassy, with sounds in between",
                "[Buddy Guy](artist:buddy-guy)",
                "The vibrato bridge can drift. Leave the arm in the case at first.",
              ],
              [
                "Telecaster",
                "Dry and direct",
                "[Albert Collins](artist:albert-collins)",
                "Nothing covers up a sloppy finger.",
              ],
              [
                "Les Paul",
                "Thick, long notes",
                "[Freddie King](artist:freddie-king), early on, with a 1954 Goldtop",
                "Often heavier on the shoulder.",
              ],
              [
                "335, semi-hollow",
                "Warm and airy",
                "[Freddie King](artist:freddie-king), later on, with an ES-345",
                "A big body. It can howl if you stand close to a loud amp.",
              ],
            ],
          },
        },
        "Between frets the first two are a little longer: about 648 millimetres of string against 628. That makes the strings a touch stiffer on the Fender shapes and a touch softer on the Gibson shapes.",
      ],
    },
    {
      heading: "Six guitars under 500 euros",
      blocks: [
        {
          gear: [
            { id: "la-select-electric", text: "Three single coils and the classic shape for very little money. Start with the neck pickup and roll the tone down a little." },
            { id: "knoxville-electric", text: "Two single coils, a poplar body and a fixed bridge. The easiest one here to keep in tune." },
            { id: "epiphone-lp-special", text: "Two P-90 pickups: fatter than a Strat, rougher than a humbucker. A lot of old blues lives right there." },
            { id: "epiphone-es339", text: "The dearest of the six. Two humbuckers and the shape of the ES-335, only a little smaller and lighter, so it sits well on the sofa too. Our first choice for slow blues at this price." },
            { id: "yamaha-pacifica-112", text: "Two single coils and a humbucker. The one to buy when you do not know yet which kind of player you are." },
            { id: "squier-cv60-strat", text: "Three alnico single coils and a vintage-style bridge, for those who already know it has to be a Strat." },
          ],
        },
        "Prices move and differ from country to country, so check today's price before you fall in love.",
      ],
    },
    {
      heading: "Which one is yours?",
      blocks: [
        {
          list: [
            "**You want one warm guitar for slow blues:** the ES-339.",
            "**You want the least trouble:** the Knoxville.",
            "**You want to play a bit of everything:** the Pacifica.",
            "**You have an amp to buy as well:** the LA Select or the Knoxville, and spend the rest on the [amp](/learn/instruments/blues-amp-buying-guide).",
          ],
        },
        "Can't choose between the two Fender shapes? We have put [Telecaster and Stratocaster](/learn/instruments/telecaster-vs-stratocaster-for-blues) side by side.",
      ],
    },
    {
      heading: "What the cheap ones save on",
      blocks: [
        "A guitar at this price is mostly built by machines, and that works fine. The savings tend to show in the small things: tuners, the nut, fret ends and how carefully it was set up. All of that can be put right later. A twisted neck cannot, so [check the neck first](/learn/instruments/best-blues-guitar-for-beginners).",
      ],
    },
    {
      heading: "Make a cheap guitar sing",
      blocks: [
        {
          steps: [
            { title: "Have it set up", text: "A repairer adjusts neck, string height and intonation. It is the best money you can spend on a cheap guitar." },
            { title: "Put on fresh strings", text: "A new set of [10s](gear:daddario-exl110) wakes up a guitar that has hung on a shop wall." },
            { title: "Roll the volume down to 7", text: "Then you have somewhere to go when the solo comes." },
            { title: "Play one chorus with five notes", text: "Leave the rest empty. [How to play slow blues](/learn/play/how-to-play-slow-blues) shows you how." },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Is a really cheap guitar good enough for blues?", a: "Yes, to learn on and to play out with. The LA Select and the Knoxville here are Gear4music's own brands, so you cannot try one in just any shop. Use the return period to check neck, frets and tuning properly." },
    { q: "Which pickups are best for slow blues?", a: "The ones that make you play fewer notes. Humbuckers and P-90s give a thicker note, single coils a clearer one. For slow blues, start with the pickup by the neck." },
    { q: "Can I get a real Fender or Gibson for 500 euros?", a: "New, hardly. Used, sometimes a Fender. Squier belongs to Fender and Epiphone to Gibson, and their guitars follow the same shapes." },
  ],
};

export default body;
