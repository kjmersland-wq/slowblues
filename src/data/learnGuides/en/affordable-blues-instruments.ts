import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "The blues was made by people with very little money, on whatever they could get hold of. You do not need to go into debt to join in. Here are whole budgets, a checklist for used instruments, and what fits small hands, big hands and tired hands.",
  sections: [
    {
      heading: "Three budgets that work",
      blocks: [
        {
          list: [
            "**The smallest budget: harmonica.** One [Hohner Special 20](gear:hohner-special-20-a), a glass of water and [our free course](/learn/play/harmonica). You are complete. Nothing else in music is this cheap.",
            "**The middle one: acoustic guitar.** A [Yamaha F370](gear:yamaha-f370), a free tuner app, some picks and a spare set of strings.",
            "**The biggest of the three: electric guitar.** A [Harley Benton TE-52](gear:harley-benton-te52), a [Boss Katana Mini](gear:boss-katana-mini), a cable and a strap. Bass comes out about the same with a [PB-50](gear:harley-benton-pb50).",
          ],
        },
        "Is there more in the jar? Spend about three quarters on the instrument and keep the rest for a setup and two or three lessons with a real person. An hour with a good teacher saves you months of a bad habit.",
      ],
    },
    {
      heading: "Used is good",
      blocks: [
        "Guitars do not go bad like milk. The world is full of instruments bought in January and forgotten by Easter, and many of them cost half the new price. Look at local second-hand sites, music shops with a used corner, and ask around at work. Somebody has one under the bed.",
        {
          steps: [
            { title: "Look at the neck", text: "Sight along it. A light curve can be adjusted, a twist cannot." },
            { title: "Check where the parts meet", text: "Cracks where the neck joins the body, or a bridge lifting off the top of an acoustic, are expensive. Scratches are only history." },
            { title: "Play or tap every note", text: "All frets, all strings. Bring somebody who plays if you do not." },
            { title: "Plug it in", text: "Turn all the knobs and wiggle the cable. Ask to hear it through the seller's amp." },
            { title: "Count the extras", text: "New strings, and most likely a setup. Then decide what the price really is." },
            { title: "Check that it is theirs", text: "Ask for the receipt or the story. If the price is too good and the story too short, walk away." },
          ],
        },
        "The one thing to buy new is a harmonica, for reasons you can guess.",
        "Borrowing is even cheaper. Ask the music school, the school band, the library or the local blues club. Many have instruments that would love to get out.",
      ],
    },
    {
      heading: "Blues instruments for teens and children",
      blocks: [
        {
          list: [
            "**Under about 11:** a three-quarter guitar, a short-scale bass or a harmonica. Let them hold it before you buy it.",
            "**From about 12:** most manage full-size electric guitars and basses. A slim neck and thin strings help more than a small body.",
            "**Let them choose the colour.** Truly. A red guitar gets played. A sensible brown one gets dusty.",
            "**Loud is allowed.** Agree on an hour when it is allowed, and use headphones the rest of the time. Keep the volume down in the headphones too.",
            "**To parents:** ask \"play me something\" instead of \"have you practised?\". It is the same question, and only one of them works.",
          ],
        },
      ],
    },
    {
      heading: "When the hands are not what they were",
      blocks: [
        {
          list: [
            "**Thin strings and low action.** A set of 9s on an electric takes little strength.",
            "**Slide in open tuning.** One finger with a glass tube can play a whole chord. [Elmore James](artist:elmore-james) built a life on it.",
            "**Harmonica** asks nothing of your knees, back or fingertips.",
            "**Digital piano** needs no pressing against steel, and you can turn the volume up if your hearing is not the best.",
            "**Ten minutes twice** is better than twenty minutes once. Warm your hands in warm water first. If it hurts, stop, and ask a doctor or physiotherapist if the pain stays.",
          ],
        },
      ],
    },
    {
      heading: "Where not to save",
      blocks: [
        {
          list: [
            "**Tuning.** An instrument that will not stay in tune makes you sound bad when you play well.",
            "**The setup.** A cheap guitar set up well beats a dearer one that is not.",
            "**Your ears.** Earplugs made for music cost less than dinner.",
          ],
        },
        "And if anyone smiles at your cheap guitar, tell them about [Hound Dog Taylor](artist:hound-dog-taylor). He bought a cheap Japanese guitar, plugged it into an amp with cracked speakers, and people are still dancing.",
      ],
    },
  ],
  faq: [
    { q: "What is the cheapest instrument for playing real blues?", a: "A good harmonica in the right key. Second place goes to your own voice and a foot on the floor." },
    { q: "Are starter packs worth it?", a: "Sometimes. Look at the guitar first and treat the rest as a bonus. If the pack does not say which guitar it is, choose something else." },
    { q: "Is it smarter to rent?", a: "For drums, piano and children who are still growing, often yes. Ask if part of the rent comes off the price should you decide to buy." },
  ],
};

export default body;
