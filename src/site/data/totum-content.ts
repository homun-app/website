/**
 * The words of /totum/ and /it/totum/. When one language changes, change the other: the two
 * objects share one type, so the editor marks a missing sentence.
 *
 * What each agent allows is true of the version of Totum for Mac given to others (AD-153 in
 * totum-daemon): check it there before you widen a claim.
 */
import { totumReleaseDay } from "../../data/totum-release.mjs";

export type Lang = "en" | "it";
/** yes, no, or only in the chats started from the phone. */
type Can = "yes" | "no" | "own";

export interface AgentRow {
  name: string;
  /** follow, permissions, questions, write, start */
  can: readonly [Can, Can, Can, Can, Can];
  note: Record<Lang, string>;
}

export const TOTUM_AGENTS: readonly AgentRow[] = [
  {
    name: "Claude Code",
    can: ["yes", "yes", "yes", "no", "no"],
    note: {
      en: "New chats and new messages stay on your computer in this first version.",
      it: "In questa prima versione le chat nuove e i messaggi nuovi si fanno dal computer.",
    },
  },
  {
    name: "Codex",
    can: ["yes", "yes", "yes", "yes", "yes"],
    note: {
      en: "It uses the Codex inside the ChatGPT app. In a chat that is open there, you answer permissions there.",
      it: "Usa il Codex dell’app ChatGPT. Se una chat è aperta lì, ai permessi si risponde lì.",
    },
  },
  {
    name: "OpenCode",
    can: ["yes", "yes", "yes", "yes", "yes"],
    note: { en: "Version 2 or later.", it: "Dalla versione 2 in poi." },
  },
  {
    name: "ZCode",
    can: ["yes", "yes", "own", "own", "yes"],
    note: {
      en: "In the chats you opened in ZCode you only approve permissions: questions and messages stay in ZCode.",
      it: "Nelle chat aperte in ZCode dai solo i permessi: domande e messaggi restano in ZCode.",
    },
  },
  {
    name: "Qoder CLI",
    can: ["yes", "yes", "no", "yes", "yes"],
    note: { en: "Sign in from the terminal first.", it: "Prima fai l’accesso dal terminale." },
  },
  {
    name: "Gemini CLI",
    can: ["yes", "yes", "no", "yes", "yes"],
    note: {
      en: "Sign in from the terminal first. Totum follows the chats it starts.",
      it: "Prima fai l’accesso dal terminale. Totum segue le chat che avvia lui.",
    },
  },
  {
    name: "Goose",
    can: ["yes", "yes", "no", "yes", "yes"],
    note: {
      en: "It uses the provider you already set up. Totum follows the chats it starts.",
      it: "Usa il fornitore che hai già impostato. Totum segue le chat che avvia lui.",
    },
  },
  {
    name: "Factory Droid",
    can: ["yes", "no", "no", "no", "no"],
    note: { en: "You see its sessions and their state.", it: "Vedi le sessioni e il loro stato." },
  },
  {
    name: "Hermes Agent",
    can: ["yes", "no", "no", "no", "no"],
    note: { en: "You see its sessions and their state.", it: "Vedi le sessioni e il loro stato." },
  },
];

interface TotumCopy {
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; accent: string; text: string; beta: string; docs: string; homeAlt: string; permissionAlt: string };
  countdown: { label: string; units: [string, string, string]; soon: string; out: string; note: string; download: string };
  film: { label: string; play: string; pause: string; unmute: string; mute: string };
  video: { eyebrow: string; title: string; text: string; label: string; note: string };
  uses: { eyebrow: string; title: string; items: { title: string; text: string; image: "permission" | "question" | "result" | "flip"; alt: string }[]; sample: string; scene: { approved: string } };
  agents: { eyebrow: string; title: string; text: string; name: string; columns: [string, string, string, string, string]; can: Record<Can, string>; more: string };
  private: { eyebrow: string; title: string; items: { title: string; text: string }[]; link: string };
  news: { eyebrow: string; title: string; items: { title: string; text: string }[]; link: string };
  know: { eyebrow: string; title: string; items: { title: string; text: string }[]; link: string };
  concept: {
    eyebrow: string; title: string; text: string; label: string; caption: string;
    /** The words on the round screen, as in the watch app. */
    screen: { working: string; waiting: string; job: string; ask: [string, string]; yes: string; no: string; done: string };
    pause: string; play: string;
  };
}

