---
title: "Collega gli agenti"
description: "Che cosa puoi fare dal telefono con ogni agente, e come collegarlo."
slug: it/docs/totum/agents
---

Totum trova gli agenti che hai già sul Mac. In **Agenti** scegli **Collega…** accanto a uno. Se ne manca uno, installalo e scegli **Cerca di nuovo**.

Ogni agente continua a usare il tuo account presso il suo fornitore.

| Agente | Seguire | Permessi | Domande | Scrivere | Avviare |
| --- | --- | --- | --- | --- | --- |
| Claude Code | Sì | Sì | Sì | No | No |
| Codex | Sì | Sì | Sì | Sì | Sì |
| OpenCode | Sì | Sì | Sì | Sì | Sì |
| ZCode | Sì | Sì | Chat sue | Chat sue | Sì |
| Qoder CLI | Sì | Sì | No | Sì | Sì |
| Gemini CLI | Sì | Sì | No | Sì | Sì |
| Goose | Sì | Sì | No | Sì | Sì |
| Factory Droid | Sì | No | No | No | No |
| Hermes Agent | Sì | No | No | No | No |

**Chat sue** vuol dire le chat che hai avviato dal telefono. Per avviare lavori, al telefono serve anche [quel permesso](/it/docs/totum/pair/#che-cosa-può-fare-il-telefono).

## Claude Code

Totum aggiunge il suo plugin a Claude Code. Dal telefono leggi le conversazioni, approvi o rifiuti i permessi e rispondi alle domande di Claude. Per avviare una chat o scrivere un messaggio nuovo si usa il computer.

Le sessioni che erano già aperte compaiono dopo che le riavvii.

## Codex

Totum usa il Codex dell'app ChatGPT, quindi serve quell'app. Vedi le tue chat di Codex, le continui e ne avvii di nuove.

Se una chat è aperta nell'app ChatGPT, il tuo messaggio entra lì nella coda di Codex, e ai suoi permessi rispondi nell'app.

## OpenCode

Serve la versione 2 o successiva. Totum aggiunge il suo plugin, e dal telefono puoi fare tutto ciò che vedi nella tabella, o fermare l'agente.

## ZCode

Totum aggiunge il suo plugin a ZCode. Nelle chat aperte in ZCode approvi i permessi dal telefono, e alle domande rispondi in ZCode.

Se una chat era già aperta, chiudi ZCode e riaprilo per vederne le domande e l'ultimo messaggio.

## Gemini CLI

Fai l'accesso una volta dal terminale. Totum segue le chat che avvia lui, non quelle che avevi aperto prima nel terminale.

## Goose

Totum usa il fornitore che hai già impostato in Goose. macOS può chiederti l'accesso al Portachiavi: scegli **Consenti sempre** se non vuoi che lo chieda ogni volta.

Se le regole di Goose permettono sempre alcuni strumenti senza chiedere, Totum ne mostra soltanto lo stato.

## Qoder CLI

Prima esegui `qodercli login` nel terminale.

## Factory Droid e Hermes Agent

Vedi le sessioni e il loro stato. Totum non manda comandi, perché non abbiamo potuto verificare che chiedano sempre prima di agire.

## Scollegare un agente

In **Agenti** scegli **Scollega**. Totum toglie ciò che aveva aggiunto.
