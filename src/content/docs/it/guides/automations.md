---
title: Routine
description: Lavoro che parte da solo, a un orario o quando succede qualcosa, creato da te o suggerito da Homun.
---

Una **routine** è una richiesta che parte da sola: ogni giorno feriale alle 8:00, il primo del
mese, o quando arriva un'e-mail. Il bot fa il lavoro come se gliel'avessi appena chiesto, e la
chat mostra una piccola riga con il nome della routine.

## Creare una routine

- **Chiedila**: *«Ogni giorno feriale alle 8 smista la posta.»* Il bot ti mostra una sola card
  con nome, orario e richiesta. Consentila: la routine è attiva
  e compare nella scheda **Routine** del bot.
- **Dal pannello del bot**, dalla **Libreria** o da **Impostazioni › Routine**: premi **Nuova routine**.
- **Dalle tue chat**: in **Impostazioni › Routine**, **Suggerisci dalle chat** fa rileggere al
  bot la sua chat con il suo modello e propone le routine. Le controlli una per una prima che
  partano.

Una routine può usare un modello suo, diverso da quello del bot.

## Quando parte

| Avvio | Cosa fa |
| --- | --- |
| **A un orario** | Ogni ora, giorno, giorno feriale, settimana o mese, preciso o entro circa 15 minuti, oppure un'espressione cron. |
| **Arriva un'e-mail** | Per ogni e-mail nuova, o solo per quelle che descrivi, se il collegamento alla posta lo permette. |
| **Calendario** | Un certo tempo prima di un evento. |
| **Cambia un file** | Un file, o tutti i file con un'estensione, in una cartella collegata al bot. |
| **Cambia un prezzo**, **Torna disponibile un articolo** | Da un elenco letto con un connettore. |
| **Un connettore ha novità** | Quando uno strumento di sola lettura di un connettore restituisce qualcosa di nuovo. |
| **Una chiamata web** | Un indirizzo locale con un token, anche con filtri per gli eventi di GitHub. |
| **Quando torno al computer** | Dopo un'assenza lunga. |

Per file, prezzi e novità, il primo controllo registra solo il punto di partenza e non avvia il
lavoro.

## Gestire le routine

![L'elenco delle routine, ciascuna con il suo bot, l'orario e un interruttore](../../../../assets/guide/routines-it.webp)

La **Libreria** e **Impostazioni › Routine** mostrano le routine di tutti i bot, in **Elenco** o in **Calendario**,
con il prossimo avvio, l'ultima riuscita, la pausa e la ripresa. Il pannello di ogni bot mostra
le sue.

Se all'ora prevista il Mac era spento, Homun era chiuso o il bot era occupato, la routine gira una volta sola
appena può e dice che è in ritardo. Se il prossimo orario è vicino, passa a quello. Per una
routine che controlla delle fonti con un connettore, Homun può metterla in pausa dopo 5
chiamate fallite di fila e dirti perché.

## Cosa può fare una routine

Una routine segue le stesse [approvazioni](/it/guides/security/) di una chat, con una
differenza: un consenso dato in chat con **Consenti sempre** non vale da solo per i comandi sul
Mac avviati da una routine. La card ha una scelta a parte, **anche nelle routine**, e
**Impostazioni › Approvazioni › Comandi sul Mac nelle routine** mostra che cosa hai consentito.

Sui siti una routine può usare una casella di ricerca. Gli altri moduli chiedono a te.

## Quando arrivano i risultati

I risultati pronti arrivano subito, con una notifica. **Impostazioni › Generali › Quando
consegnare** fa aspettare i messaggi non urgenti: **Subito**, **Mattina** o **Orario
lavorativo**. Il fuso orario sta nello stesso posto.

## Quando sei via

In **Impostazioni › Dati e computer › Avanzate**:

- **Uno sguardo al rientro**: dopo qualche ora di assenza, il bot guarda cosa è cambiato e te lo
  dice;
- **Pausa delle routine**: dopo alcuni giorni di assenza le routine si fermano, e al tuo ritorno
  il bot ti propone di riattivarle.
