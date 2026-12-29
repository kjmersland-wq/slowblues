import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "You need a ten-hole diatonic harmonica in a major key, airtight and from a known maker. It is one of the cheapest real instruments you can buy, and the same kind of instrument the great players used. The only hard question is the key.",
  sections: [
    {
      heading: "The short answer",
      blocks: [
        "Buy a [Hohner Special 20 in A](gear:hohner-special-20-a) if you want to follow [our free harmonica course](/learn/play/harmonica), which is played on an A harp. Buy [the same one in C](gear:hohner-special-20-c) if you plan to use other lessons, because most of them are made for C. Sooner or later you will own both.",
      ],
    },
    {
      heading: "Which type of harmonica?",
      blocks: [
        {
          list: [
            "**Diatonic, ten holes, \"richter\" tuning.** This is the blues harp. Buy this one.",
            "**Tremolo.** Two reeds per note give a wavering folk sound. Lovely, but you cannot bend on it properly.",
            "**Chromatic.** The one with a button on the side. [Little Walter](artist:little-walter) played it too, but as a second instrument.",
            "**Mini and toy harmonicas.** Good fun on a key ring.",
          ],
        },
        "Hohner has made the Marine Band since 1896. It is the harmonica you hear on countless old blues records, from [Sonny Boy Williamson II](artist:sonny-boy-williamson-ii) to [Big Walter Horton](artist:big-walter-horton) and [Jimmy Reed](artist:jimmy-reed).",
      ],
    },
    {
      heading: "Why blues players pick the \"wrong\" key",
      blocks: [
        "A C harmonica is made to play tunes in C. Blues players use it to play in G. It is called cross harp, or second position. Then the strong notes come when you breathe in, and those are the ones you can bend until they sound like a voice.",
        "The rule: count five letters up from the key of the harp, with that key as number one. C, D, E, F, G. Or just use the table.",
        {
          table: {
            columns: ["The band plays in", "You take a harp in"],
            rows: [["E", "A"], ["A", "D"], ["G", "C"], ["D", "G"], ["C", "F"], ["F", "Bb"], ["Bb", "Eb"]],
          },
        },
        "Guitar players love E and A. So if you want to play with a guitarist, the first two harps to own are A and D. After those come C and G.",
        "Try it here. This is an A harp: choose \"draw\" and tap holes 1 to 4, and you hear the home chord of blues in E.",
        { tool: "harp" },
      ],
    },
    {
      heading: "Our picks at three prices",
      blocks: [
        {
          gear: [
            { id: "hohner-special-20-a", text: "A plastic comb that never swells, rounded edges, and airtight enough for your first bend. Many players never leave it." },
            { id: "seydel-session-steel", text: "Steel reeds that take a beating. The link goes to C, but it comes in all the usual keys." },
            { id: "hohner-crossover-a", text: "Bamboo comb and screws instead of nails, so you can open it, clean it and repair it." },
          ],
        },
        "The [Lee Oskar](gear:lee-oskar-c) is another good friend, and you can buy new reed plates for it when the old ones are worn.",
        "What about the toy ones? They make a sound, and a child can have great fun with one. But they leak, and a leaky harp will not bend. If you have tried for weeks and nothing happens, it may well be the harp.",
      ],
    },
    {
      heading: "Before you blame yourself",
      blocks: [
        {
          list: [
            "**Hole 2 draw sounds dead or squeaks.** Nearly everyone has this in the first weeks. Open your throat as if you yawn, and breathe as you would through a straw, softly.",
            "**Several notes at once.** Make the opening of your lips smaller, and tilt the back of the harp up a little.",
            "**Your cheeks hurt.** You are holding too hard. Drop your shoulders, and rest.",
            "**You get dizzy.** You are breathing too much. Take a break, sit down, and play quieter. If you have trouble with your lungs or heart, ask your doctor first and take it gently.",
          ],
        },
      ],
    },
    {
      heading: "Looking after it",
      blocks: [
        {
          list: [
            "Rinse your mouth before you play. Sugar and crumbs kill reeds.",
            "Tap the spit out against your palm afterwards, holes down, and let it dry before you close the case.",
            "Do not share it without cleaning it. It has been in your mouth.",
            "A harp wears out. When one note goes flat and stays flat, it has served you well.",
          ],
        },
        "Used harmonicas are the one thing we do not recommend buying used.",
      ],
    },
  ],
  faq: [
    { q: "What key harmonica should a blues beginner buy?", a: "C if you follow lessons online, since most of them use it. A if you follow the SlowBlues course or play with a guitarist in E." },
    { q: "Is a blues harp the same as a harmonica?", a: "Blues harp is the players' nickname for the ten-hole diatonic harmonica. It is also a model name from Hohner. Any good ten-hole diatonic will do." },
    { q: "How long does it take to bend a note?", a: "From a few days to a few months. Most people need some weeks before it happens at all, and longer before it happens on purpose." },
    { q: "Can I play harmonica with dentures or braces?", a: "Many do. Begin softly, use a harp with smooth edges and take short sessions. If something hurts, stop and ask your dentist." },
  ],
};

export default body;
