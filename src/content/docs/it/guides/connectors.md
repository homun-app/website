---
title: Plugin
description: Collega Gmail, Trello, Slack e altre mille app, o qualsiasi server MCP, e decidi cosa possono farci i bot.
---

Apri **Plugin** dalla barra laterale: connettori e skill stanno lì. Colleghi un servizio una
volta, poi scegli quali bot lo usano.

## Collegare un servizio

Trovalo nell'elenco e premi **Connetti**. Per ogni servizio Homun preferisce la strada più
diretta, in questo ordine:

1. **Il server del fornitore** (MCP diretto): Homun parla con il servizio dal tuo computer, senza
   intermediari. Notion, Linear, Cloudflare, Sentry e Stripe funzionano così.
2. **Nel computer isolato**: un server verificato che gira nel
   [computer dei bot](/it/guides/local-computer/).
3. **Tramite Composio**, solo per i servizi che non hanno nessuna delle due. Login e azioni
   passano dai server di Composio, non restano solo sul tuo Mac. Entri con un account Composio,
   che ha un piano gratuito, senza chiavi da creare.

La scheda di ogni plugin dice dove vanno i suoi dati. Se un collegamento smette di funzionare, la
scheda dice perché e come si risolve.

## Più account

Puoi collegare più account della stessa app, per esempio la Gmail del lavoro e quella personale.
Ognuno ha il suo nome, e i bot sanno quale stanno usando. Le card di bozza mostrano l'account da
cui partirà il messaggio.

## Cosa possono fare i bot con un plugin

Nella scheda del plugin, sotto **Autorizzazioni**, ci sono tre gruppi: **Sola lettura**,
**Scrittura** e **Altro**. Per ognuno scegli **Sempre**, **Chiedi** o **Blocca**. La scelta vale
per tutti i bot che usano il plugin.

Due protezioni restano qualunque cosa tu scelga. I messaggi ad altre persone diventano
[bozze](/it/guides/chat/#le-bozze). E dopo che un bot ha letto contenuti da fuori, come una pagina
web o un'e-mail, le azioni di scrittura tornano a chiedere anche se le avevi consentite.

## Server MCP

Da **Aggiungi** puoi inserire un server tuo: un comando locale o un indirizzo. Le chiavi si
salvano cifrate, e puoi provare la connessione. Puoi anche cercare nel registro MCP pubblico, o
usare **Importa da altre app** per portare dentro i server che usi già in Claude Code, Claude
Desktop, Codex, Cursor, Gemini CLI, VS Code, Windsurf o ZCode.

**API di lettura** ti fa caricare un file OpenAPI o GraphQL locale e attivare singole operazioni
di lettura. L'anteprima non contatta il servizio, e ogni richiesta chiede la tua approvazione.

## Nessun collegamento? Il browser

Quando un sito non ha un plugin, il bot può aprire il browser sul
[computer dei bot](/it/guides/local-computer/) e fare il lavoro lì.
