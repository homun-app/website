---
title: I tuoi documenti
slug: it/docs/engramma/documents
---

Engramma cerca tra PDF, Word (`.docx`), Excel (`.xlsx`), PowerPoint (`.pptx`), HTML, testo, Markdown e CSV. Per TXT, Markdown e CSV usa UTF-8. Le citazioni indicano la riga iniziale per testo e Markdown e il numero di record per i CSV. Nell’app apri **Documenti** dal menu **•••**. Per aggiungere un file trascinalo lì. Per salvare una pagina web incolla il suo indirizzo.

## Riconoscere una scansione

Nell’app apri **Gestione → Come sta la memoria → OCR locale** e controlla risorse e componenti. Su Windows le scansioni non vengono ancora lette. Fast nel browser include italiano e inglese. Latin richiede modelli separati e `pdftoppm` di Poppler. Il visualizzatore segnala anche le pagine con il solo piè di pagina digitale. Controlla ogni proposta accanto al PDF.

Con i componenti OCR locali installati, seleziona una tabella nella scansione e avvia il riconoscimento. Confronta la bozza con il PDF, controlla importi mancanti e righe unite e conferma il testo da indicizzare.

## Accesso degli assistenti

Un nuovo collegamento legge solo la cella predefinita. Con MCP locale puoi cercare nelle celle autorizzate di note e documenti, elencare i documenti senza parole chiave e scegliere una cartella tramite il suo identificativo. Assegna nomi distinti alle cartelle omonime per riconoscerle senza mostrare percorsi privati.

Per consentire a un assistente abbinato di importare tutti i formati, apri **Permessi** dal menu **•••**, poi **Configura profilo → Personalizza per cella**. Sulla cella documentale scegli **Leggi e aggiungi tutti i formati supportati da una sorgente autorizzata** (`importdocs`). Autorizza anche la cartella per l’identificativo MCP dell’assistente. Avvia la sessione stdio con `--import-source` e il codice della sorgente. Il profilo `importpdf` resta limitato ai PDF.

## Cartelle di progetto

1. In **Documenti → Aggiungi cartella** scegli **Solo PDF** o **Tutti i formati supportati**. Verifica i file direttamente nella cartella. Puoi importarli una volta sola o mantenere il collegamento e scegliere **Aggiorna** quando serve.
2. Sulla riga della cartella scegli **Progetti** e seleziona la nota. Dalla nota apri **Fonti del progetto**, cerca in tutte le cartelle e apri il passaggio trovato. Il collegamento lascia invariati i permessi.
3. Se due cartelle contengono lo stesso PDF e ne scolleghi una, resta un’origine collegata. Se scolleghi entrambe, gli aggiornamenti si fermano. La copia conservata resta accessibile a chi può leggere la cella. Usa celle diverse per separare i lettori.

Le autorizzazioni precedenti restano limitate ai PDF. Per estenderle, scollega la cartella, verifica di nuovo i file selezionando tutti i formati e ricollegala al progetto.

## Ritrovare un documento

Prova a cercare nella memoria una frase della fattura, per esempio “Analisi iniziale”. Apri la citazione per vedere il passaggio sulla pagina originale. I documenti hanno uno spazio dedicato, di norma `docs`. Nel grafo compaiono separati dalle note.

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
