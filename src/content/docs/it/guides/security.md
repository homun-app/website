---
title: Approvazioni e sicurezza
description: Quando un bot chiede prima di agire, come ti proteggono le bozze e la Cassaforte, e dove stanno i tuoi dati.
---

Homun fa fare ai bot lavoro vero, quindi le impostazioni di partenza tendono a chiedere. Sei tu a
decidere quanto un bot può fare da solo.

## Quanto fanno da soli

**Impostazioni › Approvazioni** ha tre livelli. Valgono per tutti i bot, e ogni bot può avere il
suo:

- **Chiedi approvazione**: il bot chiede prima delle azioni con effetti fuori dal suo computer,
  come inviare, scrivere in un servizio o agire sul tuo Mac, salvo dove hai già dato il consenso.
  Leggere non chiede.
- **Approva per me**: un modello controlla ogni azione rispetto alla tua richiesta. Procede quando
  può verificarla, e se ha dubbi chiede a te. Serve un modello
  [per le approvazioni](/it/guides/models/#scegliere-il-modello).
- **Accesso completo**: il bot agisce senza conferma, anche modificando dati. Homun ti fa
  confermare questa scelta. Restano i blocchi e le protezioni obbligatorie, e le bozze in uscita
  aspettano comunque te.

Dentro il [computer dei bot](/it/guides/local-computer/) comandi e file non chiedono, con qualunque
livello, perché è isolato dal Mac.

## Le richieste

Prima di un'azione che ha bisogno di te, il bot mostra cosa vuole fare e perché. Trovi la richiesta
sopra la casella dei messaggi, in **Da approvare** nella barra laterale e nelle notifiche. Un
lavoro chiede una volta sola, nella chat del suo bot. Puoi scegliere **Consenti una volta**, **Rifiuta**, o aprire **Altre scelte**. A seconda dell'azione ci
sono:

- per questo turno, finché il bot non finisce la richiesta in corso;
- per 10 minuti, su un sito o un'app;
- per questa missione, a tutta la squadra, per 8 ore;
- sempre, per questo bot o per tutti, su un sito, o per le letture di un server.

Una richiesta vale **30 minuti**. Dopo conta come un no e non viene fatto niente: **Riprendi** la fa
chiedere di nuovo. Con **Rimanda di un'ora** la richiesta
sparisce dalla pagina e torna più tardi.

Se prima di chiedere il bot ha letto contenuti da fuori, la richiesta lo dice: controlla che sia
davvero ciò che vuoi.

**Da approvare** ha tre schede: **Aspettano te**, **Già decise** con le decisioni passate e chi o
che cosa ha deciso, e **Permessi** con ciò che i bot fanno senza chiedere perché l'hai consentito.
**Togli** cancella un permesso, e la volta dopo il bot torna a chiedere.

I messaggi ad altre persone diventano [bozze](/it/guides/chat/#le-bozze).

## Le tue regole

- **Continua da solo quando…** allarga ciò che passa da solo.
- **Fermati e chiedimi sempre quando…** vince sempre sulle altre.
- **Regole per strumento** mette uno strumento su **Sempre consentito**, **Chiede prima** o
  **Blocca**, anche per un solo comando. Il blocco di un comando vale anche con il percorso davanti,
  ma non ferma una copia con un altro nome o uno script che fa la stessa cosa.

I bot possono proporti una regola. Decidi tu.

**Consensi salvati** elenca gli stessi permessi di **Da approvare**, ognuno con **Revoca**.
Il consenso per un comando sul Mac vale nelle [routine](/it/guides/automations/) solo se l'hai
scelto.

## La Cassaforte

La **Cassaforte** conserva i login dei siti, anche con la chiave dei codici temporanei, i segreti
come le chiavi API, e i contatti. I valori sono cifrati sul tuo Mac, con una chiave protetta dal
Portachiavi. Non si possono rileggere, solo sostituire.

I bot vedono i **nomi** di login e segreti, mai i valori, e chiedono il tuo consenso per usarli.
Homun inserisce il valore all'ultimo momento e lo toglie da ogni risultato. I contatti sono visibili
ai bot, perché servono a scrivere le bozze. Quando un bot ti iscrive a un sito, la password viene
generata e salvata nella Cassaforte. Se cambi un login o un contatto, i bot tornano a chiedere anche
dove avevi scelto sempre.

**Protezione delle chat**, nella stessa sezione, cifra i messaggi delle tue chat e delle squadre. È
facoltativa. Conserva la chiave di recupero in un posto separato: se perdi sia la chiave sia
l'accesso al dispositivo, perdi le chat. Allegati, documenti, memoria, registri e copie precedenti
possono restare in chiaro.

## I tuoi dati

Bot, chat, memoria, routine e Libreria stanno sul tuo computer. Cosa arriva a un servizio online
dipende dalle tue scelte:

- il [modello](/it/guides/models/) che scegli: con un modello sul tuo Mac o sulla tua rete, le
  conversazioni restano lì;
- i [plugin](/it/guides/connectors/) che colleghi: ogni scheda dice se parla direttamente con il
  servizio o passa dai server di Composio;
- le ricerche web: i bot usano servizi di ricerca gratuiti quando non ce n'è uno con chiave. Puoi
  spegnerli in **Impostazioni › Generali › Ricerca web**;
- i siti che un bot apre, che vedono la sua visita.

Puoi portare tutto con te: vedi [La tua copia](/it/guides/your-copy/).

Homun 0.3 è open source con [licenza Apache-2.0](/it/license/), quindi puoi leggere come funziona
tutto questo.

## Analisi del sito

Questo sito usa Umami Cloud per misurare visualizzazioni di pagina aggregate e alcune interazioni
selezionate, come i tentativi di download, i link in uscita verso GitHub e la partecipazione alla
roadmap. Le analisi del sito non ricevono dati dall'app Homun (conversazioni, prompt o file) e Homun
non le usa per identificare i singoli visitatori.

Per informazioni su titolare, fornitore, conservazione e diritti, leggi l'[informativa privacy del sito](/it/privacy/).
