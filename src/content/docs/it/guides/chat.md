---
title: Bot e chat
description: Creare i bot, parlarci, le bozze, i lavori e la Libreria.
---

## Creare un bot

Premi **Nuovo** nella barra laterale. Sono tre passi brevi:

1. **Nome.** Per iniziare basta quello. Puoi anche dire a cosa serve il bot, per esempio
   *«Confronta i listini dei fornitori e segnalami gli aumenti di prezzo.»*
2. **Aspetto.** Scegli forma e colore, o premi **Sorprendimi**.
3. **Quanto può fare da solo.** Gli stessi tre livelli delle
   [Approvazioni](/it/guides/security/#quanto-fanno-da-soli), solo per questo bot.

Puoi anche chiedere a un bot di crearne un altro. Ogni bot ha una pagina nelle
**Impostazioni** con modello, istruzioni permanenti, memoria, skill, cartelle e notifiche.

I bot si possono fissare in alto, archiviare e raggruppare in sezioni. Un bot eliminato si
recupera per 30 giorni. I suoi documenti restano nella Libreria.

## Parlare con un bot

Scrivi come a un collega. Puoi trascinare i file sulla casella dei messaggi o incollarli.
Alle domande brevi il bot risponde subito. Il lavoro più lungo diventa un [lavoro a
parte](#i-lavori), così la chat resta libera. Se scrivi mentre il bot sta ancora rispondendo,
legge il messaggio **al prossimo passaggio**.

- **Ferma** interrompe la risposta, e ciò che hai fermato resta chiuso finché non lo chiedi di
  nuovo. Se ci sono lavori che vanno avanti, Homun te lo dice e ti propone **Ferma anche il
  lavoro**.
- Se il modello o la connessione non rispondono, il bot dice che cosa aveva già fatto.
  **Riprova** continua da lì, senza ripeterlo.
- Il modello è sotto la casella dei messaggi e lo cambi da lì. L'anello accanto mostra quanto
  è piena la conversazione.
- Il **costo** di una risposta compare quando ci passi sopra con il puntatore, quello di un
  lavoro è tra i suoi dettagli. Dice *almeno* quando qualche prezzo non è noto, e mostra i
  token quando non c'è alcun prezzo.

I messaggi che Homun manda da solo, come l'avvio di una routine, compaiono come piccole righe
di sistema, mai come se li avessi scritti tu.

## I lavori

Quando una richiesta è più lunga, come una ricerca su più siti o un documento, il bot dice in una
frase che cosa ha capito e la affida a un lavoro. Una riga sotto la risposta mostra il lavoro e
che cosa sta facendo. Intanto puoi scrivere in chat per:

- **aggiungere un dettaglio**, come *«non vorrei partire prima delle 8»*: il lavoro ne tiene
  conto senza ricominciare;
- **chiedere altro**: diventa un lavoro a sé;
- **chiedere che cosa c'è finora**: il bot ti dice che cosa ha e che cosa manca;
- **fermarne uno**, come *«ferma il viaggio»*. Se non è chiaro quale intendi, il bot te lo
  chiede, o ti dice quale ha fermato.

![La chat resta libera: a destra il lavoro va avanti, con i passi, il documento e la casella per scrivergli](../../../../assets/guide/job-it.webp)

Premi la riga per aprire il lavoro a destra. Vedi i passi previsti, i siti che legge e il suo
documento mentre cresce. Da lì puoi scrivere solo a quel lavoro, o premere **Ferma**. Quando è
finito, puoi chiedere una modifica nello stesso punto. Il risultato arriva anche in chat.

Se un lavoro viene fermato o finisce il tempo, il documento conserva ciò che era scritto ed è
segnato come **incompleto**.

:::note[Con un modello locale]
Con un modello sul tuo Mac o sulla tua rete il bot lavora nella chat, una cosa alla volta.
:::

## Ritrovare le cose

- **Cerca** nella barra laterale guarda tra bot, squadre e messaggi.
- **⌘F** cerca nella conversazione aperta.
- **⌘K** apre una domanda veloce che resta fuori dalla conversazione.
- **⌘\\** mostra e nasconde la barra laterale, **⌘,** apre le Impostazioni.

## Le bozze

![Una bozza di email nella chat, con i pulsanti Invia, Scarta e Modifica](../../../../assets/guide/draft-it.webp)

Quando un bot prepara un messaggio per qualcuno, ti mostra una **card di bozza**:
destinatario, oggetto, testo e l'account da cui partirà. La bozza aspetta te: premi
**Invia**, oppure prima **Modifica**, o **Scarta**. Se il testo contiene caratteri che non si
vedono, la card te lo dice.

Con **Approva per me** un revisore può lasciar partire una bozza perché la tua richiesta o una
tua regola la copre. In quel caso la card dice **Inviata automaticamente** e perché.

Se nel frattempo il collegamento è cambiato, per esempio perché hai rifatto l'accesso, Homun ti
chiede una seconda conferma prima di inviare.

Se il servizio non conferma l'invio, la card dice **Invio non confermato**: controlla
nell'app prima di riprovare.

## Il pannello del bot

Il pannello a destra mostra il lavoro del bot con cui stai parlando. **Lavori** c'è sempre. Premi
**+** per aggiungere le altre schede, e la croce su una scheda per chiuderla:

- **Lavori**: cosa è in corso, cosa aspetta te, cosa è finito. Ciò che hai chiesto in chat resta
  tra i finiti quando il bot ha compiuto almeno un'azione. Premi un lavoro per
  [seguirlo](#i-lavori);
- **Artefatti**: le pagine, i grafici e i file di questo bot;
- **Routine**: le metti in pausa, le riprendi o ne aggiungi una;
- **Computer**: [schermo, file, comandi e terminale](/it/guides/local-computer/).

I lavori di tutti i bot insieme sono nella [Libreria](#la-libreria), e le richieste che aspettano
te in [**Da approvare**](/it/guides/security/#le-richieste).

## La Libreria

La **Libreria**, nella barra laterale, raccoglie ciò che fanno i tuoi bot. Ha quattro schede:

![La Libreria su Recenti: un lavoro in corso, poi i documenti e i lavori finiti di oggi e di ieri](../../../../assets/guide/library-it.webp)

- **Recenti**: ciò che è in corso adesso, poi gli ultimi lavori e documenti, giorno per giorno;
- **Artefatti**: le pagine, i grafici e i file che i bot hanno preparato. Puoi filtrarli per bot
  e per tipo, fissarli, rinominarli, archiviarli ed eliminarli;
- **Lavori**: i lavori di tutti i bot e delle squadre. Puoi vedere solo quelli che aspettano te,
  in corso, non riusciti, chiesti da te o partiti da una routine;
- **Routine**: le [routine](/it/guides/automations/) di tutti i bot.

La ricerca in alto vale in ogni scheda. Per i documenti:

- Ogni modifica crea una nuova **versione**. Puoi aprire quelle precedenti e ripristinarne
  una, che diventa la più recente.
- Per cambiare un documento, aprilo e scrivi al bot da lì: **Chiedi a {bot} di cambiarlo**.
- PDF, documenti Word, fogli di calcolo, immagini e codice hanno un'anteprima.
- **Esporta** salva in `~/Downloads/Homun`.

Le voci nate da dati esterni, come una pagina web, portano un segno che lo dice. Dopo aver
scritto un documento, il bot rilegge la copia salvata e ti dice che cosa manca. I numeri
controllali tu prima di usarli.
