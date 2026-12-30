import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Who stands where, which cable goes where, and what belongs in the case? This is the stage recipe for a small blues band, from the living room to the festival, for people of 15 and people of 75.",
  sections: [
    {
      id: "stage",
      heading: "Who stands where?",
      blocks: [
        { figure: "stage-plan" },
        "One rule matters more than all the others: **everyone should see the drummer, and the drummer should see everyone.** The rest follows.",
        {
          list: [
            "**Drums** at the back in the middle, on a rug.",
            "**Bass** on the hi-hat side of the drums. The bass player can see the drummer's foot, and the two sound like one.",
            "**Guitar** on the other side, with the amp at a slight angle behind.",
            "**Keys** at the outside, turned half toward the band, so hands and eyes can be seen.",
            "**Vocals** in front, in the middle. **Harmonica** beside, in a little pocket of its own.",
          ],
        },
        "If space is tight, stand close. A band that has to shout to each other plays worse than a band that trips now and then.",
        { photo: "blues-band-stage", caption: "The Geoff Garbow Band at the Ealing Blues Festival in London. Look at the monitors in front, the amps behind and the space between people." },
      ],
    },
    {
      id: "sizes",
      heading: "How much do you need?",
      blocks: [
        {
          table: {
            columns: ["Where", "What goes into the PA", "The rest"],
            rows: [
              ["Living room and rehearsal", "Only the vocals", "The amps manage by themselves"],
              ["Pub, 30 to 80 people", "Vocals, harmonica, keys", "Guitar, bass and drums straight into the room"],
              ["Hall, 80 to 200 people", "All of the above, plus bass and bass drum", "A microphone in front of the guitar amp"],
              ["Festival", "Everything", "The sound engineer decides. Be nice"],
            ],
          },
        },
        "Most blues bands use too much gear, not too little. Start with the vocals and add only what is missing.",
      ],
    },
    {
      id: "wiring",
      heading: "How to wire it up",
      blocks: [
        { figure: "stage-wiring" },
        {
          steps: [
            { title: "Microphones", text: "A microphone cable (XLR) from each one to the mixer, or to a stage box." },
            { title: "Bass", text: "Jack cable to a DI box. From there one cable goes to the bass amp and one microphone cable to the mixer." },
            { title: "Keys", text: "Jack cable to a DI box, microphone cable onward." },
            { title: "Guitar", text: "Put a microphone a couple of centimetres from the speaker, slightly off centre." },
            { title: "Main speakers", text: "From the output marked MAIN or STEREO OUT on the mixer." },
            { title: "Monitors", text: "From the output marked AUX. Each AUX is a mix of its own, so the singer can have more vocals without the audience noticing." },
          ],
        },
        "Switch the mixer on first and the speakers last. Switch the speakers off first. That way you avoid the bang.",
      ],
    },
    {
      id: "channels",
      heading: "Channel list for a band of five",
      blocks: [
        {
          table: {
            columns: ["Channel", "What", "How"],
            rows: [
              ["1", "Vocals", "Microphone on a stand"],
              ["2", "Harmonica and backing vocals", "Microphone on a stand"],
              ["3", "Guitar", "Microphone in front of the amp"],
              ["4", "Bass", "DI box"],
              ["5 and 6", "Keys", "One or two DI boxes"],
              ["7", "Bass drum", "Microphone in front of the head"],
              ["8", "Snare and cymbals", "One microphone above the kit"],
            ],
          },
        },
        "Send this list to the venue a week ahead. That alone puts you among the ten percent sound engineers like.",
      ],
    },
    {
      id: "cables",
      heading: "Cables in plain English",
      blocks: [
        { photo: "stage-box", caption: "A stage box. Every cable on stage goes here, and one thick cable carries on to the mixer." },
        {
          list: [
            "**Jack:** from instrument to amp. Keep it under six metres, because long cables steal the top of the sound.",
            "**XLR:** for microphones and anything that travels far. Copes with distance without humming.",
            "**Speaker cable:** looks like a jack cable but is something else. Never use an instrument cable from an amp to a speaker.",
            "**DI box:** turns the instrument signal into something the mixer likes. If it hums, try the button marked “ground lift”.",
            "**Mark both ends** with coloured tape, one colour per person. It saves ten minutes every single time.",
          ],
        },
        {
          gear: [
            { id: "xlr-cable-6m", text: "Buy one more than you need. There is always one that dies." },
            { id: "jack-cable-6m", text: "The spare cable that saves the gig." },
            { id: "stage-box-8", text: "Eight inputs and 15 metres. Clears the stage in a moment." },
            { id: "behringer-di100", text: "For bass and keys. Runs on a battery or on power from the mixer." },
          ],
        },
      ],
    },
    {
      id: "monitors",
      heading: "Monitors without the howl",
      blocks: [
        "The howl comes when a microphone hears its own speaker.",
        {
          steps: [
            { title: "Main speakers in front of the microphones", text: "As far forward as you can, and never behind the singer." },
            { title: "Lift them", text: "The treble should pass over the heads of the front row, around two metres up." },
            { title: "The monitor right behind the microphone", text: "An ordinary vocal microphone hears least from behind. Put the monitor there." },
            { title: "Sing close", text: "Lips almost touching. Then everyone can turn down." },
            { title: "Do not cup the head of the microphone", text: "It looks tough and howls at once. Harmonica players have to, so they get their own monitor level." },
          ],
        },
        "If you cannot hear the vocals, turn the amps down before you turn the vocals up.",
      ],
    },
    {
      id: "pa",
      heading: "Choosing a PA",
      blocks: [
        "Mixer:",
        {
          gear: [
            { id: "yamaha-mg10", text: "Four microphone inputs and one monitor output. Simple enough for the whole band to learn." },
            { id: "behringer-xr16", text: "Eight microphone inputs and four monitor outputs, run from a tablet. You save the sound for next time." },
          ],
        },
        "Speakers, two of the same:",
        {
          gear: [
            { id: "alto-tx410", text: "10 inches and six kilos. Can lie on the floor as a monitor, too." },
            { id: "yamaha-dbr10", text: "More punch and clearer vocals. Lasts for many years." },
          ],
        },
        "The rest:",
        {
          gear: [
            { id: "active-floor-monitor-10", text: "A monitor with its own amp and a microphone input. The singer will love you." },
            { id: "speaker-stands", text: "Two stands in a bag. Never put speakers on chairs." },
            { id: "shure-sm58", text: "The vocal microphone that survives everything, even the last half hour." },
            { id: "boom-mic-stand", text: "One for everyone who sings, and one for the guitar amp." },
          ],
        },
      ],
    },
    {
      id: "soundcheck",
      heading: "A ten-minute sound check",
      blocks: [
        {
          steps: [
            { title: "Drums first, without a microphone", text: "They set the volume of the room." },
            { title: "Bass up to the bass drum", text: "Equally strong. Neither more nor less." },
            { title: "Guitar and keys", text: "Turn up until you hear them, not until you feel them." },
            { title: "Vocals on top", text: "They should sit clearly above everything." },
            { title: "Play your loudest song", text: "One verse and one solo. One of you walks out into the room and listens." },
            { title: "Turn down a little more", text: "The room changes when it is full of people." },
          ],
        },
        "Charge your phone and record the check from the middle of the room. It never lies.",
      ],
    },
    {
      id: "helpers",
      heading: "Smart helpers",
      blocks: [
        "Sheet music is allowed. Staring at it for two hours is not.",
        "**Music stands and tablets**",
        {
          gear: [
            { id: "music-stand", text: "Light and folding. Fine for rehearsals." },
            { id: "conductor-music-stand", text: "Steady, with room for several sheets. Not as easy to blow over outdoors." },
            { id: "music-stand-light", text: "A small clip-on light. Stages are darker than you remember." },
            { id: "km-19790-tablet-holder", text: "Holds your iPad on a microphone stand, with a clamp that fits most tablets." },
            { id: "tablet-tripod", text: "A stand of its own for tablet or phone. Good for filming rehearsals, too." },
            { id: "page-turner-pedal", text: "Turn pages with your foot over Bluetooth, and keep your hands on the instrument." },
            { id: "pageflip-butterfly", text: "Two large pedals, forward and back. For you who play a lot of gigs." },
          ],
        },
        "How to avoid tablet trouble:",
        {
          list: [
            "Download everything beforehand. Never trust the network at the venue.",
            "Switch on “do not disturb” and lengthen the time before the screen goes dark.",
            "Charge to a hundred, and have power nearby.",
            "Turn down the brightness, or your face will look like a ghost's.",
            "Set the stand low and to the side, never in front of your face.",
            "Have the set list on paper as well. Paper never runs out of battery.",
          ],
        },
        "**Things that make the evening easier**",
        {
          gear: [
            { id: "musician-earplugs", text: "For everyone in the band, every time." },
            { id: "gaffer-tape", text: "Tape down every cable where people walk. Black and matt, and it leaves the floor alone." },
            { id: "equipment-trolley", text: "Roll the gear, do not carry it. Your back is in the band, too." },
          ],
        },
      ],
    },
    {
      id: "ages",
      heading: "At any age",
      blocks: [
        {
          list: [
            "**Under 18:** agree on the venue's age rules, pick-up time and an adult contact before you say yes. Schools and youth clubs often have a PA you can borrow.",
            "**Sore knees or back:** sit down. A tall stool looks professional, and many of the greats sat.",
            "**Poor eyesight:** a set list in big letters, one line per song, black on white.",
            "**Hearing aids:** ask your audiologist for a music programme and try it at rehearsal first.",
            "**Not much strength:** one heavy lift per person. Choose small amps and send the sound through the PA.",
            "**Everyone:** a break after 45 minutes, water for each, and something to eat before you set up.",
          ],
        },
        "Need to find the people first? [How to start a blues band](/learn/play/start-a-blues-band) has the advice that makes bands last.",
      ],
    },
    {
      id: "power",
      heading: "Power and safety",
      blocks: [
        {
          list: [
            "Use earthed sockets for everything. Never cut or tape off the earth to get rid of a hum.",
            "Power the whole band from the same circuit if you can. It hums less.",
            "Unroll the cable drum completely. A full drum gets hot.",
            "Outdoors: a roof over anything with power in it, and a residual current device. If rain gets in, switch off first and save the gear afterwards.",
            "Keep the emergency exit clear, of cases too.",
          ],
        },
      ],
    },
    {
      id: "bag",
      heading: "The case that saves the night",
      blocks: [
        {
          list: [
            "Two spare jack cables and two spare microphone cables",
            "Strings, picks, sticks, a drum key",
            "Batteries of every size, and a charger",
            "Gaffer tape, a marker, scissors, a torch",
            "An extension lead with several sockets",
            "A tuner, fuses, a multi-tool",
            "Earplugs, plasters, water",
            "A set list for everyone, and one extra for the sound engineer",
          ],
        },
      ],
    },
  ],
  faq: [
    { q: "What is the most important gear a new blues band can buy together?", a: "A good vocal microphone, two active speakers and a simple mixer. When people can hear the vocals, the whole band sounds better." },
    { q: "Where should the bass player stand on stage?", a: "Beside the drummer's hi-hat. From there the bass player sees the foot on the bass drum, and the two stay together." },
    { q: "Do we need monitors in small places?", a: "Often not. If the singer can hear themselves when you play softly enough, you can do without. Otherwise one in front of the singer will do." },
    { q: "Is it all right to use an iPad with sheet music on stage?", a: "Yes. Set it low and to the side, turn pages with a pedal, and know the choruses by heart. The audience wants to see your eyes." },
    { q: "Why does the PA howl?", a: "The microphone is picking up the speaker. Move the speakers further forward, sing closer and turn the monitor down a little." },
  ],
};

export default body;
