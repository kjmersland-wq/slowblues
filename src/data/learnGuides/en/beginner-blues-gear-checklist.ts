import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "The guitar is only half the shopping list. The other half is small, cheap and easy to forget until the shop has closed. Here is what you need for blues, what can wait, and what you can borrow.",
  sections: [
    {
      heading: "The whole list",
      blocks: [
        {
          table: {
            columns: ["What", "Do you need it?", "Why"],
            rows: [
              [
                "Guitar",
                "Yes",
                "See [six guitars under 500 euros](/learn/instruments/best-guitars-for-slow-blues-under-500)",
              ],
              ["Tuner", "Yes", "A free app will do. A clip works when the room is noisy."],
              ["Cable", "Electric only", "Three metres is plenty at home"],
              ["Practice amp", "Electric only", "Small, with a headphone output"],
              ["Picks", "Yes", "Buy a handful. They vanish."],
              ["Spare strings", "Yes", "One always breaks on a Sunday"],
              ["Strap", "Yes, if you stand", "And it steadies the guitar when you sit"],
              ["Slide", "From lesson six", "Glass is softer, metal is brighter"],
              ["Capo", "It can wait", "Handy when you sing"],
            ],
          },
        },
      ],
    },
    {
      heading: "The small things we would buy",
      blocks: [
        {
          gear: [
            { id: "korg-pitchclip-2", text: "Clips onto the headstock and feels the note through the wood, so it does not care about the television." },
            { id: "daddario-exl110", text: "Nickel strings from 10 to 46. A common set, thin enough to bend and thick enough to give something back." },
            { id: "dunlop-tortex-088", text: "Twelve picks of 0.88 mm. Stiff enough for single notes, soft enough for a shuffle." },
            { id: "boss-cable-3m", text: "Three metres with a straight plug at each end. Nothing exciting, and that is the point." },
          ],
        },
      ],
    },
    {
      heading: "Your first amp",
      blocks: [
        "At home you need little power and a headphone output. The [Boss Katana Mini](gear:boss-katana-mini) runs on batteries and has both. If you would rather have a real tube, look at the [Marshall DSL5CR](gear:marshall-dsl5cr). It costs more, turns down to half a watt and has a headphone output too. The rest is in our [guide to blues amps](/learn/instruments/blues-amp-buying-guide).",
      ],
    },
    {
      heading: "Strings: which ones for blues?",
      blocks: [
        {
          list: [
            "**Electric:** a set of 9s is easiest to bend, 10s give a little more to dig into. Both are fine for blues.",
            "**Acoustic:** ask for light strings. They are kinder while your fingertips grow a new layer.",
            "**Slide:** go one step thicker, so the glass does not push the string down onto the frets.",
            "**Change them** when they feel rough or refuse to stay in tune. If you play every day, that is every month or two.",
          ],
        },
      ],
    },
    {
      heading: "Do you need a capo?",
      blocks: [
        "Not to begin with. Our course is in E, with open strings, and needs nothing on the neck. A capo comes in when you sing and the key is wrong for your voice: you keep the easy chords and move everything up. [Albert Collins](artist:albert-collins) used one high up the neck, and nobody called that cheating. The [Dunlop Trigger Fly](gear:dunlop-trigger-fly) fits both electric and acoustic.",
      ],
    },
    {
      heading: "What can wait",
      blocks: [
        {
          list: [
            "**Pedals.** Play for a few months first. Then read about [reverb and overdrive](/learn/instruments/blues-amp-buying-guide#pedals).",
            "**A second guitar.** You will want one. Wait anyway.",
            "**A hard case.** A padded bag is enough until you start travelling.",
            "**A looper.** Good fun once you can keep time, and a mirror that never lies.",
          ],
        },
      ],
    },
    {
      heading: "Playing harmonica instead?",
      blocks: [
        "Then the list is one line long: a diatonic harmonica in A. It fits our whole [harmonica course](/learn/play/harmonica). The [Hohner Special 20](gear:hohner-special-20-a) is a safe place to start.",
      ],
    },
    {
      heading: "Before the first evening",
      blocks: [
        {
          steps: [
            { title: "Tune up", text: "Use the clip, or the tones on our [guitar page](/learn/instruments/best-blues-guitar-for-beginners)." },
            { title: "Turn the amp down before you plug in", text: "Your ears and the neighbours will thank you." },
            { title: "Leave the guitar out", text: "On a stand or a hook, not in its bag under the bed. A guitar you can see gets played." },
            { title: "Open lesson one", text: "The [guitar course](/learn/play/guitar) is free and starts from nothing." },
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "What does a beginner need to play blues guitar?", a: "A guitar that stays in tune, a tuner, a few picks and spare strings. For electric you also need a small amp and a cable. Everything else can wait." },
    { q: "Are starter kits a good idea?", a: "Some are. Look at which guitar is in it first. If the box does not say, pick the parts yourself. It takes ten minutes with the list above." },
    { q: "Can I play electric guitar without an amp?", a: "For a few evenings, yes, in a quiet room. But you will not hear what your hand does to the tone, and in blues that is half the lesson." },
  ],
};

export default body;
