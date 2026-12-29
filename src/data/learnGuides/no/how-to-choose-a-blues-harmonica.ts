import type { LearnGuideBody } from "../types";

const body: LearnGuideBody = {
  lead: "Du trenger et diatonisk munnspill med ti hull i dur, tett og fra en kjent produsent. Det er et av de billigste ordentlige instrumentene du kan kjøpe, og samme type instrument som de store brukte. Det eneste vanskelige spørsmålet er tonearten.",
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
        "[Lee Oskar](gear:lee-oskar-c) er en annen god venn, og du kan kjøpe nye stemmeplater til det når de gamle er utslitt.",
        "Hva med lekemunnspillene? De lager lyd, og et barn kan ha det kjempegøy med et. Men de lekker, og et munnspill som lekker, lar seg ikke bende. Har du prøvd i ukesvis uten at noe skjer, kan det godt være munnspillet.",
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
};

export default body;
