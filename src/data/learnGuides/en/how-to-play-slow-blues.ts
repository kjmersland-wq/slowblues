import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Slow blues has few notes and nowhere to hide. That is why it is hard, and why a beginner can say something true with it on the first evening. Five things matter: time, touch, bends, answers and silence.",
  sections: [
    {
      heading: "Count it right: the slow triplet",
      blocks: [
        "A fast shuffle bounces. A slow blues sways. Each beat has three small steps inside it, and musicians write it as 12/8. Say this slowly, and tap your foot on the numbers:",
        "**ONE**-and-a, **TWO**-and-a, **THREE**-and-a, **FOUR**-and-a.",
        "That is one bar. At 60 beats a minute it lasts four seconds, and you will be surprised by how long four seconds are. The most common mistake in slow blues is to get nervous and hurry. Practise with only your foot and your voice before you pick up the instrument.",
        { tool: "counter" },
        "The [12-bar guide](/guides/12-bar-blues) explains where the chords come from, if you want the map as well as the road.",
      ],
    },
    {
      heading: "Play late, but not slow",
      blocks: [
        "Listen to how [Jimmy Reed](artist:jimmy-reed) or [Muddy Waters](artist:muddy-waters) sit just behind the beat, as if they were leaning back in a chair. The beat goes on. They are simply in no hurry to meet it.",
        "Try this: let the track play, and place one note exactly on the ONE for eight bars. Then place the same note a hair after the ONE for eight bars. The second one is feeling. It is not magic, it is a few hundredths of a second and a relaxed shoulder.",
      ],
    },
    {
      heading: "Touch: one note, five ways",
      blocks: [
        "Take one note and stay on it for a minute. Play it soft, play it hard, let it ring, cut it off, make it shake. [B.B. King](artist:bb-king) could walk on stage and win the room with exactly that.",
        {
          list: [
            "**Guitar:** pick close to the neck for warmth and close to the bridge for bite. Try your thumb instead of a pick. Vibrato comes from the wrist, not from the fingertip.",
            "**Harmonica:** start the note with a soft \"ha\", then with a hard \"ka\". Open and close your hands. The tone is made in your throat and chest, not in the harp.",
          ],
        },
      ],
    },
    {
      heading: "The pentatonic scale: five notes and a blue one",
      blocks: [
        "Does the pentatonic scale matter? Yes. If you learn one scale in your life, make it this one. Five notes, and nearly every blues solo you have heard lives there. In A they are A, C, D, E and G. In the course you play [the same five steps on one string in E](/learn/play/guitar). Here they sit together under your hand.",
        { figure: "pentatonic" },
        "The blue note sits between D and E. Walk through it, do not move in. It should sting a little and then let go. Here is the road through a 12-bar in A:",
        {
          steps: [
            { title: "Bars 1 to 4: stay home", text: "Three or four notes, and land on A." },
            { title: "Bars 5 and 6: the chord turns to D", text: "Same box, but rest on D. Hear how the room changes colour." },
            { title: "Bars 7 and 8: home again", text: "Back to A. Leave some silence." },
            { title: "Bars 9 and 10: first E, then D", text: "Land on E when E7 arrives, and on D when D7 arrives." },
            { title: "Bars 11 and 12: wrap it up", text: "Find A one last time, and get ready for the next round." },
          ],
        },
        "Move the whole box up to the 12th fret and you are playing in E. Same fingers, new key. Harmonica players have the scale too: on an A harmonica it sits in E, and the way up is 2 draw, 3 draw bent a half step, 4 blow, 4 draw, 5 draw, 6 blow. The blue note is 4 draw, bent down.",
      ],
    },
    {
      heading: "Bends: aim before you push",
      blocks: [
        "A bend needs a destination. If it stops halfway by accident, it sounds sour. If it stops there because you wanted it to, it is blues. The difference is that you heard it in your head first.",
        {
          steps: [
            { title: "Play the note you are going to", text: "On guitar, two frets up. On harmonica, sing it." },
            { title: "Go back and bend up to it, or down to it", text: "Guitar strings go up in pitch, harp reeds usually go down." },
            { title: "Compare", text: "Play the target again. Were you there? Nearly is fine this week." },
            { title: "Hold it for two beats", text: "A bend you can hold is a bend you own." },
          ],
        },
        "Use three fingers together on the guitar: the ring finger on the string, two behind it to help. The [bending lesson](/learn/play/guitar) and the [first bend on harmonica](/learn/play/harmonica) take it from the beginning.",
        { figure: "guitar-bend" },
        { figure: "harp-bend" },
      ],
    },
    {
      heading: "Fingerpicking: your thumb is the band",
      blocks: [
        "Put the pick away for one evening. [Lightnin' Hopkins](artist:lightnin-hopkins) and [Big Bill Broonzy](artist:big-bill-broonzy) let the thumb thump on one low note while the fingers told the story. It sounds like two people. It is one person and a stubborn thumb.",
        { figure: "fingerpicking" },
        "Start with the thumb alone for two minutes, until your foot joins in by itself. Then add one finger. If the thumb stops when the finger arrives, you are going too fast. Later you can let the thumb swing between two bass strings, the way [Mississippi John Hurt](artist:mississippi-john-hurt) did. Harmonica players can do the same with a foot: the foot keeps time, the mouth answers.",
      ],
    },
    {
      heading: "Call and response",
      blocks: [
        "The blues is a conversation. The singer says a line, the guitar answers. This comes from work songs and from church, where one voice called and everybody replied.",
        {
          steps: [
            { title: "Sing or hum a line over two bars", text: "Anything. \"I woke up this morning\" has worked before." },
            { title: "Answer on the instrument for two bars", text: "Use the rhythm of what you just sang. Three or four notes." },
            { title: "Sing the line again", text: "The same words. That is how the verse is built." },
            { title: "Answer in a different way", text: "Change only the last note." },
            { title: "Sing the punchline, and answer for the last time", text: "End on the home note, and let it ring." },
          ],
        },
        "Do not like singing? Hum. Nobody is listening, and your playing will breathe in the right places.",
        { figure: "verse" },
      ],
    },
    {
      heading: "The silence",
      blocks: [
        "Here is an exercise that hurts a little: play for one bar, then be silent for one bar, all the way through. Do not fill it. Listen to the band, the room or your own foot. After a few rounds you notice that people wait for your next note. You did that by not playing.",
        "[Peter Green](artist:peter-green) was a master of it. So was [Otis Rush](artist:otis-rush). Put on one of them, and count how long they wait.",
      ],
    },
    {
      heading: "The turnaround: the road back to the top",
      blocks: [
        "The last two bars of a 12-bar are called the turnaround. They say: we are not done, stay in your seat. [Robert Johnson](artist:robert-johnson) made small masterpieces of them.",
        { figure: "turnaround" },
        "Play it slowly enough to count out loud, and make sure the B7 lands right on the one. Harmonica: stay on hole 2 draw in bar 11, and move to hole 1 draw in bar 12. If the song is over, skip the B7 and stay home on E.",
      ],
    },
    {
      heading: "Play it now",
      blocks: [
        "Slow blues in E, 60 beats a minute. Guitar: use the five notes from [Your First Blues Notes](/learn/play/guitar). Harmonica: an A harp, and stay near hole 2 draw.",
        { tool: "backing" },
        "First round: only count. Second round: one note in each bar. Third round: ask and answer. Then take a break and do it again tomorrow.",
      ],
    },
  ],
  faq: [
    { q: "What tempo is a slow blues?", a: "Usually somewhere between 40 and 70 beats a minute, counted in four slow beats with three small steps in each. If you can say \"one-and-a\" calmly on each beat, you are about right." },
    { q: "What scale is used in slow blues?", a: "Begin with the minor pentatonic, five notes. Then add the flat fifth, called the blue note, and later the major third, which makes it sweeter. B.B. King mixed sweet and sour all the time." },
    { q: "Which slow blues should I learn first?", a: "Pick one you love with a clear 12-bar form. \"Five Long Years\", \"Sweet Little Angel\" and \"Stormy Monday\" are played at jams all over the world. Leave the extra chords in \"Stormy Monday\" for later." },
  ],
};

export default body;
