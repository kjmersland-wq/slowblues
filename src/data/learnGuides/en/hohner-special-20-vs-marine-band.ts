import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "They cost the same, have the same notes and come from the same maker. Still, there is one we would hand to a beginner. Here is why, and when the other one is right.",
  sections: [
    {
      heading: "An instrument that fit in a pocket",
      blocks: [
        "The harmonica cost little and could come along to work, on the train and up north. Hohner in Germany began making the Marine Band in 1896, and it became the harmonica many of the greats learned on.",
        "In 1952 [Little Walter](artist:little-walter) recorded \"Juke.\" He held a small microphone tight against the harmonica, plugged it into an amp and pushed it harder than it was built for. The tune spent eight weeks at the top of Billboard's R&B chart.",
        "The Special 20 did not arrive until the mid-1970s. So the classic records of the 1940s, 50s and 60s were made without it. Even so, the Special 20 is what many people are advised to buy today. There are good reasons for that, and it says nothing bad about the old one.",
      ],
    },
    {
      heading: "What matters in a blues harmonica?",
      blocks: [
        {
          list: [
            "**Airtightness:** The air should go through the reeds, not out at the sides. A tight harmonica answers when you breathe softly. A leaky one makes you blow too hard, and then bending notes gets difficult.",
            "**Feel against the lips:** This will be in your mouth for many hours. Sharp edges wear you out before you get good.",
            "**Durability:** All harmonicas wear out. The question is how long they last, and whether you can open them and do something about it.",
            "**Tone:** Most of it comes from your mouth, your breath and your hands. The material matters less than many think, and less than we like to argue about.",
          ],
        },
        "To hear it for yourself, play one note with your hands closed around the harmonica, and open them slowly. That difference is bigger than the one between two models.",
      ],
    },
    {
      heading: "What is the difference?",
      blocks: [
        "Both have ten holes, twenty brass reeds and the same tuning. You can learn the same songs on both. The difference is in the middle piece, called the comb, and in how the parts are put together.",
        {
          table: {
            columns: ["", "Special 20", "Marine Band Classic"],
            rows: [
              ["Comb", "Plastic", "Lacquered pearwood"],
              ["Reed plates", "Recessed into the comb", "Sit on the outside"],
              ["Held together by", "Screws", "Nails"],
              ["Against the lips", "Smooth", "You may feel the edges"],
              ["Moisture", "Does not swell", "The wood can swell"],
              ["Price", "about 33 euros", "about 33 euros"],
            ],
          },
        },
        "So you save nothing by picking one over the other, and can let your hands and mouth decide.",
      ],
    },
    {
      heading: "Four harmonicas to choose from",
      blocks: [
        {
          gear: [
            { id: "hohner-special-20-a", text: "The one we would give a beginner. The plastic comb does not take up moisture, and the reed plates are recessed, so your lips meet a smooth edge. That is kind to anyone who grips a little too hard, and everyone does at first. Some miss a little of the bite of the old records. The difference is small." },
            { id: "hohner-marine-band-classic-a", text: "The closest you will get to the instrument the old players had. Many hear a little more warmth in it. In return, the wooden comb can swell when it gets wet, and then the wood can chafe your lips. The plates are nailed on, so it is more work to open without damaging anything." },
            { id: "hohner-marine-band-deluxe-a", text: "Also a pearwood comb, but here the wood is sealed. For those who want wood without the bother of it swelling. It costs about one and a half times as much as the first two. If you are unsure whether the harmonica is for you, wait." },
            { id: "hohner-crossover-a", text: "Sealed bamboo comb. The teacher David Barrett recommends this one to his students over the standard Marine Band, precisely because the comb is sealed. For the same money you nearly get two Special 20s in different keys. For most beginners that is more useful." },
          ],
        },
        "[Paul Butterfield](artist:paul-butterfield) is one of those who used the Marine Band. If you choose it, give it rests, tap out the moisture and let it dry. It will last longer. When we checked, there was a wait of seven to nine weeks for the Crossover in A at Thomann.",
      ],
    },
    {
      heading: "Which key?",
      blocks: [
        "This matters more than the model. In blues you often play what is called cross harp. You use a harmonica in a different key from the song, so the strong notes come when you breathe in.",
        "A harmonica in A suits blues in E, which guitarists are fond of. One in C suits blues in G, and is used in most lessons online. [Our free harmonica course](/learn/play/harmonica) is in A. If you follow it, buy A first. If you use other lessons, buy the [Special 20 in C](gear:hohner-special-20-c).",
        "The full table of keys is in [our guide to blues harmonicas](/learn/instruments/how-to-choose-a-blues-harmonica).",
      ],
    },
    {
      heading: "So which should you start with?",
      blocks: [
        "Start with the Special 20. It stands up to more, is kinder to the mouth and lets you spend your time playing.",
        "Choose the Marine Band Classic if you know that the old sound and the feel of wood are what you want, and you do not mind looking after it a little. You are doing nothing wrong. Generations have learned on it.",
        "When you have played for half a year, you can buy the other one in a new key. Then you will hear the difference with your own breath. That is a better test than anything we can write.",
        "Rinse your mouth before you play, and let the harmonica dry before you close the case. When a note goes sour and does not come back, it is worn out. That is not a defeat. It means you have played.",
        "The first weeks are the hardest. Hole 2 on the draw will not speak, and you get three notes when you only wanted one. It is like that for nearly everyone. Breathe more softly than you think you need to, and play ten minutes at a time.",
        "Then find \"Juke,\" and listen to it twice without touching the harmonica. The third time, try to find the first note.",
      ],
    },
  ],
  faq: [
    { q: "What is the difference between the Hohner Special 20 and the Marine Band?", a: "The Special 20 has a plastic comb, recessed reed plates and screws. The Marine Band Classic has a pearwood comb and is nailed together. The notes are the same." },
    { q: "Is the Marine Band harder to play?", a: "A little, for some. You may feel the edges against your lips, and the wooden comb can swell when it gets wet. Many have learned on it all the same." },
    { q: "Should I buy a used harmonica?", a: "No. It is the one instrument we do not recommend buying used. It has been in someone's mouth, and you cannot see how worn it is." },
  ],
};

export default body;
