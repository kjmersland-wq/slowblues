import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "One is a plank with two pickups. The other has three pickups and a bridge that tilts. Both have made great blues records. Here is the difference you will actually notice, and four guitars to look at.",
  sections: [
    {
      heading: "Two guitars from the same workshop",
      blocks: [
        "In 1950 Fender brought out a guitar that looked like something from a workshop: a flat body, a neck screwed on and two pickups. At first it was called the Broadcaster, and from 1951 the Telecaster. In 1954 came the Stratocaster, with three pickups, a contoured body and a bridge you could tilt with an arm.",
        "Neither was made for the blues. But the musicians in Chicago and Texas needed guitars that could stand being carried in and out of clubs, and that could cut through drums, piano and people. [Muddy Waters](artist:muddy-waters) chose a Telecaster. [Buddy Guy](artist:buddy-guy) got a Stratocaster in 1957, after his Les Paul was stolen at a gig.",
      ],
    },
    {
      heading: "What matters when you play blues?",
      blocks: [
        {
          list: [
            "**Tone:** Both have single coil pickups, which are bright and answer the hand quickly. The Telecaster is often drier and more direct, especially at the bridge. The Stratocaster is a little rounder and has more sounds in between.",
            "**Playability:** The scale length is the same, 648 millimeters, so the strings feel about equally tight. The Stratocaster is carved away where your arm and ribs rest. An ordinary Telecaster has sharper edges. After an hour on the sofa you notice.",
            "**Durability:** The Telecaster has a fixed bridge. If a string breaks, the others stay more or less in tune. On a Stratocaster with a floating bridge the whole guitar can drift, and when you bend one string, the others sag a little.",
            "**Feel:** Nobody can measure this one for you. The guitar you take down from the wall is the right one.",
          ],
        },
        "They have one thing in common that is not all pleasant: single coil pickups hum a little, especially near lamps and screens. Turn a little in the room and it often gets better.",
      ],
    },
    {
      heading: "Telecaster: not much to hide behind",
      blocks: [
        "The Telecaster has two pickups, one switch, one volume knob and one tone knob. The pickup by the neck is warm and muted. The one at the bridge is sharp and honest. If you play carelessly, you hear it at once. That is annoying at first and useful in time.",
        "Muddy Waters used his for slide and short, heavy phrases. [Albert Collins](artist:albert-collins) did something else entirely. He tuned to a minor chord, put the capo high up the neck and snapped the strings with his fingers, so the tone came out cold and hard.",
        "It is only fair to say this: Collins' 1966 Telecaster had a Gibson humbucker at the neck. An ordinary Telecaster will not give you all of that sound. Much of it was in his fingers anyway.",
      ],
    },
    {
      heading: "Stratocaster: more voices",
      blocks: [
        "The Stratocaster has three pickups and, on today's models, a five-way switch. The neck pickup is round and singing, and suits slow blues well. The positions between the pickups give an airier tone that sits nicely behind a singer.",
        "Buddy Guy said of his first one that you could hit a note and hold it till next week. [Stevie Ray Vaughan](artist:stevie-ray-vaughan) played a worn Stratocaster he called Number One. [Robert Cray](artist:robert-cray) has used both types, and sounds like himself on all of them.",
        "The weakness is that there is more to adjust and more that can drift out of tune. If you do not use the arm, a repairer can tighten the springs so the bridge sits firmly against the body. That removes most of the problem.",
      ],
    },
    {
      heading: "Four guitars to look at",
      blocks: [
        {
          gear: [
            { id: "la-select-electric", text: "Three single coil pickups, five positions and a floating bridge. You get all the usual Stratocaster sounds for little money. The bridge is the weak point on inexpensive guitars of this type. Leave the arm off for the first months and it will hold its tuning better." },
            { id: "knoxville-electric", text: "Gear4music's own version of the early Telecaster, with a poplar body, a maple neck and three saddles on the bridge. Easy to tune and easy to understand. It may need a setup, so run your hand over the fret ends when it arrives." },
            { id: "squier-cv60-strat", text: "Bone nut, narrow frets of the old type and a rounder fingerboard that is comfortable for chords. With very low strings, big bends can choke high up the neck, so ask for slightly higher action." },
            { id: "fender-player-ii-tele", text: "A guitar you can settle into. Rosewood fingerboard, 22 frets and a bridge with six saddles, which makes it easier to get each string in tune. It costs many times as much as the Knoxville, and it does not sound many times as good. If this is your first guitar, you can safely wait." },
          ],
        },
        "If you like Squier but want a Telecaster, there is a [Classic Vibe '60s Custom Telecaster](gear:squier-cv60-custom-tele) at about the same price as the Stratocaster. It is included in the article on [what Muddy Waters used](/learn/instruments/muddy-waters-gear).",
      ],
    },
    {
      heading: "Which should you choose?",
      blocks: [
        "Choose a Telecaster if you want things simple, play slide, or like a dry, clear tone. It is also a good choice if you sing and want something that lies steady under the voice.",
        "Choose a Stratocaster if you love long, singing notes, want more sounds to pick from, or sit down a lot when you play.",
        "If you are still in doubt, listen to a Muddy Waters record and a Buddy Guy record on the same evening. Notice which of them you are humming the next day.",
        "Try both types at a friend's house or in a shop if you can. Play one note on the third string and let it stand. Feel the weight, and the edge against your arm. Spend ten minutes on each.",
        "Remember too that the guitar is only half the sound. We have a separate [guide to blues amps](/learn/instruments/blues-amp-buying-guide), and the [beginner's guide](/learn/instruments/best-blues-guitar-for-beginners) tells you what to check when you have the guitar in your hands. Either type can last thirty years if you look after it.",
      ],
    },
  ],
  faq: [
    { q: "Is a Telecaster or a Stratocaster better for beginners?", a: "The Telecaster is easier to tune and look after, because the bridge is fixed. The Stratocaster is often more comfortable to sit with. Both are good to learn on." },
    { q: "Which blues guitarists played a Telecaster?", a: "Muddy Waters and Albert Collins are the two best known. Robert Cray has used both Telecaster and Stratocaster." },
    { q: "Does a Stratocaster need tuning more often?", a: "Often, yes, if the bridge floats and you use the arm. With the bridge tightened down against the body the difference is small." },
  ],
};

export default body;
