import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Six instruments built the sound of the blues. You need one of them, and it does not have to be expensive. Here is what each one does, what a decent first one costs, and what to look out for.",
  sections: [
    {
      heading: "Which one is yours?",
      blocks: [
        "Pick the sound you keep listening for. When a blues record plays, do you follow the singer's guitar, the harmonica that cries behind the voice, or the bass you feel in your stomach? That answer is worth more than any test. You will practise the instrument you love, and leave the sensible one in a corner.",
        {
          table: {
            columns: ["Instrument", "A decent start costs", "First tune within", "Neighbours"],
            rows: [
              ["[Harmonica](#harmonica)", "very little", "days", "Quite friendly"],
              ["[Acoustic guitar](#acoustic-guitar)", "a fair bit more", "weeks", "Friendly"],
              ["[Electric guitar](#electric-guitar)", "a fair bit more, with a small amp", "weeks", "Silent with headphones"],
              ["[Bass](#bass)", "a fair bit more, with a small amp", "weeks", "Silent with headphones"],
              ["[Piano](#piano-and-organ)", "a fair bit more, digital", "weeks", "Silent with headphones"],
              ["[Drums](#drums)", "a fair bit more", "weeks", "Electronic kit, or talk to them"],
            ],
          },
        },
        "All of this works at 12 and at 80. What changes is the size of the instrument, the thickness of the strings and how long you sit at a time. We have written more about that in [Affordable blues instruments for all ages](/learn/instruments/affordable-blues-instruments).",
      ],
    },
    {
      id: "acoustic-guitar",
      heading: "Acoustic guitar and resonator",
      blocks: [
        "This is where the recorded Delta blues lives: one voice, one guitar, and a thumb that never stops. [Charley Patton](artist:charley-patton) and [Robert Johnson](artist:robert-johnson) did it on ordinary wooden guitars. In the late 1920s came the resonator, a guitar with a metal cone inside, built to be heard in a loud room before amplifiers. [Son House](artist:son-house), [Bukka White](artist:bukka-white) and [Tampa Red](artist:tampa-red) made that metallic bark a part of the blues.",
        "Why it suits the blues: you carry the whole band yourself. The thumb is the bass and drums, the fingers are the singer's answer. No cable, no amp.",
        {
          gear: [
            { id: "yamaha-f370", text: "An honest wooden guitar that holds its tuning. Enough for the whole of our course." },
            { id: "yamaha-fg800", text: "Solid spruce top, so it has more tone to give and keeps getting better with playing." },
            { id: "gretsch-honey-dipper", text: "A metal-bodied resonator with a round neck. Loud, bright and rude, in the best way." },
          ],
        },
        {
          list: [
            "**Look for:** strings that sit low enough to press down without pain, especially at the first fret.",
            "**Common mistake:** buying a resonator with a square neck. It is made for playing flat on your lap and cannot be held like a normal guitar.",
            "**Buying tip:** pay a guitar repairer for a setup before you pay more for the guitar.",
          ],
        },
        "Read more: [Resonator or electric for Delta blues?](/learn/instruments/resonator-vs-electric-guitar-for-delta-blues)",
      ],
    },
    {
      id: "electric-guitar",
      heading: "Electric guitar",
      blocks: [
        "When people moved north from Mississippi to Chicago, the clubs were louder than the porches. [Muddy Waters](artist:muddy-waters) plugged in, [T-Bone Walker](artist:t-bone-walker) had already shown what a single-string solo could say, and [B.B. King](artist:bb-king) made one bent note do the work of ten.",
        "Why it suits the blues: thin strings bend easily, notes hang in the air, and you can whisper. It is also kinder to sore fingertips than an acoustic.",
        {
          gear: [
            { id: "knoxville-electric", text: "A plain Telecaster-style guitar with two single coil pickups. Much guitar for the money. Leave room in the budget for a small amp." },
            { id: "yamaha-pacifica-112", text: "Well built, comfortable, and covers both the bright and the thick blues sounds." },
            { id: "epiphone-es335", text: "The semi-hollow shape that B.B. King and Freddie King are known for. Big body, warm voice." },
          ],
        },
        {
          list: [
            "**Look for:** a neck that feels good in your hand. Colour comes second, though a guitar you love to look at gets played more.",
            "**Common mistake:** a big amp for a small bedroom. Five to twenty watts is plenty at home.",
            "**Buying tip:** a small amp such as the [Boss Katana Mini](gear:boss-katana-mini) is among the cheapest and runs on batteries.",
          ],
        },
        "Read more: [Best blues guitar for beginners](/learn/instruments/best-blues-guitar-for-beginners)",
      ],
    },
    {
      id: "harmonica",
      heading: "Blues harp",
      blocks: [
        "The harmonica was cheap, tough and fitted in a pocket, so it went wherever the blues went. The little ten-hole diatonic was made for folk tunes. Blues players found that if you play it in the \"wrong\" key and pull the notes down with your mouth, it cries. [Sonny Boy Williamson II](artist:sonny-boy-williamson-ii) talked through it, and [Little Walter](artist:little-walter) cupped it around a microphone and made it roar.",
        "Why it suits the blues: you breathe through it. Nothing else in the band is so close to a voice.",
        {
          gear: [
            { id: "hohner-special-20-a", text: "Airtight, easy to play and kind to the lips. Buy it in A for our course." },
            { id: "seydel-session-steel", text: "Reeds of stainless steel, which last long if you play hard." },
            { id: "hohner-crossover-a", text: "A Marine Band with a sealed bamboo comb. Quick to answer and good for bends." },
          ],
        },
        {
          list: [
            "**Look for:** a ten-hole diatonic in the major key you need. Not a tremolo and not a chromatic.",
            "**Common mistake:** a twelve-key set for the price of two good harps. Leaky harps make bending almost impossible, and you will think it is your fault.",
            "**Buying tip:** one good harp first. The second key comes when you play with others.",
          ],
        },
        "Read more: [How to choose a blues harmonica](/learn/instruments/how-to-choose-a-blues-harmonica)",
      ],
    },
    {
      id: "bass",
      heading: "Bass",
      blocks: [
        "[Willie Dixon](artist:willie-dixon) stood behind an upright bass in Chicago and wrote half the songbook while he was at it. The electric bass took over during the 1950s, but the job is the same: walk from chord to chord so everybody else knows where home is.",
        "Why it suits the blues: the 12-bar pattern repeats, so one good bass line carries a whole song. Bass players are also hard to find. Learn ten songs and people will ring you.",
        {
          gear: [
            { id: "la-select-bass", text: "A simple Precision-style bass. One pickup, two knobs, hard to get wrong." },
            { id: "squier-affinity-pj", text: "An extra pickup by the bridge gives you a brighter sound to choose from." },
            { id: "fender-player-ii-p", text: "The real thing, for the one who knows the bass is staying." },
          ],
        },
        {
          list: [
            "**Look for:** a weight you can wear for two hours. Try it standing, with a strap.",
            "**Common mistake:** playing a bass loud through a guitar amp. The speaker can be damaged. Use headphones or a bass amp.",
            "**Buying tip:** smaller hands do well with a short-scale bass, about 76 cm instead of 86.",
          ],
        },
        "Ready for more? [Learn blues bass](/learn/play/blues-bass) takes you from the first note, and [the guide to basses and bass amps](/learn/instruments/blues-bass-and-amp-guide) covers upright bass, setup and all the settings.",
      ],
    },
    {
      id: "drums",
      heading: "Drums",
      blocks: [
        "Fred Below drummed on many of the great Chicago records of the 1950s, and he swung like a jazz drummer while he did it. That is the secret of a blues shuffle: it rolls, it does not march.",
        "Why it suits the blues: you need few drums and a lot of listening. Kick, snare, hi-hat and one cymbal will do for every song on a jam night.",
        {
          gear: [
            { id: "visiondrum-kit", text: "Electronic kit with mesh heads. You hear it in headphones, the family hears tapping." },
            { id: "bdk-20-drum-kit", text: "A complete acoustic kit with cymbals and stool. Fine for the rehearsal room. Change the cymbals first." },
            { id: "gretsch-catalina-jazz", text: "Small drums with a round, old-fashioned tone. The price is for the drums only: stands and cymbals come on top." },
          ],
        },
        {
          list: [
            "**Look for:** a small bass drum, 18 or 20 inches. It suits blues, small stages and small cars.",
            "**Common mistake:** forgetting the floor. Pedals thump through to the flat below even on an electronic kit, so put a thick mat under it.",
            "**Buying tip:** wear ear protection from day one, whatever your age. Hearing does not grow back.",
          ],
        },
        "Ready for more? [Learn blues drums](/learn/play/blues-drums) starts with the first bar, and [the drum kit guide](/learn/instruments/blues-drum-kit-guide) covers sizes, heads and tuning.",
      ],
    },
    {
      id: "piano-and-organ",
      heading: "Piano and organ",
      blocks: [
        "Before the guitar took the front of the stage, the piano was often the whole orchestra in the barrelhouse. [Otis Spann](artist:otis-spann) was the backbone of Muddy Waters' band, and [Dr. John](artist:dr-john) carried the New Orleans way of rolling the keys. The Hammond organ came with the church and stayed for the slow songs.",
        "Why it suits the blues: left hand the band, right hand the singer. And the notes are already in tune when you sit down.",
        {
          gear: [
            { id: "casio-cdp-s110", text: "88 hammer-action keys in a slim case. Everything you need for the first years." },
            { id: "roland-fp-10", text: "A step up in how the keys feel under your fingers." },
            { id: "roland-fp-40", text: "Better speakers and more sounds, for home and small stages." },
          ],
        },
        {
          list: [
            "**Look for:** 88 weighted keys. Light toy keys teach your fingers the wrong strength.",
            "**Common mistake:** paying for 500 sounds. You need one good piano and, one day, one good organ.",
            "**Buying tip:** old upright pianos are often given away. Pay a tuner to look before you pay somebody to carry it.",
          ],
        },
        "Ready for more? [Learn blues piano and organ](/learn/play/blues-piano-and-organ) starts from zero, and [the guide to pianos, organs and keyboards](/learn/instruments/blues-piano-organ-keyboard-guide) helps you choose the right one.",
      ],
    },
    {
      heading: "Where do you go from here?",
      blocks: [
        "When the instrument is in your hands, our free courses in [guitar](/learn/play/guitar) and [harmonica](/learn/play/harmonica) start at zero, and [Your first 12 weeks](/learn/play/first-12-weeks) turns them into a plan. If you would rather read about the old Nationals, Marine Bands and tweed amps first, that story is in [the gear history of the blues](/instruments), and the makers have their own page under [Gear & Brands](/learn/gear).",
      ],
    },
  ],
  faq: [
    { q: "What is the easiest blues instrument to learn?", a: "The harmonica gives you a blues sound fastest and costs least. Bending notes takes months, though. Bass is the quickest way into a band. Guitar takes longer to start and has the most teachers, lessons and songs." },
    { q: "What instruments are in a blues band?", a: "Usually vocals, one or two guitars, bass and drums. Harmonica, piano and organ are common, and horns turn up in the bigger bands. Two people are enough to begin." },
    { q: "How much should I spend on my first instrument?", a: "Not much, if it is a harmonica from a known maker. For a guitar, go for the cheapest one from a maker with a good name, and for electric leave room for a small amp. Below that, instruments are often hard to tune and hard to play, which is worse than expensive." },
  ],
};

export default body;
