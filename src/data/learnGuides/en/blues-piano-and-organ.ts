import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Every note lies in front of you, already tuned, in a row. Here you learn a whole blues in C with a couple of fingers, a proper boogie, a slow blues that rocks, and how to make an organ sing.",
  sections: [
    {
      heading: "Your job in a blues band",
      blocks: [
        "The keys are the glue. You fill the space between guitar and bass, answer the singer and lift the chorus without taking anyone's place.",
        { photo: "pinetop-perkins", caption: "Pinetop Perkins at a blues festival in Fort Lauderdale. He took over the piano stool in Muddy Waters' band after Otis Spann." },
        "[Otis Spann](artist:otis-spann) is the school of Chicago piano. [Leroy Carr](artist:leroy-carr) is the school of singing sorrow in half light. Both played less than you think.",
        {
          list: [
            "**Piano and keyboard:** the note dies away by itself. You steer by how hard you strike.",
            "**Organ:** the note lasts until you let go. You steer with the drawbars and your foot.",
            "**Neither at home?** A simple keyboard is enough for the first months. The [gear guide](/learn/instruments/blues-piano-organ-keyboard-guide) helps you choose.",
          ],
        },
      ],
    },
    {
      id: "posture",
      heading: "Lesson 1: Sit down, drop your shoulders, find C",
      blocks: [
        {
          steps: [
            { title: "The height", text: "Elbows level with the keys. Sit on the front half of the stool." },
            { title: "The hands", text: "Curved fingers, as if you were holding an orange. The weight comes from your arm, not the finger." },
            { title: "Find C", text: "The black keys come in groups of two and three. C is the white key just left of two blacks." },
            { title: "Find F and G", text: "F is just left of three blacks. G is the next white one." },
          ],
        },
        "Now you know the three notes that carry the whole blues in C.",
      ],
    },
    {
      id: "shells",
      heading: "Lesson 2: A whole blues with two fingers",
      blocks: [
        "The left hand plays one low note. The right hand plays two notes in the middle of the keyboard. Those two are the heart of the chord, and they are nearly always enough.",
        { figure: "piano-shells" },
        {
          table: {
            columns: ["Chord", "Left hand", "Right hand"],
            rows: [
              ["C7", "C", "E and B♭"],
              ["F7", "F", "E♭ and A"],
              ["G7", "G", "F and B"],
            ],
          },
        },
        "B♭ is the black key just left of B.",
        {
          table: {
            columns: ["Bar", "Chord"],
            rows: [
              ["1 to 4", "C7"],
              ["5 and 6", "F7"],
              ["7 and 8", "C7"],
              ["9", "G7"],
              ["10", "F7"],
              ["11", "C7"],
              ["12", "G7, and round again"],
            ],
          },
        },
        { tool: "counter" },
        "You are ready when you can play the whole round without looking down at every change.",
      ],
    },
    {
      id: "shuffle",
      heading: "Lesson 3: Make it swing",
      blocks: [
        "Keep the left hand on 1 and 3. Let the right hand answer short on 2 and 4, right where the snare drum sits. Let go of the keys quickly. It is the silence afterwards that swings.",
        { figure: "shuffle" },
        "Next step: play the right hand on the little note *just before* 1. You lean into the bar, and everyone else follows.",
      ],
    },
    {
      id: "boogie",
      heading: "Lesson 4: Boogie in the left hand",
      blocks: [
        { figure: "piano-boogie" },
        {
          steps: [
            { title: "Left hand only", text: "One note on every beat. Slow enough to talk at the same time." },
            { title: "Move the shape", text: "The same shape from F, and then from G." },
            { title: "The whole 12-bar", text: "Still only the left. It should run by itself, like climbing stairs." },
            { title: "Add the right", text: "Two notes from lesson 2, once per bar. Then twice." },
          ],
        },
        {
          table: {
            columns: ["Chord", "The notes of the shape"],
            rows: [
              ["C7", "C E G A B♭ A G E"],
              ["F7", "F A C D E♭ D C A"],
              ["G7", "G B D E F E D B"],
            ],
          },
        },
        "**Common mistake:** adding the right hand too early. If the left falls apart, the left is what needs practice.",
      ],
    },
    {
      id: "slow",
      heading: "Lesson 5: Slow blues",
      blocks: [
        "In a slow blues you split each beat in three. The right hand rolls three by three, softly: *one*-and-a, *two*-and-a.",
        {
          list: [
            "The left hand plays the root on 1 and the fifth on 3.",
            "The right hand plays the two notes from lesson 2 as triplets, softer than you think.",
            "When the singer stops, rise an octave and answer with three or four notes. Then come back down.",
            "Use the pedal sparingly. Lift it at every chord change, or it turns to soup.",
          ],
        },
        "[How to play slow blues](/learn/play/how-to-play-slow-blues) shows the form for the whole band.",
      ],
    },
    {
      id: "licks",
      heading: "Lesson 6: The blues sound in the right hand",
      blocks: [
        "Blue notes live between the keys, so piano players cheat. They play two neighbours almost at once.",
        {
          steps: [
            { title: "Crushed note", text: "Let your finger slide from E♭ (black) down to E (white) while you hold G above. That is the whole blues in one grip." },
            { title: "The blues scale", text: "C, E♭, F, F♯, G, B♭. Whatever you play with these six sounds right through the whole round." },
            { title: "Tremolo", text: "Shake your hand between two notes an octave apart at the end of a line. Like vibrato on a guitar." },
            { title: "Call and response", text: "Two bars of lick, two bars of nothing. The silence is half the work." },
          ],
        },
      ],
    },
    {
      id: "organ",
      heading: "Lesson 7: An organ is another animal",
      blocks: [
        { photo: "hammond-b3", caption: "A Hammond B-3 from 1958. The drawbars sit above the keys, and the Leslie cabinet stands on the left." },
        "An organ does not care how hard you strike. The expression comes from four places:",
        {
          list: [
            "**The drawbars** choose the tone. The number says how far each one is pulled out, from 0 to 8.",
            "**The volume pedal** is your breath. Keep it moving, like a voice.",
            "**The Leslie speaker** rotates. Slow for verses, fast when it takes off. Switch at the start of a new line.",
            "**The joins:** hold one note until the next is down. Let go too early and you leave a hole.",
          ],
        },
        { figure: "drawbars" },
        {
          table: {
            columns: ["Sound", "Drawbars", "Use it for"],
            rows: [
              ["Solo", "888000000, with percussion", "A clear melody with a little “plop” at the front"],
              ["Backing", "888800000, no percussion", "Behind vocals and guitar"],
              ["Gospel night", "888888888", "The last chorus, seldom before"],
              ["Left-hand bass", "808000000", "When the bass player has the night off"],
            ],
          },
        },
        "Slide down the keys with the flat of your hand on the way into a new verse. It is allowed, and it is fun.",
      ],
    },
    {
      id: "band",
      heading: "Lesson 8: Playing with the band",
      blocks: [
        {
          list: [
            "**If there is a bass player, take your left hand out of the basement.** Two basses in one room turn to porridge.",
            "**If there is a guitar, live somewhere else.** If the guitar plays high, you play in the middle.",
            "**Never on top of the singing.** Answer in the gaps.",
            "**Hold one organ chord for a long time** behind a solo. Often that is all it takes.",
          ],
        },
      ],
    },
    {
      id: "turnaround",
      heading: "Lesson 9: Turnaround",
      blocks: [
        "The last two bars climb to G7:",
        {
          table: {
            columns: ["Beat", "1", "2", "3", "4"],
            rows: [
              ["Bar 11, left", "C", "E", "F", "F♯"],
              ["Bar 12, left", "G", "·", "G", "·"],
            ],
          },
        },
        "The right hand holds E and B♭ in bar 11 and moves to F and B in bar 12. If the song is ending, land on C instead.",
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
              ["1", "Find C, F and G with your eyes closed", "12-bar with two fingers"],
              ["2", "Boogie, left hand on C", "Boogie through the whole round"],
              ["3", "The blues scale up and down", "Slow blues in triplets"],
              ["4", "Crushed note and tremolo", "Three rounds with a turnaround, and record it"],
            ],
          },
        },
      ],
    },
    {
      id: "listen",
      heading: "Listen to these",
      blocks: [
        {
          list: [
            "**Leroy Carr, “How Long, How Long Blues”:** 1928, and still how it is done.",
            "**Muddy Waters, “Hoochie Coochie Man”:** Otis Spann answers in the gaps. Follow only him for once.",
            "**Ray Charles, “What'd I Say”:** a 12-bar, an electric piano and an entire dance floor.",
            "**Booker T. & the M.G.'s, “Green Onions”:** the whole school of organ blues in three minutes.",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "Do I need to read music to play blues piano?", a: "No. Most of the old masters learned by ear. You need to find C, F and G, and to count to twelve." },
    { q: "Can I learn on a keyboard without weighted keys?", a: "Yes, for the first months. If you want to play piano, move to 88 weighted keys in time. If you want to play organ, light keys are actually the right ones." },
    { q: "Which key should I start in?", a: "C, because it is the easiest to see. Then learn G and F. Guitar players love E and A, so you will meet those at a jam." },
    { q: "How long before I can play a whole blues?", a: "With lesson 2 many people manage it in the first week. Boogie with both hands usually takes two or three months." },
  ],
};

export default body;
