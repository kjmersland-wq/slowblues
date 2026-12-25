import type { LearnGuideContent } from "./types";

export const CHOOSE_HARMONICA: LearnGuideContent = {
  sources: [
    { name: "Blues tools: the Hohner Marine Band, American Blues Scene", url: "https://www.americanbluesscene.com/2012/02/blues-tools-the-hohner-marine-band-unintended-consequences/" },
    { name: "Harmonica positions, Thomann", url: "https://www.thomann.co.uk/onlineexpert_page_harmonicas_positions.html" },
  ],
  text: {
    en: {
      lead: "You need a ten-hole diatonic harmonica in a major key, airtight and from a known maker. It costs about €35, and it is the same kind of instrument the great players used. The only hard question is the key.",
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
            "The [Lee Oskar](gear:lee-oskar-c) at about €42 is another good friend, and you can buy new reed plates for it when the old ones are worn.",
            "What about the ones for €6? They make a sound, and a child can have great fun with one. But they leak, and a leaky harp will not bend. If you have tried for weeks and nothing happens, it may well be the harp.",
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
    },
    no: {
      lead: "Du trenger et diatonisk munnspill med ti hull i dur, tett og fra en kjent produsent. Det koster rundt 35 euro og er samme type instrument som de store brukte. Det eneste vanskelige spørsmålet er tonearten.",
      sections: [
        {
          heading: "Kort svar",
          blocks: [
            "Kjøp et [Hohner Special 20 i A](gear:hohner-special-20-a) hvis du vil følge [det gratis munnspillkurset vårt](/learn/play/harmonica), som spilles på A-munnspill. Kjøp [det samme i C](gear:hohner-special-20-c) hvis du skal bruke andre leksjoner, for de fleste er laget for C. Før eller siden har du begge.",
          ],
        },
        {
          heading: "Hvilken type munnspill?",
          blocks: [
            {
              list: [
                "**Diatonisk, ti hull, «richter»-stemt.** Dette er bluesmunnspillet. Kjøp dette.",
                "**Tremolo.** To stemmetunger per tone gir en dirrende visesang-lyd. Fint, men du får ikke bendet skikkelig på det.",
                "**Kromatisk.** Det med knapp på siden. [Little Walter](artist:little-walter) spilte det også, men som instrument nummer to.",
                "**Mini- og lekemunnspill.** Morsomme på et nøkkelknippe.",
              ],
            },
            "Hohner har laget Marine Band siden 1896. Det er munnspillet du hører på utallige gamle bluesplater, fra [Sonny Boy Williamson II](artist:sonny-boy-williamson-ii) til [Big Walter Horton](artist:big-walter-horton) og [Jimmy Reed](artist:jimmy-reed).",
          ],
        },
        {
          heading: "Derfor velger bluesfolk «feil» toneart",
          blocks: [
            "Et C-munnspill er laget for melodier i C. Bluesfolk bruker det til å spille i G. Det kalles cross harp, eller andre posisjon. Da kommer de sterke tonene når du puster inn, og det er dem du kan bende til de låter som en stemme.",
            "Regelen: tell fem bokstaver opp fra tonearten på munnspillet, med den som nummer én. C, D, E, F, G. Eller bruk bare tabellen.",
            {
              table: {
                columns: ["Bandet spiller i", "Du tar et munnspill i"],
                rows: [["E", "A"], ["A", "D"], ["G", "C"], ["D", "G"], ["C", "F"], ["F", "Bb"], ["Bb", "Eb"]],
              },
            },
            "Bb er tonen vi på norsk ofte kaller B. På munnspillet står det Bb.",
            "Gitarister elsker E og A. Vil du spille med en gitarist, er derfor A og D de to første munnspillene å eie. Etter dem kommer C og G.",
            "Prøv her. Dette er et A-munnspill: velg «sug» og trykk på hull 1 til 4, så hører du hjemmeakkorden i blues i E.",
            { tool: "harp" },
          ],
        },
        {
          heading: "Våre valg i tre prisklasser",
          blocks: [
            {
              gear: [
                { id: "hohner-special-20-a", text: "Plastkam som aldri sveller, runde kanter, og tett nok til din første bend. Mange går aldri videre fra det." },
                { id: "seydel-session-steel", text: "Ståltunger som tåler juling. Lenken går til C, men det finnes i alle vanlige tonearter." },
                { id: "hohner-crossover-a", text: "Bambuskam og skruer i stedet for spiker, så du kan åpne det, rense det og reparere det." },
              ],
            },
            "[Lee Oskar](gear:lee-oskar-c) til rundt 42 euro er en annen god venn, og du kan kjøpe nye stemmeplater til det når de gamle er utslitt.",
            "Hva med dem til 6 euro? De lager lyd, og et barn kan ha det kjempegøy med et. Men de lekker, og et munnspill som lekker, lar seg ikke bende. Har du prøvd i ukesvis uten at noe skjer, kan det godt være munnspillet.",
          ],
        },
        {
          heading: "Før du gir deg selv skylda",
          blocks: [
            {
              list: [
                "**Hull 2 på sug er dødt eller piper.** Nesten alle opplever det de første ukene. Åpne halsen som om du gjesper, og pust mykt, som gjennom et sugerør.",
                "**Flere toner på én gang.** Gjør åpningen mellom leppene mindre, og vipp bakkanten av munnspillet litt opp.",
                "**Det verker i kinnene.** Du holder for hardt. Senk skuldrene og ta en pause.",
                "**Du blir svimmel.** Du puster for mye. Ta en pause, sett deg ned og spill lavere. Har du trøbbel med lunger eller hjerte, spør legen først og ta det rolig.",
              ],
            },
          ],
        },
        {
          heading: "Stell",
          blocks: [
            {
              list: [
                "Skyll munnen før du spiller. Sukker og smuler dreper stemmetunger.",
                "Bank ut spyttet mot håndflata etterpå, med hullene ned, og la det tørke før du lukker esken.",
                "Ikke lån det bort uten å rense det. Det har vært i munnen din.",
                "Et munnspill blir utslitt. Når én tone blir sur og forblir sur, har det gjort jobben sin.",
              ],
            },
            "Munnspill er det eneste vi ikke anbefaler å kjøpe brukt.",
          ],
        },
      ],
      faq: [
        { q: "Hvilken toneart bør en nybegynner kjøpe?", a: "C hvis du følger leksjoner på nettet, for de fleste bruker det. A hvis du følger kurset på SlowBlues eller spiller med en gitarist i E." },
        { q: "Er blues harp det samme som munnspill?", a: "Blues harp er spillernes kallenavn på det diatoniske munnspillet med ti hull. Det er også et modellnavn hos Hohner. Et hvilket som helst godt diatonisk munnspill med ti hull gjør jobben." },
        { q: "Hvor lang tid tar det å lære å bende?", a: "Fra noen dager til noen måneder. De fleste trenger noen uker før det skjer i det hele tatt, og lenger før det skjer med vilje." },
        { q: "Kan jeg spille munnspill med gebiss eller regulering?", a: "Mange gjør det. Begynn mykt, bruk et munnspill med glatte kanter og ta korte økter. Gjør noe vondt, så stopp og spør tannlegen." },
      ],
    },
  },
};
