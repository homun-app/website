---
title: Il computer dei bot
description: Il box contenuto dove i bot navigano, eseguono comandi e tengono i file, come prendere il controllo dello schermo, e come entrano ed escono i file.
---

I bot condividono **un solo computer contenuto**: un box separato dal tuo sistema, con browser,
terminale e file. Ogni bot ha dentro la sua cartella home, e uno spazio di lavoro comune
appartiene a tutti. Lì i bot fanno lavoro vero, come compilare un modulo su un sito che non ha
un'app, senza toccare i tuoi file. Dentro il box eseguono i comandi senza chiedere, perché è
isolato dal Mac.

## Cosa puoi vedere

Apri **Computer** nel pannello del bot: si parte da **Schermo**. Il pallino sulla scheda è verde quando il computer è acceso,
ambra mentre si prepara e grigio quando è spento.

![La scheda Computer: la pagina che il bot sta leggendo, dal vivo, e sotto il lavoro in corso](../../../../assets/guide/computer-it.webp)

- **Schermo**: il browser, dal vivo. Puoi ingrandirlo o **staccarlo in una finestra** che resta
  sopra le altre app. Sotto trovi il lavoro in corso, o l'ultimo;
- **File**: ciò che il bot ha salvato. Puoi vederne l'anteprima, scaricarli sul Mac o caricare i
  tuoi, fino a 100 MB l'uno;
- **Comandi**: cosa ha eseguito. **Solo errori** lascia soltanto quelli non riusciti;
- **Terminale**: un terminale per te nello stesso computer.

## Prendere il controllo

Alcuni passi spettano a te, come accedere a un sito. Il bot ti mostra una card, **{bot} ha
bisogno di te sullo schermo**. Apri lo schermo, accedi, poi premi **Ho finito**. Puoi lasciare
una nota per il bot e dirgli che cosa hai fatto. La password non passa dal bot.

Puoi anche intervenire di tua iniziativa con **Prendi il controllo**. Il bot si ferma mentre usi
lo schermo.

## File e siti web

- Un file scaricato da un sito finisce nella cartella `Downloads` del bot, fino a 25 MB. I
  programmi non vengono conservati.
- Prima di caricare un file su un sito il bot **chiede sempre**, e la richiesta mostra nome del
  file, dimensione e sito.

## Le cartelle del tuo Mac

Un bot non cerca né legge i file del Mac se non gli colleghi una cartella. Nelle impostazioni del
bot premi **Collega una cartella**, poi scegli **Solo lettura** o **Lettura e scrittura**. Se per
un lavoro serve una cartella non collegata, il bot te lo chiede: puoi collegarla, o consentirla
**Solo questa volta**. Quando un bot sostituisce un file sul Mac, quello precedente va nel
Cestino.

## Se cade la rete

Se cade la rete dei bot, Homun la ripristina da solo quando nessun bot sta lavorando. Se c'è un
lavoro in corso, aspetta che finisca. Se vanno fermati anche altri container del Mac,
Homun li nomina e aspetta che tu prema **Ferma e ripara**.

## Il motore

Il box ha bisogno di un motore. In **Impostazioni › Dati e computer › Computer dei bot**:

- **Apple container**: su macOS 26 o successivo con chip Apple. Homun scarica lo strumento
  firmato di Apple e il sistema Linux consigliato da Apple (circa 1 GB). L'installazione di Apple
  ti chiede la password del Mac.
- **Docker**: sulle versioni precedenti, o se lo preferisci. Docker deve essere installato e
  aperto.

**Automatico** sceglie per te. **Dove girano i comandi** si può anche mettere su **Direttamente
sul Mac**: in quel caso i comandi chiedono l'approvazione e i bot non hanno il browser.

## Spazio su disco

**Impostazioni › Dati e computer › Spazio su disco** mostra quanto occupano il computer dei bot, i
loro file, il modello integrato e il modello della memoria. Prima di scaricare restano sempre 5 GB
liberi sul Mac. Il computer si ricostruisce quando serve. I file dei bot, una volta eliminati, non
si recuperano: Homun ti chiede conferma.
