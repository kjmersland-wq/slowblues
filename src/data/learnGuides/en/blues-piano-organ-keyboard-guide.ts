import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Piano, organ or both in one? How many keys, which amp, and what do all those levers do? Here is what you need to buy right and dial in a real blues sound.",
  sections: [
    {
      id: "choose",
      heading: "What do you want to play?",
      blocks: [
        {
          table: {
            columns: ["", "Digital piano", "Organ or “clone”", "Stage keyboard"],
            rows: [
              ["Keys", "88, heavy, with hammers", "61, light, fast", "61 to 88, in between"],
              ["Strengths", "Piano feel, practice at home", "Hammond sound and Leslie", "Everything in one box at a gig"],
              ["Weakness", "Organ tricks are slow", "Poor for piano pieces", "Costs more, more menus"],
              ["Suits", "You who want to be a pianist", "You who dream of a B-3", "You who play in a band"],
            ],
          },
        },
        "If in doubt, choose a digital piano. Fingers used to heavy keys can handle light ones. The other way round hurts.",
      ],
    },
    {
      id: "piano",
      heading: "A piano for home",
      blocks: [
        "Look for 88 weighted keys, a pedal input and a headphone output. The number of sounds means almost nothing. You will use three.",
        {
          gear: [
            { id: "casio-cdp-s110", text: "88 hammer-action keys in a slim case. All you need for the first years." },
            { id: "roland-fp-10", text: "A step up in how the keys feel under your fingers." },
            { id: "roland-fp-40", text: "Better speakers and more sounds, for home and small stages." },
          ],
        },
        "**Do you have an old acoustic piano?** Have it tuned once or twice a year, and keep it away from heaters, outside walls and sun. A slightly worn tone is not a fault in the blues. It is a feature.",
      ],
    },
    {
      id: "organ",
      heading: "The organ sound",
      blocks: [
        { photo: "hammond-b3", caption: "A Hammond B-3 from 1958 at the instrument museum in Phoenix. One of these weighs well over a hundred kilos. That is why “clones” exist." },
        "Hammond built the B-3 from 1955 to 1974. Inside, 96 small metal wheels spin in front of magnets, and the drawbars blend them. Beside it stands a Leslie, a cabinet where the sound literally goes round. Today you can have it in something you carry under your arm.",
        {
          gear: [
            { id: "yamaha-reface-yc", text: "37 mini keys, nine drawbars, a rotary speaker effect and built-in speakers. Runs on batteries. A toy that is not a toy." },
            { id: "nord-electro-7-61", text: "Organ with real drawbars, piano and more sounds in the same light box. Made for people who play out." },
            { id: "crumar-mojo", text: "Built like a real tonewheel organ, with organ keys and drawbars. Only nine kilos." },
          ],
        },
      ],
    },
    {
      id: "drawbars",
      heading: "Set up the organ",
      blocks: [
        { figure: "drawbars" },
        {
          steps: [
            { title: "Start with 888000000", text: "First three drawbars all the way out, the rest in." },
            { title: "Switch on percussion", text: "Third harmonic, short and soft. That is the plop in front of each note." },
            { title: "Vibrato/chorus", text: "Off for a clear sound, C-3 for the big, warm one." },
            { title: "Leslie", text: "Slow first. Fast only when things should lift." },
            { title: "Overdrive", text: "A little. It should growl when the pedal is on the floor, not all the time." },
          ],
        },
        "**No Leslie effect on the instrument?** Look for “rotary” in the menu or on the amp. Use the slow setting, and not much of it.",
      ],
    },
    {
      id: "sound",
      heading: "Set up the piano sound",
      blocks: [
        {
          table: {
            columns: ["Feeling", "Sound", "Setting"],
            rows: [
              ["Chicago", "Acoustic piano, an “upright” if you have it", "Take out some bass, lift the mids, little reverb"],
              ["Soul and slow", "Electric piano", "Slow tremolo, a touch of drive"],
              ["The ballad", "Grand piano", "Some reverb, and play softly"],
              ["Boogie", "Piano with a hard touch curve", "No reverb, clear treble"],
            ],
          },
        },
        "Find “touch” or “velocity” in the menu. If you play softly and it all sounds dead, choose lighter. If everything shouts, choose heavier. It takes a minute and changes the instrument.",
      ],
    },
    {
      id: "setup",
      heading: "Set it up right",
      blocks: [
        {
          list: [
            "**Height:** your forearms should be level when your fingers rest on the keys.",
            "**Standing:** same rule. Do not bend your wrists upward to reach.",
            "**Organ and piano together:** organ on top, tilted slightly toward you.",
            "**The pedal:** put it on a rubber mat or tape it down. Otherwise it runs away in bar five.",
            "**Does the pedal work backwards?** Turn the instrument off, plug the pedal in, and turn it on again without stepping on it.",
          ],
        },
        {
          gear: [
            { id: "keyboard-stand", text: "A folding X stand. Find the right height and mark the hole with tape." },
            { id: "sustain-pedal", text: "A pedal that feels like a piano's. The little squares that come in the box always slide away." },
          ],
        },
      ],
    },
    {
      id: "amps",
      heading: "An amp for keys",
      blocks: [
        "Do not use a guitar amp for piano. It is made to colour the sound, and it makes a piano muddy. For organ, on the other hand, it can be glorious.",
        {
          gear: [
            { id: "dka-80-amp", text: "80 watts, a 10-inch speaker and Bluetooth. For home and small rehearsals." },
            { id: "vox-vx50-kb", text: "50 watts with three channels and a microphone input in a box you carry in one hand." },
            { id: "roland-kc-400", text: "150 watts, a 12-inch speaker and four channels. Keeps up with a drummer." },
          ],
        },
        "If you play through a PA you only need a small amp as your own monitor, or none at all.",
      ],
    },
    {
      id: "connect",
      heading: "Plugging in",
      blocks: [
        {
          steps: [
            { title: "Mono or stereo", text: "With only one cable, use the output marked L/MONO. Use R and you lose half the piano." },
            { title: "To an amp", text: "An ordinary jack cable, ideally under six metres." },
            { title: "To a PA", text: "Jack cable to a DI box, and a microphone cable from there to the mixer. That spares you the hum." },
            { title: "Volume", text: "About three quarters on the instrument, and the rest on the amp." },
            { title: "Order", text: "Instrument on first, amp last. Off in the opposite order." },
          ],
        },
        {
          gear: [
            { id: "behringer-di100", text: "The DI box you will find in half the cable cases in the world." },
          ],
        },
        "The [stage guide](/learn/instruments/blues-band-stage-setup) shows the whole band wired together.",
      ],
    },
    {
      id: "used",
      heading: "Buying used?",
      blocks: [
        {
          list: [
            "Press every single key, softly and hard. They should all answer alike.",
            "Pull all the drawbars and turn all the knobs while it sounds. Listen for crackle.",
            "Check that the power supply is included. It is often the thing that is missing.",
            "A real Hammond: ask when it was last oiled, and bring three strong friends.",
          ],
        },
        "Ready? [Learn blues piano and organ](/learn/play/blues-piano-and-organ) begins with two fingers.",
      ],
    },
  ],
  faq: [
    { q: "How many keys do I need for blues?", a: "88 if you want to learn piano, 61 if you want to play organ or stand on a small stage. With fewer than 49 the left hand soon runs out of room." },
    { q: "Do the keys have to be weighted?", a: "For piano yes, ideally with hammer action. For organ no. Organ playing is built on fast, light keys." },
    { q: "What is a Leslie?", a: "A speaker cabinet where a horn and a drum rotate, so the sound floats around the room. Most modern organs have a digital version built in." },
    { q: "Can I use a guitar amp for keyboard?", a: "For organ it can be lovely. For piano it turns muddy. A keyboard amp or an active speaker is the right tool." },
  ],
};

export default body;
