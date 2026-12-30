import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "A blues kit is small, warm and easy to carry. Here is what to buy, how to set it up for your body, and how to tune the drums so they sing instead of thud.",
  sections: [
    {
      id: "choose",
      heading: "Acoustic or electronic?",
      blocks: [
        {
          table: {
            columns: ["", "Acoustic", "Electronic"],
            rows: [
              ["Sound", "Alive, but always loud", "Headphones, and peace in the house"],
              ["Space", "Two metres by two", "A corner"],
              ["Feel", "Real heads and cymbals", "Mesh heads come close, rubber cymbals not quite"],
              ["Band", "Ready for the stage", "Needs a PA or an amp"],
              ["The neighbour", "Has to like blues", "Only notices tapping through the floor"],
            ],
          },
        },
        "If you live in a flat, go electronic at home and use the acoustic kit in the rehearsal room. Many rooms have one standing there.",
      ],
    },
    {
      id: "parts",
      heading: "What do you need for blues?",
      blocks: [
        { photo: "ludwig-kit", caption: "Four drums and a few cymbals. You do not need more. Notice the rug underneath and the cushion inside the bass drum." },
        {
          list: [
            "**Bass drum:** 18 to 22 inches. Small gives a warm “boom”, big gives more push.",
            "**Snare:** 14 inches. The most important drum you own.",
            "**One tom and one floor tom:** 12, and 14 or 16 inches.",
            "**Hi-hat:** 14 inches, thin and dark rather than bright and sharp.",
            "**Ride:** 20 to 22 inches. This is where the shuffle lives.",
            "**Stool, two stands, a pedal.** The stool is the one place you should never save money.",
          ],
        },
      ],
    },
    {
      id: "kits",
      heading: "Choosing a kit",
      blocks: [
        "At home, with headphones:",
        {
          gear: [
            { id: "visiondrum-kit", text: "Mesh heads that give under the stick. A good first year for little money." },
            { id: "roland-td-02k", text: "Quiet and solid. Lets you practise with a metronome and your own songs in your ears." },
          ],
        },
        "Acoustic:",
        {
          gear: [
            { id: "bdk-20-drum-kit", text: "Complete with cymbals and a stool. Fine for the rehearsal room. Replace the cymbals first." },
            { id: "ludwig-breakbeats", text: "Small drums with a big sound, made for tight stages and small cars. Cymbals are extra." },
            { id: "gretsch-catalina-jazz", text: "A round, old-time tone that fits slow blues perfectly. Stands and cymbals are extra." },
          ],
        },
      ],
    },
    {
      id: "snare",
      heading: "Snare and cymbals",
      blocks: [
        "If you have a simple kit, these are the two best places to spend money. A good snare and a good ride make everything else sound more expensive.",
        {
          gear: [
            { id: "ludwig-supralite", text: "Steel, 14 x 6.5 inches. Quick to answer and takes hard use." },
            { id: "ludwig-supraphonic", text: "The snare you have heard on countless records. A purchase for life." },
          ],
        },
        "Cymbals:",
        {
          gear: [
            { id: "meinl-hcs-set", text: "Hi-hat and crash-ride together. An honest start." },
            { id: "zildjian-planet-z-set", text: "A whole set, and a clear step up from what comes with cheap drums." },
            { id: "zildjian-k-sweet-ride", text: "21 inches, dark and clear. Play a shuffle on it for ten minutes and you will understand the price." },
          ],
        },
      ],
    },
    {
      id: "setup",
      heading: "Set up the kit for your body",
      blocks: [
        { figure: "drum-kit" },
        "Start with the stool and build the kit around you. Never the other way round.",
        {
          steps: [
            { title: "The stool", text: "Your thighs should point slightly down. Put your feet on the floor where they land by themselves." },
            { title: "The pedals", text: "Move the bass drum and hi-hat to your feet, not your feet to the pedals." },
            { title: "The snare", text: "Between your knees, about five centimetres above the thigh. It may lean slightly toward you." },
            { title: "The hi-hat", text: "High enough for the left hand to strike the snare freely under the right arm." },
            { title: "The toms", text: "A gentle tilt toward you. Steep toms mean hard strokes and ruined heads." },
            { title: "The ride", text: "Close enough that your elbow hangs down as you play. If the shoulder aches, it is too far away." },
            { title: "The rug", text: "Put a rug underneath and mark with tape where everything stands. Next time you are done in five minutes." },
          ],
        },
        "If you are left-handed, mirror the whole layout.",
      ],
    },
    {
      id: "tuning",
      heading: "Tune the drums",
      blocks: [
        "Drums are tuned, just like guitars. You need a drum key and ten calm minutes per drum.",
        {
          steps: [
            { title: "Put the head on", text: "Wipe the edge clean. Turn every screw by hand as far as it will go." },
            { title: "Work across", text: "A quarter turn on one screw, then the one opposite. Go on until the wrinkles are gone." },
            { title: "Tap by each screw", text: "A couple of centimetres in from the edge. All should give the same note. Bring the low one up." },
            { title: "The bottom head", text: "On toms, about the same note as the top. On the snare, a little higher." },
            { title: "Listen from a distance", text: "From the stool you mostly hear click. Ask someone else to play, and walk out into the room." },
          ],
        },
        "**The bass drum:** tighten until the wrinkles vanish, then about half a turn more. Lay a rolled-up towel lightly against both heads. You get a boom instead of a boooom.",
        "**The wires under the snare:** tighten until they answer soft strokes, no more. Too tight, and you choke the drum.",
        "**Does it rattle when the bass plays?** Everyone's does. Loosen the two screws beside the wires a little.",
        {
          gear: [
            { id: "remo-ambassador-14", text: "White, rough head for the snare. You need this if you want to play with brushes." },
          ],
        },
      ],
    },
    {
      id: "damping",
      heading: "Dampen wisely",
      blocks: [
        "Try tuning again before you dampen. If you still need it, keep it small:",
        {
          list: [
            "A little piece of gaffer tape near the edge of the head.",
            "A wallet on the snare gives the dry sixties sound.",
            "A thin tea towel over the whole drum gives the really old, dark thump.",
          ],
        },
      ],
    },
    {
      id: "sticks",
      heading: "Sticks, brushes and the things you always need",
      blocks: [
        {
          gear: [
            { id: "premier-practice-pad", text: "Practise anywhere. The best time you spend on drums is in front of the TV." },
            { id: "vic-firth-7a", text: "Thin and light. Kind to wrists and small stages." },
            { id: "vic-firth-heritage-brushes", text: "Brushes for slow blues and small rooms." },
            { id: "drum-throne", text: "A stool that does not wobble. Your back will thank you in ten years." },
            { id: "musician-earplugs", text: "They turn things down without turning them to porridge. Wear them every time." },
          ],
        },
        "American health advice allows 8 hours at 85 decibels but only about 15 minutes at 100. A drum kit in a small room passes 100 easily.",
      ],
    },
    {
      id: "stage",
      heading: "On a small stage",
      blocks: [
        {
          list: [
            "Ask whether the venue has drums. If so, bring only your snare, cymbals and stool.",
            "In a pub the kit seldom needs a microphone. If you use one, put it in front of the bass drum.",
            "Play to the room. Thin sticks or brushes are better than the others turning up.",
            "The [stage guide](/learn/instruments/blues-band-stage-setup) shows where everyone stands and what plugs in where.",
          ],
        },
        "Time to play. [Learn blues drums](/learn/play/blues-drums) begins with your very first bar.",
      ],
    },
  ],
  faq: [
    { q: "How big a drum kit do I need for blues?", a: "Four drums are plenty: bass drum, snare, one tom and a floor tom. With a hi-hat and a ride you have it all. Many get by with just three drums." },
    { q: "How often should I change drumheads?", a: "When the head has dents, has lost its coating in the middle or will no longer tune cleanly. For someone who practises at home, that is often once a year on the snare." },
    { q: "Is an electronic kit noisy?", a: "Not much in the air, but the bass pedal goes straight into the floor. A thick rug or a damping mat helps a lot in a flat." },
    { q: "What should I upgrade first?", a: "The heads, then the ride, then the snare. New heads and good tuning make a cheap kit unrecognisable." },
  ],
};

export default body;
