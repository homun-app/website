---
title: Memoria
description: Cosa ricorda un bot tra una conversazione e l'altra, da dove viene ogni ricordo, e come correggerlo o dimenticarlo.
---

I bot ricordano fatti e regole tra una conversazione e l'altra: che un cliente firma solo
contratti annuali, come ti piacciono i report, chi mettere in copia sulle fatture. La memoria gira
su [Engramma](/it/docs/engramma/), il motore di memoria di Homun, e resta sul tuo computer.

## Com'è fatto un ricordo

Ogni ricordo è una breve nota. Aprila e guarda **Perché lo so?**: vedi se l'hai detto tu, se l'ha
dedotto il bot o se viene da un contenuto esterno, con la data e il collegamento alla
conversazione. Quando qualcosa cambia, il testo precedente resta in **Versioni precedenti**.

I ricordi appartengono a un bot, oppure sono **condivisi** da tutti i bot. Alcuni sono **sempre
presenti**, gli altri vengono **cercati quando servono**.

## Aprire la memoria di un bot

Nelle impostazioni del bot apri **Memoria**. Puoi cercare, scegliere tra le note di questo bot e
quelle condivise, e vedere quali sono **Attive**, **Da confermare** o **Eliminate**.

## Da confermare

Ciò che un bot impara leggendo il web o altri contenuti esterni non entra direttamente nella sua
memoria. Resta in **Da confermare** finché non lo confermi. Una pagina non può piantare un ricordo
da sola.

## Correggere e dimenticare

Puoi modificare un ricordo, o semplicemente correggere il bot in chat: la correzione resta per la
volta dopo. Un ricordo eliminato passa in **Eliminate**, dove puoi ripristinarlo o scegliere
**Dimentica per sempre**. In quel caso il testo sparisce e non si torna indietro.

## Ricerca per significato

Di base la ricerca nella memoria lavora sul testo e sui legami tra le note. Per trovare una nota
anche con parole diverse, scarica il modello della **Ricerca per significato** (circa 400 MB)
dalla pagina Memoria. Puoi toglierlo da **Impostazioni › Dati e computer › Spazio su disco**.

## Le copie prima di un aggiornamento

Quando una versione nuova di Homun aggiorna il formato della memoria, prima ne fa una copia sul tuo
Mac. La pagina Memoria elenca le più recenti. Non si ripristinano da lì, perché una copia vecchia
potrebbe riattivare permessi che hai revocato. Per tenere una copia tua, vedi
[La tua copia](/it/guides/your-copy/).

Approfondisci nelle [docs di Engramma](/it/docs/engramma/how-it-works/).
