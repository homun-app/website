---
title: Per iniziare
description: Installa Homun, segui la guida iniziale e conosci il tuo primo bot.
---

## Installazione

1. Scarica Homun dalla [homepage](/#download), che sceglie l'installer per il tuo
   sistema. La pagina [Download](/it/guides/download/) dice cosa ti serve.
2. Apri il `.dmg` e trascina **Homun** in `Applicazioni`. L'app è firmata e notarizzata.
3. Apri Homun da `Applicazioni`.

Tieni Homun in `Applicazioni`: da un'altra posizione, come l'immagine disco o `Download`,
gli aggiornamenti non si possono installare. Se è nel posto sbagliato, Homun ti propone di
spostarsi.

## La guida iniziale

La prima volta che apri Homun, una breve guida ti porta da zero a un bot pronto. Puoi
saltare un passo con **Salta per ora** e riprenderlo più tardi.

1. **Tu.** Dai al primo bot un nome e un aspetto: una forma (Arco, Capsula, Onda, Cerchio o
   Gemma) e un colore. Questo bot è il tuo contatto principale: ti risponde, lavora per te e
   coordina gli altri.
2. **Modello.** Scegli il cervello dei bot. Collega un servizio online con una chiave API,
   che la guida prova subito, scegli Ollama se è già sul tuo Mac, oppure scarica il modello
   integrato in Homun. Quello integrato va bene per i compiti semplici: per i lavori veri usane
   uno online. Alcuni modelli elencati da Ollama girano nel suo cloud: la guida ti
   dice quali. Vedi [Modelli](/it/guides/models/).
3. **Computer.** Homun prepara il computer dei bot. Scarica da GitHub lo strumento di Apple
   (170 MB, firmato da Apple) e il sistema Linux consigliato da Apple. Tieni liberi circa 19 GB:
   quasi tutti tornano disponibili alla fine. Si apre
   l'installazione di Apple, che ti chiede la password del Mac. Vedi
   [Il computer dei bot](/it/guides/local-computer/).
4. **Permessi.** Scegli quanto il bot può fare da solo:
   - **Chiedimi prima**: legge, cerca e lavora nel suo computer da solo. Prima di agire
     fuori, ti chiede.
   - **Fai quello che ti chiedo**: fa da solo ciò che serve alla tua richiesta, e chiede
     comunque per soldi, messaggi a persone nuove, cancellazioni e cose fuori richiesta.
     Questa scelta ha bisogno di un modello che controlli le azioni.

   Puoi cambiarlo quando vuoi in **Impostazioni › Approvazioni**. Vedi
   [Approvazioni e sicurezza](/it/guides/security/).
5. **Pronto.** **Tutto pronto** vuol dire che puoi iniziare. Se l'ultima pagina dice **Manca
   solo il modello**, il bot non può ancora risponderti: scegline uno lì, o più tardi dalla
   chat.

Per riprendere i passi saltati apri **Impostazioni › Generali › Guida iniziale**.

## La prima conversazione

Il bot ti chiede da cosa vuoi partire e ti propone qualche primo lavoro che non richiede
collegamenti, come un sollecito gentile per una fattura o una lista di controllo per la
settimana. Scegline uno, o scrivi la tua richiesta come a una persona:

- *«Confronta le tre sale di questo elenco e dimmi quale va bene per 40 persone.»*
- *«Scrivi un messaggio gentile per spostare la riunione di giovedì.»*
- *«Ogni giorno feriale alle 8 smista la posta e prepara le bozze per ciò che non può
  aspettare.»* Per questa serve la posta collegata nei [Plugin](/it/guides/connectors/).

Per aggiungere un altro bot premi **Nuovo** nella barra laterale. Vedi
[Bot e chat](/it/guides/chat/).

## Chiudere e uscire

**Chiudere la finestra** non ferma niente: bot e routine continuano, e Homun resta nella barra dei
menu.

**Uscire** da Homun spegne bot, routine e computer dei bot. Se un bot sta lavorando, Homun ti dice
quale e ti chiede:

- **Continua in secondo piano**: la finestra si chiude e il bot va avanti;
- **Esci e riprendi dopo**: il lavoro si ferma e riprende quando riapri Homun;
- **Annulla**.

La stessa domanda arriva quando spegni il Mac. Se non rispondi entro 30 secondi, Homun salva e si
chiude. Finché Homun è chiuso, nessuna routine parte.

## Aggiornamenti

Installato in `Applicazioni`, Homun controlla da solo se ci sono versioni nuove. Quando c'è
te lo dice e mostra cosa cambia. Nulla si scarica finché non decidi tu, e puoi riavviare
subito o installare alla chiusura. In **Impostazioni › Generali › Versione e aggiornamenti**
trovi **Controlla aggiornamenti**, e lì accanto puoi accendere **Ricevi le versioni di
prova**.

## Poi

- [Concetti base](/it/concepts/): come stanno insieme bot, squadre, plugin e approvazioni.
- [Plugin](/it/guides/connectors/): collega le app che useranno i tuoi bot.
