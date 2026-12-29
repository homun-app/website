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
Mentre il bot lavora, la chat mostra cosa sta facendo. Se intanto scrivi ancora, il bot
legge il messaggio **al prossimo passaggio**.

- **Ferma** interrompe il lavoro, e ciò che hai fermato resta chiuso finché non lo chiedi di
  nuovo.
- Se il modello o la connessione non rispondono, il bot dice che cosa aveva già fatto.
  **Riprova** continua da lì, senza ripeterlo.
- Il modello è sotto la casella dei messaggi e lo cambi da lì. L'anello accanto mostra quanto
  è piena la conversazione.
- Quando un lavoro finisce, il **costo** compare accanto al risultato. Dice *almeno* quando
  qualche prezzo non è noto, e mostra i token quando non c'è alcun prezzo.

I messaggi che Homun manda da solo, come l'avvio di una routine, compaiono come piccole righe
di sistema, mai come se li avessi scritti tu.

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
  tra i finiti quando il bot ha compiuto almeno un'azione;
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
