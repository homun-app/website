---
title: Architettura
description: I pezzi di Homun 0.3 e come stanno insieme.
---

Homun 0.3 è un'app desktop. Tutto ciò che tiene in vita i tuoi bot sta sul tuo computer. Alcune
cose vanno in rete da sole, come il controllo degli aggiornamenti e la ricerca web gratuita che usa
un bot. Il resto dipende dalle tue scelte.

## I pezzi

| Pezzo | Cosa fa |
| --- | --- |
| **L'app** | La finestra che usi: chat, squadre, pagina Plugin, impostazioni. |
| **Il processo in background** | Un secondo processo dello stesso eseguibile, il daemon, tiene in vita bot, routine e squadre quando la finestra è chiusa. Uscire da Homun lo ferma. Mentre l'app è aperta, Homun sta nella barra dei menu. |
| **Il ciclo dell'agente** | Per ogni richiesta: il modello risponde, chiede strumenti, ogni chiamata passa dalle approvazioni, i risultati tornano al modello, fino a lavoro finito. |
| **La trascrizione** | Ogni chat è una sequenza di eventi (messaggi, chiamate agli strumenti, risultati, approvazioni) salvata in un database SQLite locale. |
| **Il computer dei bot** | Un solo box contenuto condiviso da tutti i bot, fatto girare da Apple container o Docker, con browser, terminale e file. Ogni bot ha dentro la sua cartella home. |
| **Plugin** | Collegamenti diretti, server nel computer isolato, Composio e i tuoi server MCP, offerti ai bot come strumenti. |
| **Memoria** | [Engramma](/it/docs/engramma/), un motore locale scritto in Rust, con note, fonti, storia e quarantena. |
| **La Cassaforte** | Segreti e login cifrati. La chiave è protetta dal portachiavi di sistema. |
| **Modelli** | Servizi online, server locali e modello integrato, dietro un'unica interfaccia. |
| **Aggiornamenti** | Release firmate da GitHub, con le note mostrate prima dell'installazione. |

## Dove gira cosa

- **Sul tuo computer**: l'app, il processo in background, le trascrizioni, la memoria, la
  Cassaforte, la Libreria, il box dei bot, e il modello integrato se lo installi.
- **Su servizi esterni**: i modelli online e i plugin che scegli, i servizi gratuiti di ricerca web
  quando un bot cerca, GitHub per aggiornamenti, skill e plugin, e i download che avvii tu, come il
  computer dei bot e il modello integrato.

## Codice sorgente

Homun è open source con [licenza GNU AGPL, versione 3 o successive](/it/license/). Il codice è su
[GitHub](https://github.com/homun-app).
