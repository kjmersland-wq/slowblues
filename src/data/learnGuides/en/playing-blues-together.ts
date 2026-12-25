import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Blues is made to be shared. The form is the same everywhere, so two strangers who both know a 12-bar can make music in five minutes. This is how you go from playing alone to playing with others without dreading it.",
  sections: [
    {
      heading: "Step one: a backing track",
      blocks: [
        "A backing track is a band that never gets tired of you. It also shows no mercy: if you hurry, it does not follow. That is just what you need.",
        {
          steps: [
            { title: "Listen through once", text: "Do not play. Count to twelve, and find out where the chords change." },
            { title: "Play only the first beat", text: "One chord stroke or one note at the start of each bar." },
            { title: "Play the rhythm", text: "Shuffle or slow, but keep it so simple that you can talk while you do it." },
            { title: "Solo one round, rest one round", text: "Rest means play quiet rhythm. That is how it will be with people." },
            { title: "Record the last round", text: "Listen once, choose one thing to improve, delete it." },
          ],
        },
        { tool: "backing" },
        "The track goes in E. Harmonica players need an A harp for it.",
      ],
    },
    {
      heading: "Step two: one other person",
      blocks: [
        "Two is the best number for learning. One plays rhythm for a whole round while the other plays or sings, and then you swap. No discussion, only change on bar one.",
        {
          list: [
            "**Agree on three things:** the key, the tempo, and who begins.",
            "**Sit so that you see each other's hands and feet.** Your foot is the drummer.",
            "**If you get lost,** stop playing and keep listening. The next bar one will come soon enough.",
            "**Never stop the song** because of a mistake. Nobody remembers a wrong note. Everybody remembers a stop.",
          ],
        },
        "Guitar and harmonica is a classic pair: guitar in E, A harp. You can both be beginners.",
      ],
    },
    {
      heading: "Step three: listen and answer",
      blocks: [
        "Good blues bands sound like people who like each other. Everyone leaves room for the one who is speaking.",
        {
          list: [
            "**When somebody sings, be quiet.** Answer in the gap after the line, not on top of it.",
            "**When somebody takes a solo, go down.** Half the volume, half the notes.",
            "**Stay out of each other's way.** If one guitar plays low, the other plays high. Two guitars doing the same thing is only one loud guitar.",
            "**Steal with your ears.** Take the last three notes the other one played, and begin your own solo with them. It works every time.",
          ],
        },
        "Put on [Muddy Waters](artist:muddy-waters) with [Little Walter](artist:little-walter) and [Otis Spann](artist:otis-spann), and listen only for who is *not* playing.",
      ],
    },
    {
      heading: "Your first blues jam",
      blocks: [
        "A jam is an open evening where a house band plays and others come up for two or three songs. Go once just to listen. Notice who runs it, and how people get on the list.",
        {
          steps: [
            { title: "Say hello to the leader", text: "Name, instrument, and \"this is my first jam\". That sentence opens doors. Good leaders look after beginners." },
            { title: "Bring little", text: "Instrument, cable, tuner. Harmonica players: A, C, D and G if you have them. Use the amp that is there." },
            { title: "Tune before you go up", text: "Silently, with a tuner, not through the speakers." },
            { title: "Listen to the call", text: "\"Shuffle in A, quick change, from the five\" means: bouncy feel, key of A, the second bar goes to the IV chord, and the intro begins on the V chord. Do not understand it? Ask. It takes two seconds." },
            { title: "Play less than you can", text: "Rhythm first. When the leader nods at you, one round of solo is enough. Then look at the next one and nod." },
            { title: "Watch for the ending", text: "A raised hand, a foot, or a guitar neck going down. Be ready to stop." },
            { title: "Say thank you", text: "To the house band and to the one who runs the evening. Stay and listen to the others." },
          ],
        },
      ],
    },
    {
      heading: "Jam safely",
      blocks: [
        {
          list: [
            "**Ears:** wear music earplugs near drums and amps, at 14 and at 74. If your ears ring afterwards, it was too loud.",
            "**Electricity:** no wet hands, no damaged cables, and use the sockets the venue tells you to.",
            "**Under 18:** check the age limit at the venue, since many jams are held in bars. Take an adult along, or ask the music school or blues club about a youth jam.",
            "**Meeting someone from the internet:** the first time in a public place or a rehearsal building, and tell somebody where you are. Young players bring a parent.",
            "**Kindness:** no one laughs at a beginner. If they do, it is the wrong jam.",
          ],
        },
      ],
    },
    {
      heading: "Ten words you will hear",
      blocks: [
        {
          table: {
            columns: ["Word", "Meaning"],
            rows: [
              ["12-bar", "The form. Twelve bars, three chords, then round again."],
              ["Shuffle", "The long-short bounce."],
              ["Quick change", "The second chord comes already in bar two."],
              ["Slow change", "You stay on the first chord for four bars."],
              ["Turnaround", "The last two bars, which lead back to the start."],
              ["From the five", "Start on the V chord, that is, bar nine."],
              ["Stops", "The band hits the first beat and is silent while somebody sings."],
              ["Head", "The tune itself, before and after the solos."],
              ["Trade fours", "Take turns to solo, four bars each."],
              ["Take it home", "Last time round."],
            ],
          },
        },
        "Do you want it to happen every week with the same people? Then it is time to read [How to start a blues band](/learn/play/start-a-blues-band).",
      ],
    },
  ],
  faq: [
    { q: "How good must I be to join a blues jam?", a: "You should manage a 12-bar in E and A at a steady tempo, and be able to stop when others do. You do not need to solo. If you can play good, quiet rhythm, you will be asked back." },
    { q: "Which keys are used most at blues jams?", a: "E, A and G, and after those C and D. With horns in the band you will meet Bb and F too." },
    { q: "How do we practise together if we live far apart?", a: "Live over the internet the delay gets in the way. Instead, send recordings to each other: one records rhythm, the other plays on top and sends it back." },
  ],
};

export default body;
