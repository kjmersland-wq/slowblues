import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Half of the blues tone comes from the guitar and your hands. The rest comes from the box behind you. Here are six amps for blues, from the little one on the kitchen counter to the Fender Blues Junior.",
  sections: [
    {
      heading: "Tube, solid state or modeling?",
      blocks: [
        "Tubes give way when you dig in. That is the soft crack you hear on so many old blues records. But tubes want to work a little before they sing, and work makes noise.",
        {
          table: {
            columns: ["", "Tube", "Solid state and modeling"],
            rows: [
              ["Tone", "Warm, answers your hand", "Clean and even, many sounds in one box"],
              ["Low volume", "Wakes up only when you turn it up", "Sounds good while the house sleeps"],
              ["Headphones", "Often not", "Usually"],
              ["Weight", "Heavy", "Light"],
              ["Care", "Tubes wear out and need replacing", "Next to nothing"],
            ],
          },
        },
        "There is no right answer here. If you mostly play after everyone has gone to bed, modeling wins. If you want to feel the note answer back, tubes win.",
      ],
    },
    {
      heading: "How many watts do you need?",
      blocks: [
        "Fewer than you think. It takes about ten times the watts to sound twice as loud. A tube amp also sounds louder than a solid state amp with the same number on the box.",
        {
          list: [
            "**At home:** 1 to 5 tube watts, or a modeling amp you can turn right down.",
            "**Rehearsing with drums:** about 15 tube watts, or 50 solid state.",
            "**On stage:** the same. On bigger stages they put a microphone in front of the speaker.",
          ],
        },
        "Look for a switch that lowers the power. It gives you the good tone and lets you keep the neighbours.",
      ],
    },
    {
      heading: "At home: three small ones",
      blocks: [
        {
          gear: [
            { id: "boss-katana-mini", text: "Runs on batteries, has a headphone output and weighs a little over a kilo. It comes along to the cabin." },
            { id: "harley-benton-tube5", text: "Real tubes, two knobs and a switch from 5 watts down to 1. Simple as a good song. It has no reverb and no headphone output." },
            { id: "boss-katana-25", text: "Plenty of sounds, an 8-inch speaker and a headphone output. A safe choice when you do not know what you like yet." },
          ],
        },
        "The 5-watt one is closest to the small amps of the old days. Turn it up, and do the rest with the volume knob on your guitar.",
      ],
    },
    {
      heading: "Rehearsal and stage: three that keep up with a band",
      blocks: [
        {
          gear: [
            { id: "harley-benton-tube15", text: "15 tube watts, a 12-inch speaker and spring reverb, and a switch down to 1 watt. A lot of blues for the money." },
            { id: "boss-katana-50", text: "50 watts that turn down to half a watt. Headphones at night, a drummer on Saturday." },
            { id: "fender-blues-junior", text: "The little legend. 15 tube watts, a 12-inch speaker, spring reverb and a FAT switch that thickens the tone." },
          ],
        },
      ],
    },
    {
      heading: "Fender Blues Junior: worth the money?",
      blocks: [
        "Fender launched it in 1995, and it has stood on countless small stages since. One channel, a few knobs and a warm voice. You plug in and play, and that is the whole secret.",
        {
          list: [
            "**For:** simple, lovely spring reverb, loud enough for the club, and easy to sell on.",
            "**Against:** no headphone output, no switch for lower power, and 14 kilos to carry. At home it can be too much of a good thing.",
          ],
        },
        "Our advice: if you only play at home, buy one of the small ones and spend the rest on lessons and records. If you have a band, the Blues Junior is an amp you can grow old with.",
      ],
    },
    {
      id: "pedals",
      heading: "Reverb and overdrive: the two pedals that matter",
      blocks: [
        "Slow blues needs no pedalboard. If you buy anything at all, buy these two, and in this order.",
        {
          list: [
            "**Reverb** puts the note in a room. Turn it up until you hear it, then back a little. The Fender Blues Junior, the TUBE15 and the Katana amps have it built in. The TUBE5 does not, and there the [TC Electronic Hall of Fame 2 Mini](gear:tc-hof2-mini) fits nicely: three knobs, no battery, so you need a power supply.",
            "**Overdrive** gives the note a push, so that it breaks up without the whole street hearing it. Keep the gain low and the level high, and let the amp do the rest.",
          ],
        },
        {
          gear: [
            { id: "ibanez-ts-mini", text: "The classic green one in a small box. Stevie Ray Vaughan made the Tube Screamer famous. It lifts the middle, where the guitar sings. It needs a power supply." },
            { id: "boss-bd2", text: "More open and a bit rougher. It follows your hand well: play softly and it cleans up. Runs on a 9-volt battery or a power supply." },
          ],
        },
        "Is your amp a modeling amp? Then try the sounds that are already in it before you spend anything.",
      ],
    },
    {
      heading: "Harmonica through an amp",
      blocks: [
        "A small tube amp is an old friend of the harmonica. Cup the microphone tight in your hands, start at low volume, and turn the treble down. If it howls, take a step away from the speaker before you touch anything else.",
      ],
    },
    {
      heading: "A five-minute check before you buy",
      blocks: [
        {
          steps: [
            { title: "Bring your own guitar", text: "A new guitar and a new amp at the same time tell you nothing." },
            { title: "Play softly, then hard", text: "The tone should change with your hand, not just get louder." },
            { title: "Try it at home volume", text: "In the shop everything sounds great on five. You will be living with it on two." },
            { title: "Turn every knob", text: "Crackling can often be cured. If you buy used, bring a friend who knows amps." },
            { title: "Lift it", text: "The stairs at home are longer than the ones in the shop." },
          ],
        },
        "One more thing: never open up a tube amp yourself. There can be dangerous voltage inside, even when it is unplugged. Let a technician do that.",
      ],
    },
    {
      heading: "Once it is home",
      blocks: [
        "Start with [our settings for blues tone](/learn/instruments/best-blues-guitar-for-beginners#amp-settings). They show where the knobs go for single coils and humbuckers. No guitar yet? We have a [guide to that too](/learn/instruments/best-blues-guitar-for-beginners).",
      ],
    },
  ],
  faq: [
    { q: "What is the best cheap amp for blues?", a: "If you want real tubes, the Harley Benton TUBE5 is an honest place to begin. If you need headphones, take a Boss Katana Mini or a Katana 25." },
    { q: "Is the Fender Blues Junior too loud for home?", a: "It can be. 15 tube watts fill a small club, and it has no switch for lower power. In a flat, 1 to 5 watts is the kinder choice." },
    { q: "Do I need a tube amp to play blues?", a: "No. [B.B. King](artist:bb-king) played a Lab Series L5 for years, and there is not a single tube in it. Nobody asked for their money back." },
  ],
};

export default body;
