import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Nobody notices the bass until it stops. Here you learn to hold it, quiet it and walk it through a whole 12-bar, on electric and on upright. You do not need to read music.",
  sections: [
    {
      heading: "Your job in a blues band",
      blocks: [
        "The guitar player tells the story. You build the house it happens in. The bass says which chord we are on and where the beat is, and says it so calmly that everyone else dares to let go.",
        { photo: "alex-dixon-basses", caption: "Alex Dixon, grandson of Willie Dixon, with both tools of the trade: an upright and a Fender-style bass." },
        "[Willie Dixon](artist:willie-dixon) played upright on many of the records that came out of Chess in Chicago. Through the 1950s the electric bass took over more and more stages. The job never changed, so everything on this page goes for both.",
        {
          list: [
            "**Electric bass** gets you going fastest. The frets help you find the note.",
            "**Upright bass** has no frets, takes up more room and gives you a warm, short note nothing else can copy.",
            "**Not sure?** Start on electric. Your fingers learn the order of things, and that comes with you. The [gear guide](/learn/instruments/blues-bass-and-amp-guide) helps you choose.",
          ],
        },
      ],
    },
    {
      id: "electric",
      heading: "Lesson 1: Tune and hold the electric bass",
      blocks: [
        {
          steps: [
            { title: "Tune from the thickest string", text: "The strings are E, A, D and G, the same as the four lowest on a guitar, only an octave down." },
            { title: "Hang it right", text: "Wear the strap when you sit, too. The bass should stay put when you stand up. The neck points up a little." },
            { title: "Anchor your thumb", text: "Rest the right thumb on the pickup or on the E string. That is your handrail." },
            { title: "Pluck with two fingers", text: "Index and middle take turns. Pull the finger through the string so it comes to rest on the next one up." },
            { title: "Press right behind the fret", text: "The left finger belongs close to the metal. Halfway between two frets you squeeze twice as hard and it buzzes anyway." },
          ],
        },
        { tool: "bass-tuner" },
        { photo: "bass-headstock", caption: "Always tune up to the note. If you overshoot, drop below it and come back up, or the string will sag." },
        "You are ready when you can play four even notes on each string without looking at your right hand.",
      ],
    },
    {
      id: "upright",
      heading: "Lesson 2: Stand with the upright",
      blocks: [
        "An upright should lean on you, not the other way round. Hold it up with your left hand and you will be worn out in ten minutes.",
        {
          steps: [
            { title: "Set the height", text: "Pull out the endpin until the nut at the top of the fingerboard is about level with your eyebrows. Tighten it well." },
            { title: "Find the balance", text: "Stand a little to the side, behind the bass. Let the back edge rest against your hip and the inside of your left knee. Let go with both hands for a moment. If it stays, you are standing right." },
            { title: "Make a C with the left hand", text: "Thumb behind the neck, opposite the middle finger. Press with the weight of your arm, not with the thumb." },
            { title: "Finger with 1, 2 and 4", text: "Low on the neck you use index, middle and little finger, with the ring finger helping the little one. Index to little finger covers two half steps, not three as on electric." },
            { title: "Pull with the side of the finger", text: "Put the right thumb against the edge of the fingerboard, near the end. Pull the string sideways with the whole side of your index finger. The sound comes from flesh and weight, not speed." },
          ],
        },
        "Without frets your ear is in charge. Play the open A string, find A on the E string, and move the finger until the two stop rubbing against each other. Five minutes of that a day beats any sticker on the neck.",
        "If you get blisters, stop. Calluses come from short sessions, not from bravery.",
      ],
    },
    {
      id: "roots",
      heading: "Lesson 3: The roots through a 12-bar",
      blocks: [
        "Now you play a whole blues with three notes. Four equal beats in every bar, and only the root.",
        {
          table: {
            columns: ["Bar", "Chord", "Where it is on the bass"],
            rows: [
              ["1 to 4", "E7", "Open E string"],
              ["5 and 6", "A7", "Open A string"],
              ["7 and 8", "E7", "Open E string"],
              ["9", "B7", "2nd fret on the A string"],
              ["10", "A7", "Open A string"],
              ["11", "E7", "Open E string"],
              ["12", "B7", "2nd fret on the A string, and round we go again"],
            ],
          },
        },
        "Count out loud. The bass player is the one person who is never allowed to get lost.",
        { tool: "counter" },
        { tool: "backing" },
        "You are ready when you can play three rounds in a row and hold a conversation afterwards without mopping your brow.",
      ],
    },
    {
      id: "muting",
      heading: "Lesson 4: The silence between the notes",
      blocks: [
        "What separates a beginner from a bass player is not the notes. It is what happens when a note has to end.",
        {
          list: [
            "**Left hand:** let the pressure go but leave the finger where it is. The note dies at once.",
            "**Right hand:** the finger that plays next lands a touch early and stops the old note.",
            "**Strings you are not using:** the thumb moves up with you and rests on them.",
            "**The old sound:** lay the edge of your palm lightly on the strings by the bridge and play with your thumb. Short, round and thumping, almost like an upright.",
          ],
        },
        "Practise it like this: a note on 1, silence on 2, a note on 3, silence on 4. The silence should be as exact as the note.",
      ],
    },
    {
      id: "shuffle",
      heading: "Lesson 5: Shuffle",
      blocks: [
        "In a shuffle every beat is split in three, and you play the first and the last. Long, short, long, short.",
        { figure: "shuffle" },
        {
          list: [
            "**Easiest:** stay on four calm beats and let the drums swing around you. Plenty of great records do just that.",
            "**One step up:** add the short note only before 1 and 3. It nudges the band along.",
            "**Common mistake:** making all the eighth notes the same length. Then it marches. Say “hum-py, hum-py” out loud while you play.",
          ],
        },
      ],
    },
    {
      id: "walking",
      heading: "Lesson 6: Walking bass",
      blocks: [
        "Walking is taking a stroll through the chord, with a new note on every beat. You only need one shape.",
        { figure: "bass-walk" },
        {
          table: {
            columns: ["Chord", "First bar", "Second bar"],
            rows: [
              ["E7", "E string 0, 4 · A string 2, 4", "A string 5, 4, 2 · E string 4"],
              ["A7", "A string 0, 4 · D string 2, 4", "D string 5, 4, 2 · A string 4"],
              ["B7 (one bar)", "A string 2 · D string 1, 4 · G string 1", "move on to A7"],
            ],
          },
        },
        "Once the shape is in your fingers, here is the secret: the last note of the bar should point at the next chord. Going to A? Try a G♯ right before it. That is called a leading note, and it is what makes heads nod.",
        "Start at 60 BPM. Speed is what turns up when you stop thinking about it.",
      ],
    },
    {
      id: "slow",
      heading: "Lesson 7: Slow blues",
      blocks: [
        "In a slow blues the beats are far apart and it is tempting to fill the holes. Don't.",
        {
          steps: [
            { title: "Play the root on 1", text: "Let it ring until 3." },
            { title: "Put the fifth on 3", text: "Over E7 that is the 2nd fret on the A string." },
            { title: "Answer only once per line", text: "Walk up to the next chord in the fourth bar, and otherwise stay home." },
          ],
        },
        "[How to play slow blues](/learn/play/how-to-play-slow-blues) explains 12/8 for every instrument.",
      ],
    },
    {
      id: "drummer",
      heading: "Lesson 8: Make friends with the bass drum",
      blocks: [
        "Bass and bass drum should sound like one instrument. Stand where you can see the drummer's foot.",
        {
          list: [
            "Play only when the bass drum plays, for one whole round. Not a note more.",
            "Sit a hair behind the beat in a slow blues, and right on it in a shuffle. Never ahead.",
            "If you cannot hear what the drummer is doing, you are playing too much.",
          ],
        },
        "No drummer yet? Use the [drum page](/learn/play/blues-drums) to learn what to listen for.",
      ],
    },
    {
      id: "turnaround",
      heading: "Lesson 9: Turnaround and ending",
      blocks: [
        "The last two bars are the sign that says “once more”. This one climbs straight into B7:",
        {
          table: {
            columns: ["Beat", "1", "2", "3", "4"],
            rows: [
              ["Bar 11", "E string 0", "E string 4", "A string 0", "A string 1"],
              ["Bar 12", "A string 2, let it ring", "·", "·", "·"],
            ],
          },
        },
        "When the song is ending, play bar 11 the same way and land on E instead of B7. Watch the singer. The ending comes with a nod.",
      ],
    },
    {
      id: "plan",
      heading: "A four-week plan",
      blocks: [
        "Fifteen minutes a day beats two hours on Sunday.",
        {
          table: {
            columns: ["Week", "The first five minutes", "The rest"],
            rows: [
              ["1", "Tuning, holding, two fingers", "Roots with the backing track"],
              ["2", "Note and silence", "A whole 12-bar without counting aloud"],
              ["3", "Shuffle on one chord", "Walking over E7 and A7"],
              ["4", "Walking with leading notes", "Three rounds with a turnaround, and record it"],
            ],
          },
        },
        "After four weeks you are ready for [your first jam](/learn/play/playing-blues-together). Bass players are always let in.",
      ],
    },
    {
      id: "listen",
      heading: "Listen to these",
      blocks: [
        "Play them on something with real low end. On a phone the bass does not exist.",
        {
          list: [
            "**Muddy Waters, “Hoochie Coochie Man”:** Willie Dixon on upright. Hear how much the pause matters.",
            "**Howlin' Wolf, “The Red Rooster”:** Dixon again, so late and so heavy it nearly stops.",
            "**Albert King, “Born Under a Bad Sign”:** Donald “Duck” Dunn. The bass riff is the song.",
            "**B.B. King, “The Thrill Is Gone”:** Jerry Jemmott shows how little you need to play.",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Is bass easier than guitar?", a: "You become useful faster on bass. You can play a whole blues with three notes after a few days. Getting truly good takes as long as it does on anything else." },
    { q: "Can I learn bass without knowing guitar?", a: "Yes. The bass is its own instrument, and many of the best started right there. If you already play guitar you will recognise the strings, but you will have to learn to play less." },
    { q: "How long does it take to learn upright bass?", a: "Count on a few weeks before the note turns round, and a few months before you land in tune without searching. A teacher for the first lessons is money well spent, because a bad hand position can hurt you." },
    { q: "Should I play with my fingers or a pick?", a: "Both are allowed. Fingers give the round blues tone most people are after. A pick adds click and suits harder blues rock." },
  ],
};

export default body;
