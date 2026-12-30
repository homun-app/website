---
title: "Quando qualcosa non va"
description: "I problemi più comuni, e che cosa provare per primo."
slug: it/docs/totum/troubleshooting
---

## Il telefono non raggiunge il Mac

Controlla, in quest'ordine:

1. Il Mac è acceso e sveglio.
2. Totum è aperto: lo vedi nella barra dei menu.
3. Il telefono e il Mac sono sullo stesso Wi-Fi. Le reti per ospiti spesso tengono separati i dispositivi.
4. Nelle impostazioni di Totum sul Mac è acceso **Consenti ai telefoni di collegarsi tramite la rete**.
5. Se usi una VPN solo su uno dei due, spegnila e riprova. Per usare Totum con una VPN, leggi [Fuori casa](/it/docs/totum/away/).

## Il telefono dice che il Mac è andato in stop

Sveglia il Mac. Per evitarlo la prossima volta, leggi [Batteria e Mac sveglio](/it/docs/totum/battery/).

## Il codice per associare non funziona

Dura due minuti: chiedine uno nuovo. Se la fotocamera non lo legge, usa il [codice breve](/it/docs/totum/pair/).

## Una chat non compare

- Claude Code: riavvia la sessione, se era aperta prima di collegare Totum.
- ZCode: chiudilo e riaprilo.
- Gemini CLI e Goose: Totum mostra le chat che ha avviato lui.
- Qualsiasi agente: controlla in **Agenti** che sia collegato.

## Un agente non è nell'elenco

Controlla che sia [uno di quelli che Totum collega](/it/docs/totum/agents/), poi scegli **Cerca di nuovo** in **Agenti**. Se chiede un accesso, fallo prima nell'agente.

## Non riesco ad avviare un lavoro dal telefono

- Al telefono serve il permesso **Consenti anche a questo telefono di avviare nuove sessioni**. Vedi [Associa il telefono](/it/docs/totum/pair/).
- La cartella del progetto deve essere in **Progetti** sul Mac.
- Con Claude Code, Droid e Hermes non si avviano lavori dal telefono.

## Telefono e Mac hanno versioni diverse

Se Totum dice che le versioni non vanno d'accordo, aggiornale tutte e due.

## Chiedere aiuto

Sul Mac apri **Diagnostica** e scegli **Esporta il report…**. Il report non contiene i tuoi messaggi, i percorsi delle cartelle o le tue chiavi. Mandalo a [hello@homun.app](mailto:hello@homun.app) e dicci che cosa stavi facendo.
