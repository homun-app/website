---
title: Modelli
description: Usa un servizio online, un modello sul tuo Mac o sulla tua rete, oppure il modello integrato in Homun che gira tutto sul tuo computer.
---

Ogni bot usa un modello che scegli tu. Puoi mescolarli: un modello online per il bot che scrive i
report, uno locale per il bot che legge la tua posta.

## Da dove vengono i modelli

- **Sul tuo Mac**: [Ollama](https://ollama.com) e [LM Studio](https://lmstudio.ai) vengono trovati
  da soli. Sono gratis, e i dati non escono dal Mac.
- **Sulla tua rete**: un server compatibile OpenAI a un indirizzo tuo.
- **Online, a consumo**: OpenAI, Anthropic, Mistral, OpenRouter, Z.ai, xAI, DeepSeek, Groq, o
  qualsiasi servizio compatibile OpenAI, con la tua chiave API.
- **Integrato**: un modello che gira dentro Homun.

:::caution[Ollama ha anche modelli online]
Alcuni modelli elencati da Ollama girano nel cloud di Ollama e si pagano lì. Homun ti dice quanti
ne hai e li tratta come modelli online: ciò che scrivi a loro esce dal Mac.
:::

## Aggiungere una fonte

Apri **Impostazioni › Modelli** e premi **Aggiungi una fonte**. Inserisci la chiave o l'indirizzo.
Homun la prova e ti dice quanti modelli sono disponibili. La chiave resta nel Portachiavi del Mac.

## Quale modello per quale lavoro

- **Compiti semplici**, come una domanda veloce o un testo breve: vanno bene il modello integrato
  e gli altri modelli locali piccoli.
- **Lavori veri**, come una ricerca su più siti, un documento con numeri precisi o un lavoro con
  molti passaggi: usa un modello online forte. I modelli locali piccoli spesso si fermano a metà
  o sbagliano.

Con un modello online le richieste lunghe diventano [lavori a parte](/it/guides/chat/#i-lavori) e
la chat resta libera. Con uno locale il bot fa una cosa alla volta.

## Il modello integrato

Il modello integrato è **Qwen3.5 4B** (2,7 GB su disco, circa 4,5 GB di memoria, licenza
Apache-2.0). Con meno di 16 GB di memoria sarà lento e potrebbe bloccare il Mac: Homun ti avverte
prima di installarlo. Puoi mettere in pausa il download, riprenderlo, e rimuovere il modello più
avanti.

## Scegliere il modello

- **Modello principale** in **Impostazioni › Modelli** vale per tutti i bot. Aggiungi una
  **riserva**: se il modello non risponde, i bot passano a quella.
- Per dare a un bot un modello diverso, cambialo sotto la casella dei messaggi o nella pagina del
  bot.
- **Per le approvazioni**: il modello che controlla le azioni con **Approva per me**. Senza, le
  azioni dubbie chiedono a te.
- **Per compiti speciali** puoi scegliere un modello a parte per guardare lo schermo.
- **Limiti per modello** decide quanto testo un modello riceve e scrive.

Per il lavoro tra bot, vedi
[Modelli per i lavori di squadra](/it/guides/teams/#modelli-per-i-lavori-di-squadra).

## Costi

Il costo di un lavoro è tra i suoi dettagli, quello di una risposta compare quando ci passi sopra
con il puntatore. **Impostazioni › Uso e costi** mostra
richieste, token e costo per modello, per bot o per origine. Se un modello non ha un prezzo noto il
totale è il minimo, e puoi aggiungere tu il prezzo.
