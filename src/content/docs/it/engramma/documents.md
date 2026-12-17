---
title: I tuoi documenti
slug: it/docs/engramma/documents
---

Apri **Documenti** e trascina un PDF, un file Word, PowerPoint o Excel. Per salvare una pagina web incolla il suo indirizzo. Engramma conserva l’originale e divide il testo in passaggi ricercabili.

## Riconoscere una scansione

In Impostazioni controlla le risorse e i componenti locali. Fast nel browser include italiano e inglese. Latin richiede modelli separati e `pdftoppm` di Poppler. Il visualizzatore segnala anche le pagine con il solo piè di pagina digitale. Controlla ogni proposta accanto al PDF.

Con i componenti OCR locali installati, seleziona una tabella nella scansione e avvia il riconoscimento. Confronta la bozza con il PDF, controlla importi mancanti e righe unite e conferma il testo da indicizzare.

## Accesso degli assistenti

Un nuovo collegamento legge solo la cella predefinita. Via stdio puoi cercare insieme nelle celle autorizzate di note e documenti. Il profilo locale di prova per i PDF richiede una cartella approvata e il permesso separato `importpdf`. Lo stesso documento può avere più origini. Revocare la cartella lascia la copia salvata soggetta ai permessi della memoria.

## Ritrovare un documento

Prova a cercare nella memoria una frase della fattura, per esempio “Analisi iniziale”. I risultati dei documenti sono raggruppati per file. Apri la citazione per vedere il passaggio sulla pagina originale. I documenti hanno uno spazio dedicato, di norma `docs`, e non compaiono nella mappa delle note.

## Rielaborare un PDF già importato

Se hai importato la fattura prima della 0.7.7-beta.4, aprila e scegli **Rielabora**. Engramma ricostruisce l’indice dall’originale salvato. Per le pagine web usa la copia locale anche senza connessione.

Il titolo e l’identificativo del documento restano gli stessi. I collegamenti ai singoli passaggi possono cambiare. Se hai già corretto il testo a mano, Engramma blocca la rielaborazione per proteggere le modifiche.

## Controllare le righe di una fattura

In **Anteprima** confronta la tabella con il PDF. Engramma riconosce colonne allineate con intestazioni italiane o inglesi. In questa fattura di esempio solo la prima voce ha uno sconto. Controlla che le due celle sotto il 10% siano vuote e che gli importi corrispondano all’originale.

![Fattura e tabella estratta con lo sconto solo sulla prima riga](/engramma/invoice-it.webp)

Usa la ricerca nel documento per trovare un campo. Per leggere le cifre più piccole, aumenta lo zoom oltre il 100% e trascina il PDF.

## Correggere la pagina

1. Scegli **Modifica pagina** e correggi il testo e le celle della tabella. Se un passaggio si estende su più pagine, correggilo singolarmente in **Passaggi**.
2. Premi **Salva pagina**. Engramma aggiorna il testo ricercabile e conserva la cronologia dei passaggi. Il PDF originale resta intatto.
3. Cerca una delle parole corrette per ritrovare la pagina.

![Modifica del testo e delle celle della fattura nella stessa schermata](/engramma/invoice-it-edit.webp)

Consulta la [guida completa in inglese](/docs/engramma/documents/) per i comandi da terminale, la sincronizzazione e la rimozione dei documenti.
