---
title: Download
description: Scarica Homun per macOS su Apple Silicon, e cosa serve al tuo Mac per usarlo.
---

La [homepage](/#download) offre la versione corrente per il tuo sistema e sceglie
l'installer giusto. Oggi è una **beta per macOS**, su Apple Silicon: è la più
aggiornata e può ancora avere difetti. La precedente 0.3 stabile resta nella
[pagina delle release](https://github.com/homun-app/homun-releases/releases). Se installi
una beta, Homun ti propone anche le successive.

## macOS (Apple Silicon)

Scarica il `.dmg`, aprilo e trascina **Homun** in `Applicazioni`. L'app è firmata e
notarizzata, quindi si apre senza avvisi. Non c'è ancora una versione per i Mac Intel.

Per il [computer dei bot](/it/guides/local-computer/):

- su **macOS 26 o successivo**, Homun prepara Apple container: scarica lo strumento di Apple
  (170 MB, firmato da Apple) e il sistema Linux consigliato da Apple (circa 1 GB), e
  l'installazione di Apple ti chiede la password del Mac;
- sulle versioni precedenti, installa
  [Docker Desktop](https://www.docker.com/products/docker-desktop/) e tienilo aperto.

## Windows e Linux

Non ancora. Homun funziona solo sui Mac con chip Apple. Ogni file pubblicato, installatori della 0.2
compresi, sta nella [pagina delle release](https://github.com/homun-app/homun-releases/releases).

## Requisiti

- Per i lavori veri, un **modello online**. Il modello integrato va bene solo per i compiti
  semplici. Vedi [Quale modello per quale lavoro](/it/guides/models/#quale-modello-per-quale-lavoro).
- Un [modello](/it/guides/models/): una chiave API di un servizio online, un modello sul tuo
  Mac o sulla tua rete, o spazio per quello integrato. Il modello integrato occupa 2,7 GB su
  disco e usa circa 4,5 GB di memoria. Con meno di 16 GB di memoria l'app ti avverte che sarà
  lento e potrebbe bloccare il Mac.
- Circa **19 GB liberi** sul Mac la prima volta che Homun prepara il computer dei bot con Apple
  container. Quasi tutto serve solo durante la preparazione: ne restano occupati circa 6 GB, e
  Homun lascia sempre 5 GB liberi. **Impostazioni › Dati e computer › Spazio su disco** mostra quanto è
  occupato e ti permette di liberarlo.

## Aggiornamenti

Homun controlla se ci sono versioni nuove all'avvio e ogni sei ore. Quando c'è te lo dice e
mostra cosa cambia. Nulla si scarica finché non decidi tu, e puoi riavviare subito o
installare alla chiusura. In **Impostazioni › Generali** trovi **Controlla aggiornamenti** e
**Ricevi le versioni di prova**, che escono prima del rilascio e possono avere difetti.
