import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "The best blues guitar for a beginner stays in tune, does not hurt to play and makes you want to pick it up. The logo matters much less. Here is how to find that guitar for the money you have.",
  sections: [
    {
      heading: "Acoustic or electric?",
      blocks: [
        "Go by the records you love. If it is [Mississippi John Hurt](artist:mississippi-john-hurt) or [Robert Johnson](artist:robert-johnson), buy an acoustic. If it is [B.B. King](artist:bb-king), [Buddy Guy](artist:buddy-guy) or [Stevie Ray Vaughan](artist:stevie-ray-vaughan), buy an electric. There is no rule that says you must start on an acoustic to earn the electric.",
        {
          table: {
            columns: ["", "Acoustic", "Electric"],
            rows: [
              ["Sound", "Delta, Piedmont, country blues", "Chicago, Texas, slow blues"],
              ["Fingertips", "Harder: thicker strings", "Easier: thinner strings"],
              ["Bending notes", "Hard work", "What it was made for"],
              ["Extra cost", "Nothing", "Amp and cable, from about €110"],
              ["At night", "Quiet picking", "Headphones"],
            ],
          },
        },
      ],
    },
    {
      heading: "Our picks at three prices",
      blocks: [
        "One new guitar for each budget, all common enough to find used as well.",
        {
          gear: [
            { id: "harley-benton-te52", text: "The Telecaster shape has two pickups, one switch and no spring bridge to fight with, so it is easy to tune. With a small amp you are playing for about €280." },
            { id: "yamaha-pacifica-112", text: "Two single coils and a humbucker, so it goes from thin and stinging to thick and warm. A guitar you can keep for years." },
            { id: "epiphone-es335", text: "Semi-hollow, two humbuckers, a warm voice that loves slow blues. The body is big: try it sitting down if you are small." },
          ],
        },
        "Prefer acoustic? The [Yamaha F370](gear:yamaha-f370) at about €180 is a sound first guitar, and the [Yamaha FG800](gear:yamaha-fg800) at about €330 has a solid top and more tone.",
      ],
    },
    {
      heading: "What a blues player should listen for",
      blocks: [
        {
          list: [
            "**Pickups.** Single coils are bright and snap back at you. Humbuckers are thicker and quieter. Both are blues: think [Albert Collins](artist:albert-collins) and his Telecaster against [Freddie King](artist:freddie-king) and his Gibson.",
            "**Strings.** Start with a set of 9s or 10s on an electric and light strings on an acoustic. Heavy strings do not give you soul, only blisters.",
            "**Action.** That is the height of the strings above the frets. Too high hurts, too low buzzes. A repairer can fix it in an hour.",
            "**Sustain.** Play one note and let it ring. In slow blues you live inside that one note.",
          ],
        },
      ],
    },
    {
      heading: "The five-minute check in the shop",
      blocks: [
        {
          steps: [
            { title: "Tune it", text: "Then bend a string hard ten times and check again. A small drift is normal on new strings. A big one is not." },
            { title: "Play every fret", text: "Slowly, on every string. Listen for dead notes and buzz, most of all from the 5th to the 12th fret." },
            { title: "Look down the neck", text: "From the body towards the head. It should be almost straight, with no twist." },
            { title: "Feel the edges", text: "Run your hand along the side of the neck. Sharp fret ends will annoy you every single day." },
            { title: "Turn every knob", text: "Crackling can often be cured with contact cleaner. Silence is a repair bill." },
          ],
        },
        "Cannot play yet? Bring a friend who does, or ask someone in the shop to play it while you listen from the other side. A good shop does that gladly.",
      ],
    },
    {
      heading: "Mistakes most of us make",
      blocks: [
        {
          list: [
            "**Spending it all on the guitar.** You also need a tuner (a free app is fine), a strap, picks, spare strings, and for electric an amp and a cable. Set aside €30 to €150.",
            "**Buying the hero's guitar.** The hero's hands are not included.",
            "**The cheapest full pack.** Some are fine, many have an amp that makes everything sound like a wasp in a tin. Choose the guitar first.",
            "**Waiting for the perfect one.** [Hound Dog Taylor](artist:hound-dog-taylor) made glorious noise on a cheap Japanese guitar through an amp with cracked speakers.",
          ],
        },
      ],
    },
    {
      heading: "The first evening",
      blocks: [
        "Tune up with the tones below, sit down, and play one low E slowly while your foot taps. Then go to [lesson one of the guitar course](/learn/play/guitar). It costs nothing and starts with how you hold the thing.",
        { tool: "tuner" },
      ],
    },
  ],
  faq: [
    { q: "Is a Stratocaster or a Les Paul better for blues?", a: "Both have made great blues records. A Strat-type guitar is lighter and brighter, a Les Paul type is heavier and thicker in tone. Try both, and take the one that is comfortable for half an hour." },
    { q: "What size guitar does a 12-year-old need?", a: "Most 12-year-olds manage a full-size electric. If the arm has to stretch over a big acoustic body, choose a smaller body or a three-quarter guitar." },
    { q: "Can I learn blues on a classical guitar with nylon strings?", a: "You can learn chords, rhythm and the 12-bar form on it. Bending and slide work badly on nylon, so change to steel strings on a steel-string guitar when you can. Never put steel strings on a classical guitar, because the neck may not take the pull." },
    { q: "How long before I can play a blues song?", a: "With fifteen minutes most days, a slow 12-bar with three chords is within reach in about two months. It will be slow and a bit rough, and it will be blues." },
  ],
};

export default body;
