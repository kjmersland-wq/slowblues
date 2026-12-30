import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Electric or upright, how big an amp, and how do you get the neck to stop arguing? Here is what you need to buy right the first time, set the bass up yourself and make it sound like blues.",
  sections: [
    {
      id: "choose",
      heading: "Electric or upright?",
      blocks: [
        {
          table: {
            columns: ["", "Electric bass", "Upright bass"],
            rows: [
              ["Getting started", "The same evening", "A few weeks until the tone settles"],
              ["Sound", "Round and clear, handles volume", "Warm and short, wood and air"],
              ["Space", "Behind a door", "A corner of the living room, and a big car"],
              ["Without an amp", "Almost silent", "Fills a room"],
              ["Suits", "Chicago, Texas, soul blues, blues rock", "Early Chicago, jump, acoustic blues"],
            ],
          },
        },
        "If in doubt, choose electric. You can always move to upright later, and by then you will know the notes.",
      ],
    },
    {
      id: "electric",
      heading: "Choosing an electric bass",
      blocks: [
        { photo: "precision-bass", caption: "A Precision Bass in its case. Leo Fender started selling the model in 1951, and the split pickup arrived in 1957." },
        {
          list: [
            "**P bass:** one split pickup in the middle. Thick, simple and impossible to set completely wrong. This is the sound of a great many blues records.",
            "**J bass:** two pickups and a slimmer neck. More growl and more choices.",
            "**PJ:** a P pickup and a J pickup on the same bass. Good when you do not know what you like yet.",
            "**Short scale (30 inches):** the frets sit closer together. Kind to children, small hands and sore shoulders. The usual length is 34 inches.",
          ],
        },
        {
          gear: [
            { id: "la-select-bass", text: "A whole bass for little money. Spend what you save on an amp and an hour of setup." },
            { id: "squier-affinity-pj", text: "Two pickups, so you get both the thick sound and the growl. The safest first bass on the list." },
            { id: "fender-player-ii-p", text: "The classic P bass. It lasts thirty years and is easy to sell again." },
          ],
        },
        "If the neck is too long, try this one:",
        {
          gear: [
            { id: "ibanez-tmb30", text: "Short neck, light body and two pickups. Good for teenagers, and for anyone who plays sitting down." },
          ],
        },
      ],
    },
    {
      id: "strings",
      heading: "Strings: round or flat?",
      blocks: [
        "Strings change the sound more than a new bass does.",
        {
          list: [
            "**Roundwound** strings have ridges you can feel. A clear tone with a little scrape. Most new basses come with them.",
            "**Flatwound** strings are as smooth as a ruler. Dark, short tone, close to an upright. They last for ages and are gentle on your fingers.",
          ],
        },
        {
          gear: [
            { id: "daddario-exl170", text: "Standard roundwounds, 45 to 100. Change them when the bass sounds like a wet rope." },
            { id: "daddario-chromes-ecb81", text: "Flatwounds for the old sound. Fit them once and you may never go back." },
          ],
        },
        "Change one string at a time, so the neck keeps its tension.",
      ],
    },
    {
      id: "setup",
      heading: "Set up the electric yourself",
      blocks: [
        "You need hex keys, a small screwdriver, a tuner, a capo and a ruler marked in half millimetres. Put new strings on first, and do everything in this order.",
        { figure: "bass-setup" },
        {
          steps: [
            { title: "Tune the bass", text: "Every measurement counts only when the strings are in tune." },
            { title: "Measure the neck curve", text: "Capo on the 1st fret. Press the E string down at the last fret. At the 8th fret there should be about 0.3 mm of air, roughly a business card." },
            { title: "Adjust the truss rod gently", text: "Too much air: turn clockwise. Too little: anticlockwise. A quarter turn, tune again, measure again. If it is tight and will not move, stop and see a repair person." },
            { title: "Set the string height", text: "Measure at the 17th fret with the capo off. About 2.4 mm for E and 2.0 mm for G is a good place to begin. If it buzzes everywhere, go up a little." },
            { title: "Set the pickup", text: "Press the string down at the last fret. About 2.8 mm under E and 2.0 mm under G. Too close gives uneven sound and strange notes." },
            { title: "Set the octave", text: "Compare the harmonic above the 12th fret with the fretted note in the same place. If the fretted note is sharp, move the saddle back. If it is flat, move it forward." },
          ],
        },
        "The numbers are Fender's starting point for a common neck with a radius of 9.5 to 12 inches. If you play hard you will want slightly higher strings. Would you rather not turn screws? Take the bass to a guitar tech once. It changes a cheap bass more than anything else.",
      ],
    },
    {
      id: "knobs",
      heading: "The knobs on the bass",
      blocks: [
        {
          list: [
            "**Volume:** start on full, and back off a little if it gets harsh.",
            "**Tone:** roll off half of it. For old-time blues, roll off nearly all of it.",
            "**Two volume knobs (J or PJ):** neck pickup on full, the rear one on half.",
            "**Where you pluck:** near the neck is warm, near the bridge growls. It is the best tone control you own, and it is free.",
          ],
        },
      ],
    },
    {
      id: "upright",
      heading: "Choosing an upright",
      blocks: [
        "Most adults play a 3/4. It sounds small, but it is the normal size. A 4/4 is rare.",
        {
          list: [
            "**Laminated** wood shrugs off dry air, car rides and cellars. Good enough for blues, and many prefer the short note.",
            "**A solid top** gives more depth and life, but cracks more easily in dry air. Keep the humidity between 40 and 60 percent.",
            "**An electric upright** has the same scale and feel, but fits in a small car and does not howl on stage.",
          ],
        },
        {
          gear: [
            { id: "electric-double-bass", text: "A slim upright with pickup, preamp and headphone output. You can practise in the middle of the night." },
            { id: "student-double-bass", text: "An acoustic 3/4 with a laminated top, bow and case. Built for life on the road." },
            { id: "deluxe-double-bass", text: "A solid carved top and warmer lows. For when you know it is going to be the upright." },
          ],
        },
        "Put some money aside for a violin maker or bass workshop. A new upright nearly always needs a setup before it is good to play.",
      ],
    },
    {
      id: "upright-setup",
      heading: "Setting up the upright",
      blocks: [
        {
          list: [
            "**The bridge** is loose and held by the strings. It should stand straight, feet flat on the top, in line with the notches in the f-holes. If it leans toward the neck, slacken the strings a little and ease it back with both hands.",
            "**String height** is measured at the end of the fingerboard. A common classical setup is around 10 mm for E and 5 mm for G. Many who play pizzicato sit at half that. If the bridge has adjuster wheels you can turn them yourself, equally on both sides.",
            "**The soundpost** inside the bass is not yours to touch. If it falls, slacken the strings and call the workshop.",
            "**Strings:** gut or synthetic gut gives thump and a short ring. Steel gives a longer note and is easier to amplify.",
          ],
        },
        { photo: "alex-dixon-basses", caption: "Alex Dixon with a P-style bass and an upright. Same job, two temperaments." },
      ],
    },
    {
      id: "amps",
      heading: "Choosing a bass amp",
      blocks: [
        "Low notes need more power than high ones. A 20 watt guitar amp is loud. A 20 watt bass amp is for the living room. Do not play bass loudly through a guitar amp, because the speaker was not built for it.",
        { photo: "bass-and-amp", caption: "A Precision Bass and a Fender Bassman. The first Bassman was made for exactly this kind of bass." },
        {
          table: {
            columns: ["Where", "How much you need"],
            rows: [
              ["At home", "10 to 40 watts, an 8-inch speaker, or headphones"],
              ["Practice without drums", "40 to 50 watts"],
              ["Band with drums", "100 watts or more, one 12-inch or 2 x 10"],
              ["Bigger stage", "300 to 500 watts, or a line straight to the PA"],
            ],
          },
        },
        "At home:",
        {
          gear: [
            { id: "vox-amplug-3-bass", text: "The size of a matchbox. Straight into the bass, headphones in, and nobody hears you." },
            { id: "fender-rumble-25", text: "Light and simple, with a headphone output. A whole generation started on one." },
            { id: "ampeg-rocket-bass-108", text: "30 watts and the round Ampeg sound many bass players grew up with." },
          ],
        },
        "With a band:",
        {
          gear: [
            { id: "orange-crush-bass-50", text: "A 12-inch speaker and a built-in tuner. Good for practice and small rooms." },
            { id: "fender-rumble-100", text: "The least we would bring to a drummer. Easy to carry." },
            { id: "fender-rumble-500", text: "2 x 10 inches and power to spare. Weighs less than you think." },
          ],
        },
      ],
    },
    {
      id: "settings",
      heading: "A good blues tone in five minutes",
      blocks: [
        {
          table: {
            columns: ["", "Bass", "Low mids", "High mids", "Treble"],
            rows: [
              ["Old Chicago", "5", "6", "4", "2"],
              ["Shuffle with a band", "5", "7", "5", "4"],
              ["Slow blues", "6", "5", "4", "3"],
              ["Blues rock", "5", "6", "7", "5"],
            ],
          },
        },
        "On this scale 5 is the middle. Start there and move one knob at a time. If you vanish in the band, turn up the mids, not the bass. If the room booms, turn down the bass and lift the amp off the floor.",
      ],
    },
    {
      id: "pickup",
      heading: "The upright through an amp",
      blocks: [
        "An upright and high volume is an argument about howling. Here is how you win it:",
        {
          steps: [
            { title: "Fit a pickup", text: "It catches the sound in the wood instead of in the air." },
            { title: "Stand in front and to one side", text: "Do not let the amp point straight into the f-holes." },
            { title: "Cut the very bottom", text: "If there is a filter marked HPF or low cut, use it. The rumble goes, the note stays." },
            { title: "Flip the phase", text: "If you have a phase button, try both positions and keep the one that howls least." },
          ],
        },
        {
          gear: [
            { id: "kna-db-1", text: "Wedges into the bridge without changing the bass. An easy way to begin." },
            { id: "fishman-bp-100", text: "Two elements at the bridge and a strong, clear tone that cuts through." },
          ],
        },
      ],
    },
    {
      id: "used",
      heading: "Buying used?",
      blocks: [
        {
          list: [
            "Look down the neck. It should be nearly straight, with no twist.",
            "Play every fret on every string. Listen for buzz and dead notes.",
            "Turn every knob. Crackle is cheap to fix, a crooked neck is not.",
            "On an upright: look for cracks in the top, open seams and a neck that has come loose.",
            "Bring someone who plays. It costs you a coffee.",
          ],
        },
        "Then you just have to begin. [Learn to play blues bass](/learn/play/blues-bass) takes you through your first 12-bar.",
      ],
    },
  ],
  faq: [
    { q: "How many watts do I need for bass with drums?", a: "Count on 100 watts as a minimum with acoustic drums. If the venue has a PA you can use a smaller amp for yourself and send a line to the mixer." },
    { q: "Can I use my guitar amp for bass?", a: "Very quietly, yes. Loud playing can wreck the speaker. A small bass amp or a headphone amp is safer." },
    { q: "Which bass suits a child?", a: "One with a short 30-inch scale. It is easier to reach around and weighs less. Plenty of adults keep theirs, too." },
    { q: "How often should I set up my bass?", a: "Check it when the seasons change. The neck moves with the humidity. Often a quarter turn of the truss rod is all it takes." },
  ],
};

export default body;
