import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "The drummer decides whether people nod or go and buy a beer. Here you learn to sit right, play a shuffle and a slow blues, and hold a band together through a whole 12-bar.",
  sections: [
    {
      heading: "Your job in a blues band",
      blocks: [
        "You are not there to impress. You are there to make it easy for everyone else to play. A good blues drummer is steady, listens all the time and knows when to be quiet.",
        { photo: "rob-townsend-drums", caption: "Rob Townsend with The Blues Band. Watch the hands: calm, low and relaxed." },
        "[Little Walter](artist:little-walter) got his push from Fred Below, who had studied reading and swing at a drum school in Chicago before he became the house drummer at Chess in the 1950s. That jazz swing is part of the secret behind the Chicago shuffle.",
        "You do not need a drum kit for the first week. A cushion, two sticks and a foot on the floor will do.",
      ],
    },
    {
      id: "hold",
      heading: "Lesson 1: Sit right and hold the sticks",
      blocks: [
        {
          steps: [
            { title: "Set the stool", text: "Hips a little higher than your knees. Both feet flat on the pedals without stretching." },
            { title: "Find the balance point", text: "Hold the stick between thumb and index finger, about a third of the way up. Let the other fingers rest loosely around it." },
            { title: "Let the stick bounce", text: "Drop it on the drum and let it jump by itself. You steer it, you do not hit with it." },
            { title: "Play low", text: "Lift the stick about a hand's width. Low strokes are more even, and the neighbour sleeps." },
          ],
        },
        "Play right, left, right, left for a minute at 60 BPM. Are all the strokes equally strong? Good. You are a drummer.",
      ],
    },
    {
      id: "kit",
      heading: "Lesson 2: Where is everything?",
      blocks: [
        { figure: "drum-kit" },
        "Put the drums where your hands fall naturally, not the other way round. If you have to reach for something, move it. The [gear guide](/learn/instruments/blues-drum-kit-guide) shows how to set up and tune the kit.",
        {
          list: [
            "**The right hand** plays the hi-hat or the ride. It is the clock.",
            "**The left hand** plays the snare on 2 and 4. It is the answer.",
            "**The right foot** plays the bass drum. It is the heart.",
            "**The left foot** closes the hi-hat on 2 and 4. It comes last, so take your time.",
          ],
        },
      ],
    },
    {
      id: "first",
      heading: "Lesson 3: Your very first bar",
      blocks: [
        "Count “one, two, three, four” out loud and build one layer at a time.",
        {
          table: {
            columns: ["Count", "1", "2", "3", "4"],
            rows: [
              ["Hi-hat", "x", "x", "x", "x"],
              ["Snare", "·", "x", "·", "x"],
              ["Bass drum", "x", "·", "x", "·"],
            ],
          },
        },
        "Hi-hat alone first, for eight bars. Then add the bass drum. Then the snare. If it falls apart, take one layer away again.",
        { tool: "counter" },
        "You are ready when you can do two minutes without stopping while you count out loud.",
      ],
    },
    {
      id: "shuffle",
      heading: "Lesson 4: Shuffle",
      blocks: [
        "The shuffle is the engine of the blues. Every beat is split in three, and you play number one and number three. Long, short, long, short.",
        { figure: "drum-shuffle" },
        {
          steps: [
            { title: "Say it first", text: "“Hum-py, hum-py.” If you can say it, you can play it." },
            { title: "Right hand only", text: "Play the pattern on the hi-hat until it rocks by itself." },
            { title: "Add 2 and 4", text: "The snare should be the strongest thing in the bar." },
            { title: "Add the foot", text: "Begin with 1 and 3. Later you can play the bass drum softly on all four. It should be felt more than heard." },
          ],
        },
        "**Common mistake:** the short note comes too early, and everything turns even and stiff. Wait a little longer than you think.",
        "Once it sits, try the **double shuffle**. The left hand plays the same pattern as the right, but almost silently, with only 2 and 4 strong. It takes some months. It is worth it.",
      ],
    },
    {
      id: "slow",
      heading: "Lesson 5: Slow blues in 12/8",
      blocks: [
        "In a slow blues you count three on every beat: “one-and-a, two-and-a, three-and-a, four-and-a.” Twelve small beats, four big ones.",
        { figure: "drum-slow" },
        { tool: "backing" },
        {
          list: [
            "The hi-hat goes like a clock on the wall. Never faster.",
            "The snare comes on 2 and 4, wide and late.",
            "When someone sings, play softer. When the guitar answers, open up a little.",
          ],
        },
        "This is where beginners run. A slow blues is hard because the beats are so far apart. Count all twelve inside you the whole time.",
      ],
    },
    {
      id: "brushes",
      heading: "Lesson 6: Brushes",
      blocks: [
        "With brushes you can play in a living room without anyone moving out.",
        {
          steps: [
            { title: "The left hand stirs", text: "Draw slow circles on the snare, as if you were stirring a pot. It should hiss evenly." },
            { title: "The right hand pats", text: "Play a shuffle or calm beats on top of the hiss, light as rain." },
            { title: "Add 2 and 4", text: "Press the left brush a little harder there." },
          ],
        },
        "The drumhead has to be rough, which the shops call “coated”. A clear head does not hiss.",
      ],
    },
    {
      id: "fills",
      heading: "Lesson 7: Small fills, big rests",
      blocks: [
        "A fill is a sentence between two verses. It should say “something new is coming”, not “look at me”.",
        {
          table: {
            columns: ["Where", "What you can do"],
            rows: [
              ["Bar 4", "One extra stroke on the snare, to lift the band toward A7"],
              ["Bar 8", "Open the hi-hat on the last beat"],
              ["Bar 12", "A short round with three strokes on each drum, and a cymbal on 1"],
              ["When the singer comes in", "Nothing"],
            ],
          },
        },
        "The rule: if you cannot sing the fill, do not play it. And always be back on 1.",
      ],
    },
    {
      id: "cues",
      heading: "Lesson 8: Start, stop and finish",
      blocks: [
        {
          list: [
            "**Counting in:** say “one, two, one-two-three-four” in the right tempo. Sing the first line in your head before you count, and you will land it.",
            "**Stops:** the band hits together on 1 and falls silent while the singer sings. Keep counting, because you are the one who brings everyone back.",
            "**The ending:** watch whoever is leading. The last two bars often slow down a little, and the final hit is yours.",
            "**The tempo:** record the rehearsal. If the song ends faster than it began, you are in good company. Practise with a metronome that only clicks on 2 and 4.",
          ],
        },
        "[Playing with others](/learn/play/playing-blues-together) explains the signals you use at a jam.",
      ],
    },
    {
      id: "bass",
      heading: "Make friends with the bass player",
      blocks: [
        "The bass drum and the bass are one animal with four legs. Sit close together and play a whole round with just the two of you. If it sounds like music, the others may come in. The [bass course](/learn/play/blues-bass) shows what the bass player is thinking about.",
      ],
    },
    {
      id: "plan",
      heading: "A four-week plan",
      blocks: [
        {
          table: {
            columns: ["Week", "The first five minutes", "The rest"],
            rows: [
              ["1", "Right, left on a cushion", "Your very first bar, slowly"],
              ["2", "Shuffle, right hand only", "Shuffle with every layer"],
              ["3", "Count 12/8 out loud", "Slow blues with the backing track"],
              ["4", "Metronome on 2 and 4", "Three whole rounds with one fill in bar 12"],
            ],
          },
        },
        "Fifteen minutes every day. Wear earplugs from day one, even at a small rehearsal. Hearing does not grow back.",
      ],
    },
    {
      id: "listen",
      heading: "Listen to these",
      blocks: [
        {
          list: [
            "**Little Walter, “Juke”:** hear how the drums dance instead of pounding.",
            "**Chuck Berry, “Maybellene”:** Fred Below of the blues house Chess, right in the middle of the birth of rock 'n' roll.",
            "**Muddy Waters, “Hoochie Coochie Man”:** a school of stops.",
            "**B.B. King, “The Thrill Is Gone”:** almost nothing happens, and that is why it works.",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Can I learn drums without a drum kit?", a: "Yes. A practice pad, two sticks and a chair will do for the first weeks. You can practise the foot against the floor. Get the kit when the shuffle is in your hands." },
    { q: "How old do you have to be to start drumming?", a: "Many start at seven or eight, when their legs reach the pedals. There is no upper limit. You already have the rhythm in your legs when you walk." },
    { q: "What is the hardest thing in blues drumming?", a: "Playing slowly, softly and evenly. A slow blues at 60 BPM reveals more than a fast rock song." },
    { q: "How do I stop rushing?", a: "Count the small beats inside you, record your rehearsals and practise with a metronome on 2 and 4. Breathe out when you play a fill. That is where most people run." },
  ],
};

export default body;