export const TOTUM_COPY: Record<Lang, TotumCopy> = {
  en: {
    meta: {
      title: "Totum: follow your coding agents from your phone",
      description: `See what the coding agents on your Mac are doing, approve or refuse what they ask and answer their questions from your phone. First public version on ${totumReleaseDay("en")}.`,
    },
    hero: {
      eyebrow: "For Mac and Android",
      title: "All your agents.",
      accent: "In your pocket.",
      text: "Your coding agents work on your Mac. Totum tells you on your phone when one needs you: you read what it wants to do, then approve, refuse or answer. No Homun account required.",
      beta: "Join the beta",
      docs: "Read the docs",
      homeAlt: "The Totum app: two jobs are waiting, one asks for permission and one asks a question",
      permissionAlt: "Claude Code asks permission to run npm run deploy, with the reason, the risk and the Reject and Approve buttons",
    },
    countdown: {
      label: "First public version",
      units: ["days", "hours", "minutes"],
      soon: "Any moment now",
      out: "It’s here",
      note: "We’ll say here where to get it. The beta list hears first.",
      download: "Go to the download",
    },
    film: {
      label: "Film with music, thirty-one seconds. A person approves a step on a small screen on the desk, checks the phone, then goes out by bike. The watch says that one job is waiting. At a café they answer by voice on a round object in their hand, and the page is published",
      play: "Play the film",
      pause: "Pause the film",
      unmute: "Turn on the music",
      mute: "Turn off the music",
    },
    video: {
      eyebrow: "See it work",
      title: "Thirty-eight seconds, real app.",
      text: "A permission, a question, a new job and its result. The video has no sound; the words are on screen.",
      label: "Video: on the phone you see what is waiting, approve a sensitive step, answer a question, assign a new job and read the result",
      note: "In the video a new job goes to Claude Code. In the first public version you start new jobs with Codex, OpenCode, ZCode, Gemini CLI, Goose or Qoder CLI. With Claude Code you follow chats, give permissions and answer its questions.",
    },
    uses: {
      eyebrow: "What you do from your phone",
      title: "The agent keeps going. You decide.",
      sample: "Real screens with example data.",
      scene: { approved: "Approved" },
      items: [
        { image: "permission", title: "Read it, then approve or refuse", text: "You see the command, why the agent wants it and how risky it is. For risky steps the phone asks for your fingerprint.", alt: "A permission request with its command, reason and risk" },
        { image: "question", title: "Answer with a tap", text: "When the agent gives you choices, you tap one. You can also type or dictate something else.", alt: "Codex asks a question with two answers to choose from" },
        { image: "result", title: "Read the result, ask for more", text: "The conversation is on your phone. With the agents that allow it, you write the next step or start a new job in one of your projects.", alt: "Codex says that the photo page now opens in less than a second" },
        { image: "flip", title: "Even with the phone closed", text: "On foldable flip phones the outside screen shows who is waiting, and you answer from there.", alt: "The outside screen of a flip phone, with the agents waiting and a permission to approve" },
      ],
    },
    agents: {
      eyebrow: "Agents",
      title: "Nine agents, each with its own limits.",
      text: "Totum uses the agents already on your Mac, with your own accounts. What you can do depends on what each one allows safely.",
      name: "Agent",
      columns: ["Follow", "Permissions", "Questions", "Write", "Start"],
      can: { yes: "Yes", no: "No", own: "Only in chats started from the phone" },
      more: "How to connect each agent",
    },
    private: {
      eyebrow: "Private by design",
      title: "Between your Mac and your phone.",
      items: [
        { title: "No account, no ads", text: "There is nothing to sign up for. The app has no analytics." },
        { title: "Only the phones you pair", text: "You scan a code and compare eight digits on both screens. You can revoke a phone whenever you like." },
        { title: "Encrypted all the way", text: "What you read and write travels encrypted between your phone and your Mac." },
        { title: "You choose how much", text: "For each phone you decide whether it can only answer, or also start new work." },
      ],
      link: "Privacy of the Totum app",
    },
    news: {
      eyebrow: "What’s new, December 2026",
      title: "What we built this month.",
      items: [
        { title: "Whole conversations", text: "You read chats on the phone, search them and find them by project." },
        { title: "More agents", text: "Codex, OpenCode, ZCode, Gemini CLI, Goose and Qoder CLI join Claude Code. Droid and Hermes can be watched." },
        { title: "Your voice", text: "Tap the microphone and dictate an answer or a new job." },
        { title: "Reminders", text: "Not now? Totum brings a request back in fifteen minutes, this evening or tomorrow." },
        { title: "Clearer on the Mac", text: "Jobs by project, in the menu bar and in the window." },
        { title: "Lighter on the battery", text: "When you aren’t looking at the phone, only what matters comes through at once." },
      ],
      link: "Everything that came before",
    },
    know: {
      eyebrow: "Good to know",
      title: "What it needs, and what isn’t there yet.",
      items: [
        { title: "A Mac with macOS 13 or later", text: "Apple silicon or Intel, with at least one agent installed. The Mac has to be on and awake." },
        { title: "An Android phone", text: "The phone app starts on Android. The iPhone app isn’t ready yet." },
        { title: "Same Wi-Fi, or a VPN", text: "At home your phone and Mac find each other. Away from home you need a VPN on both, for now." },
        { title: "A watch later on", text: "We are trying Totum on Wear OS watches. It won’t be in the first version." },
      ],
      link: "Start with the docs",
    },
    concept: {
      eyebrow: "An idea for later",
      title: "On your desk, or with you.",
      text: "We are thinking about a small object that sits on your desk and comes along when you leave. Its round screen follows the watch app we are testing: the light says whether an agent is working, waiting for you or done. It’s only a concept: it isn’t for sale and it has no date.",
      label: "Animated illustration: a small round object rests on the desk, two agents at work. It turns orange and towards you, Claude Code asks whether it can read the notes, you answer yes, and it turns green.",
      caption: "Illustration of a concept, with example data",
      screen: { working: "working", waiting: "waiting for you", job: "Website update", ask: ["Can I read", "the notes?"], yes: "Yes", no: "No", done: "done" },
      pause: "Stop the animation",
      play: "Start the animation",
    },
  },
  it: {
    meta: {
      title: "Totum: segui i tuoi agenti dal telefono",
      description: `Vedi che cosa fanno gli agenti di programmazione sul tuo Mac, approva o rifiuta ciò che chiedono e rispondi alle domande dal telefono. Prima versione pubblica il ${totumReleaseDay("it")}.`,
    },
    hero: {
      eyebrow: "Per Mac e Android",
      title: "Tutti i tuoi agenti.",
      accent: "In tasca.",
      text: "I tuoi agenti di programmazione lavorano sul Mac. Totum ti avvisa sul telefono quando uno ha bisogno di te: leggi che cosa vuole fare, poi approvi, rifiuti o rispondi. Non serve un account Homun.",
      beta: "Iscriviti alla beta",
      docs: "Leggi la guida",
      homeAlt: "L’app Totum: due lavori aspettano, uno chiede un permesso e uno fa una domanda",
      permissionAlt: "Claude Code chiede il permesso di eseguire npm run deploy, con il motivo, il rischio e i pulsanti Rifiuta e Approva",
    },
    countdown: {
      label: "Prima versione pubblica",
      units: ["giorni", "ore", "minuti"],
      soon: "Ci siamo quasi",
      out: "È arrivata",
      note: "Diremo qui dove trovarla. Chi è nella beta lo sa per primo.",
      download: "Vai al download",
    },
    film: {
      label: "Filmato con musica, trentuno secondi. Una persona approva un passo su un piccolo schermo sulla scrivania, guarda il telefono, poi esce in bici. L’orologio dice che un lavoro la aspetta. Al bar risponde a voce su un oggetto rotondo che tiene in mano, e la pagina viene pubblicata",
      play: "Avvia il filmato",
      pause: "Metti in pausa il filmato",
      unmute: "Accendi la musica",
      mute: "Spegni la musica",
    },
    video: {
      eyebrow: "Guardalo al lavoro",
      title: "Trentotto secondi, app vera.",
      text: "Un permesso, una domanda, un lavoro nuovo e il risultato. Il video è senza audio: le parole sono sullo schermo.",
      label: "Video: dal telefono vedi che cosa ti aspetta, approvi un passo delicato, rispondi a una domanda, affidi un lavoro nuovo e leggi il risultato",
      note: "Nel video il lavoro nuovo va a Claude Code. Nella prima versione pubblica i lavori nuovi si affidano a Codex, OpenCode, ZCode, Gemini CLI, Goose o Qoder CLI. Con Claude Code segui le chat, dai i permessi e rispondi alle sue domande.",
    },
    uses: {
      eyebrow: "Che cosa fai dal telefono",
      title: "L’agente va avanti. Decidi tu.",
      sample: "Schermate vere con dati di esempio.",
      scene: { approved: "Approvato" },
      items: [
        { image: "permission", title: "Leggi, poi approva o rifiuta", text: "Vedi il comando, perché l’agente lo vuole e quanto è rischioso. Per i passi rischiosi il telefono ti chiede l’impronta.", alt: "Una richiesta di permesso con comando, motivo e rischio" },
        { image: "question", title: "Rispondi con un tocco", text: "Quando l’agente ti propone delle scelte, ne tocchi una. Puoi anche scrivere o dettare altro.", alt: "Codex fa una domanda con due risposte da scegliere" },
        { image: "result", title: "Leggi il risultato, chiedi altro", text: "La conversazione è sul telefono. Con gli agenti che lo permettono scrivi il passo dopo, o affidi un lavoro nuovo in uno dei tuoi progetti.", alt: "Codex dice che la pagina delle foto ora si apre in meno di un secondo" },
        { image: "flip", title: "Anche a telefono chiuso", text: "Sui telefoni che si piegano a conchiglia lo schermo esterno mostra chi ti aspetta, e rispondi da lì.", alt: "Lo schermo esterno di un telefono a conchiglia, con gli agenti in attesa e un permesso da approvare" },
      ],
    },
    agents: {
      eyebrow: "Agenti",
      title: "Nove agenti, ognuno con i suoi limiti.",
      text: "Totum usa gli agenti che hai già sul Mac, con i tuoi account. Che cosa puoi fare dipende da ciò che ognuno permette in modo sicuro.",
      name: "Agente",
      columns: ["Seguire", "Permessi", "Domande", "Scrivere", "Avviare"],
      can: { yes: "Sì", no: "No", own: "Solo nelle chat avviate dal telefono" },
      more: "Come collegare ogni agente",
    },
    private: {
      eyebrow: "Privato per scelta",
      title: "Fra il tuo Mac e il tuo telefono.",
      items: [
        { title: "Niente account, niente pubblicità", text: "Non devi registrarti da nessuna parte. L’app non ha strumenti di statistica." },
        { title: "Solo i telefoni che associ tu", text: "Inquadri un codice e confronti otto cifre sui due schermi. Puoi revocare un telefono quando vuoi." },
        { title: "Cifrato per tutta la strada", text: "Ciò che leggi e scrivi viaggia cifrato fra il telefono e il Mac." },
        { title: "Decidi tu quanto", text: "Per ogni telefono scegli se può solo rispondere o anche avviare lavori nuovi." },
      ],
      link: "Privacy dell’app Totum",
    },
    news: {
      eyebrow: "Novità di dicembre 2026",
      title: "Che cosa abbiamo fatto questo mese.",
      items: [
        { title: "Conversazioni intere", text: "Leggi le chat sul telefono, le cerchi e le trovi per progetto." },
        { title: "Più agenti", text: "A Claude Code si aggiungono Codex, OpenCode, ZCode, Gemini CLI, Goose e Qoder CLI. Droid e Hermes si possono seguire." },
        { title: "La tua voce", text: "Tocchi il microfono e detti una risposta o un lavoro nuovo." },
        { title: "Promemoria", text: "Non è il momento? Totum ti ripropone la richiesta fra un quarto d’ora, stasera o domani." },
        { title: "Più chiaro sul Mac", text: "I lavori divisi per progetto, nella barra dei menu e nella finestra." },
        { title: "Più leggero sulla batteria", text: "Quando non guardi il telefono, arriva subito solo ciò che conta." },
      ],
      link: "Tutto quello che c’era prima, in inglese",
    },
    know: {
      eyebrow: "Da sapere prima",
      title: "Che cosa serve, e che cosa non c’è ancora.",
      items: [
        { title: "Un Mac con macOS 13 o successivo", text: "Apple silicon o Intel, con almeno un agente installato. Il Mac deve essere acceso e sveglio." },
        { title: "Un telefono Android", text: "L’app per il telefono parte da Android. Quella per iPhone non è ancora pronta." },
        { title: "Stesso Wi-Fi, o una VPN", text: "In casa telefono e Mac si trovano da soli. Fuori casa, per ora, serve una VPN su tutti e due." },
        { title: "L’orologio più avanti", text: "Stiamo provando Totum sugli orologi Wear OS. Non sarà nella prima versione." },
      ],
      link: "Comincia dalla guida",
    },
    concept: {
      eyebrow: "Un’idea per dopo",
      title: "Sulla scrivania, o con te.",
      text: "Pensiamo a un piccolo oggetto che sta sulla scrivania e che porti con te quando esci. Lo schermo tondo riprende l’app per l’orologio che stiamo provando: la luce dice se un agente lavora, ti aspetta o ha finito. È solo un’idea: non è in vendita e non ha una data.",
      label: "Illustrazione animata: un piccolo oggetto tondo è sulla scrivania, con due agenti al lavoro. Diventa arancione e si gira verso di te, Claude Code chiede se può leggere le note, rispondi sì e diventa verde.",
      caption: "Illustrazione di un’idea, con dati di esempio",
      screen: { working: "al lavoro", waiting: "ti aspetta", job: "Rinnovo del sito", ask: ["Posso leggere", "le note?"], yes: "Sì", no: "No", done: "finito" },
      pause: "Ferma l’animazione",
      play: "Avvia l’animazione",
    },
  },
};
