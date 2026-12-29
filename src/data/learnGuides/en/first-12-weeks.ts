import type { LearnGuideBody } from "../types";

// Follows the lessons in src/data/learnPlay.ts by name, in every language. The
// checks and fixes come from the unpublished step lessons in learnPlayV2.ts,
// moved to the course's keys (guitar in E, A harp).
const body: LearnGuideBody = {
  lead: "Fifteen minutes a day, five days a week, for twelve weeks. This plan takes you through our free lessons in the right order and helps you when it sounds wrong. At the end you play a 12-bar blues for another human being.",
  sections: [
    {
      heading: "How the plan works",
      blocks: [
        {
          list: [
            "**Three minutes:** warm up with something you already can.",
            "**Eight minutes:** the lesson of the week, slowly.",
            "**Four minutes:** play for fun, over a backing track or alone.",
          ],
        },
        "If a week is not long enough, take two. The plan has no exam. If you miss a few days, begin with last week's lesson again and carry on. And record yourself once a week on your phone. You will think nothing is happening until you hear week one again in week six.",
        "Before you start you need an instrument that is in tune. If you do not have one yet, read [Choose your blues instrument](/learn/instruments).",
      ],
    },
    {
      id: "guitar",
      heading: "Guitar: week by week",
      blocks: [
        "All lessons are in the [guitar course](/learn/play/guitar). It is played in E, with the chords E, A and B7.",
        {
          unnumbered: true,
          steps: [
            { title: "Week 1: Ears First, Tuning & Hold", text: "Count twelve bars out loud with the track before you play a note. Then tune, sit well, and strum. You are done when all six strings ring clean." },
            { title: "Week 2: E and A", text: "Change between two chords. You are done when you can go E, A, E four times without stopping." },
            { title: "Weeks 3 and 4: 12-Bar, Slow", text: "Add B7 and play the whole form. This is the big one, so it gets two weeks. You are done when you have counted and played all twelve bars without getting lost." },
            { title: "Week 5: Shuffle", text: "Long, short, long, short. Say it out loud while you play. You are done when it still bounces after a full minute." },
            { title: "Week 6: Muting & Accents", text: "Learn to stop a chord. Silence is half the rhythm." },
            { title: "Week 7: Hammer-ons, and a taste of slide", text: "Two notes from one stroke. If you own a slide, take the slide lesson too. If not, play the shuffle from week 5 with the new trick in it." },
            { title: "Week 8: Bending & Vibrato", text: "Push the string until the note is really there. Sing it first, then bend up to what you sang." },
            { title: "Week 9: Your First Blues Notes", text: "Five notes that belong together. Play them slowly, up and down, and stop on the one you like." },
            { title: "Week 10: Call, Response & Space", text: "Ask with four notes, wait, answer with four others." },
            { title: "Week 11: Your First Blues Phrase", text: "One phrase that is yours, over the slow 12-bar." },
            { title: "Week 12: Play for somebody", text: "Two rounds of 12-bar: one with chords, one with your phrase. A friend, a grandchild, the cat if you must. Then you have had your first audience." },
          ],
        },
        "Tune up here. The strings go from low to high.",
        { tool: "tuner" },
      ],
    },
    {
      id: "harmonica",
      heading: "Harmonica: week by week",
      blocks: [
        "All lessons are in the [harmonica course](/learn/play/harmonica). It uses an A harp and gives you the blues in E, so you can play with somebody who follows the guitar plan.",
        {
          unnumbered: true,
          steps: [
            { title: "Week 1: Ears First, Hold & Seal", text: "Count twelve bars. Then hold the harp, relax your lips and breathe through hole 4. You are done when one note lasts a whole breath." },
            { title: "Week 2: Single Note vs. Chord", text: "From three holes to one, and back. You are done when you choose which one comes out." },
            { title: "Week 3: Second Position", text: "Draw on holes 1 to 4. That is home in the blues. Stay there until you like it." },
            { title: "Weeks 4 and 5: One 12-Bar Riff", text: "Draw 4, draw 3, blow 2, draw 2. Slowly, evenly, until it is boring." },
            { title: "Week 6: Rhythmic Repetition", text: "The same riff ten times in exactly the same way, like a train." },
            { title: "Weeks 7 and 8: First Bend", text: "Hole 2, draw. From \"eee\" to \"aww\" inside your mouth. Try five minutes a day, no more, and play the riff for the rest." },
            { title: "Week 9: Bend Control & Vibrato", text: "Stay down there for two seconds. If the bend is not there yet, use this week for it and take control later." },
            { title: "Week 10: Tone, Attack & Hand Effects", text: "Open and close your hands. The wah-wah lives there." },
            { title: "Week 11: Call & Response", text: "Play the riff, wait, and let the next one end in a different way." },
            { title: "Week 12: Building a Blues Phrase, for somebody", text: "Your riff, one bend, one bar of rest, over the slow 12-bar. And one listener." },
          ],
        },
        "Tap the holes to hear what they should sound like. This is an A harp, with home base marked.",
        { tool: "harp" },
      ],
    },
    {
      heading: "Count along: the 12-bar in E",
      blocks: [
        "Press start and count out loud with the clicks. First only count. Then play the chord that lights up, one stroke in each bar. Harmonica players can draw on holes 1 to 4 when E lights up, and rest on the others.",
        { tool: "counter" },
        "When that sits, go to a real track. This one is slow, in E, and has all the time in the world.",
        { tool: "backing" },
      ],
    },
    {
      heading: "When it sounds wrong",
      blocks: [
        {
          list: [
            "**A string buzzes:** move the finger right up to the metal fret, and check that it is not leaning on the string beside it. Pressing harder seldom helps.",
            "**The chord change comes too late:** say the bar number out loud as you change. The word drags the hand along.",
            "**You get lost around bar 7 or 8:** almost everyone does. Clap through that part three times without the instrument.",
            "**The shuffle goes flat and even:** say \"boom-ba, boom-ba\" and let the \"ba\" come late.",
            "**The solo sounds cramped:** play half as many notes at half the speed.",
            "**The harp gives you several notes:** the lips are too wide. Think of whistling.",
            "**The harp sounds choked:** you are pressing or breathing too hard. Drop your jaw and play as if somebody is asleep in the room.",
          ],
        },
      ],
    },
    {
      heading: "And then?",
      blocks: [
        "Go round again. The second time you will hear things you missed. Go deeper with [How to play slow blues](/learn/play/how-to-play-slow-blues), or find a friend and read [Playing blues together](/learn/play/playing-blues-together).",
      ],
    },
  ],
  faq: [
    { q: "How long does it take to learn blues guitar?", a: "To play a simple 12-bar: two to three months with fifteen minutes most days. To feel at home at a jam: often a year or two. To be finished: nobody has managed that yet." },
    { q: "Do I have to read music?", a: "No. Most blues was passed on by ear. It helps to know the names of the chords and to be able to count to twelve." },
    { q: "Is 15 minutes a day really enough?", a: "Yes, in the beginning. Fingers and lips learn between the sessions, while you do something else. Fifteen minutes a day beats two hours on Sunday." },
  ],
};

export default body;
