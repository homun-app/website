---
title: Engramma
slug: it/docs/engramma
---

Engramma è il motore di memoria di Homun. Conserva ciò che un assistente impara in note leggibili, con fonti e date.

Gli sviluppatori possono provarlo oggi con Claude e gli altri client MCP: [l'anteprima per sviluppatori](/engramma/#install).

[Cerca nei documenti e correggi una fattura](/it/docs/engramma/documents/)

[Scopri Engramma](/engramma/)

La documentazione completa di Engramma è in inglese: [Engramma docs](/docs/engramma/).

Su Mac Apple Silicon, dalla versione 0.8.0-beta.2, l’eseguibile è firmato con Developer ID e notarizzato da Apple. Al primo avvio Gatekeeper può richiedere una connessione a internet per verificare la notarizzazione.

## Installare su Windows

Dalla 0.8.0-beta.8 Engramma funziona direttamente su Windows x86_64. In PowerShell, non da amministratore:

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://github.com/homun-app/engramma/releases/download/v0.8.0-beta.9/engramma-cli-installer.ps1 | iex"
```

Poi apri un terminale **nuovo** ed esegui `engramma setup`. Dalla 0.8.0-beta.9 i programmi sono firmati con il certificato Certum del manutentore. SmartScreen può ancora mostrare un avviso su una versione nuova, finché non l’hanno usata abbastanza persone. Il testo dei documenti scansionati non viene ancora letto su Windows. [Guida completa, in inglese](/docs/engramma/install/#windows).

## Verificare gli assistenti

Un assistente può risultare collegato e mostrare `holds nothing`. Engramma lo riconosce, ma non gli hai ancora concesso accesso.

1. In `engramma app` apri **Gestione → Chi può fare cosa**. **Da autorizzare** indica chi è collegato senza permessi di lettura o scrittura.
2. Seleziona gli assistenti, per esempio Claude Code e Claude Desktop. **Configura insieme** raggruppa quelli in attesa di autorizzazione. Per la sola lettura scegli **Consultazione · Leggi** e indica le celle da condividere. I testi letti possono raggiungere il modello remoto dell’assistente.
3. Scegli **Rivedi i permessi**. Controlla ogni assistente prima di confermare. Il profilo sostituisce i permessi nelle celle selezionate e lascia invariate le altre. Per le celle documentali puoi concedere al massimo la lettura. L’importazione richiede un’autorizzazione separata.
4. Se vedi **Avvio da aggiornare**, scegli **Correggi avvio** per quel singolo assistente. Confronta le celle esposte e la modalità di scrittura. Ogni avvio consente le proposte oppure le modifiche dirette. Queste ultime possono cambiare le note senza passare dalle proposte. Le proposte seguono le regole della cella, compresa l’eventuale approvazione automatica.
5. Chiudi il client prima di scegliere **Salva avvio**. Riaprilo, avvia una nuova sessione e scegli **Aggiorna verifica** per vedere quali operazioni sono disponibili.

La correzione aggiorna solo gli argomenti della voce locale di Engramma verificata per lo stesso eseguibile e archivio. I permessi restano invariati. Accanto al file trovi una copia privata dell’originale. Per ripristinarla chiudi il client e controlla prima eventuali modifiche successive. Se il file cambia durante la verifica, rivedi il confronto. Le identità condivise e gli avvii dedicati all’importazione richiedono un controllo separato.

**I permessi valgono dalla richiesta successiva.** Dalla 0.8.0-beta.9 una memoria che dai a un assistente già collegato è disponibile subito, senza riavvio. Se la togli, smette di leggerla con la stessa rapidità. Quello che ha già letto resta in quella conversazione. Se avevi collegato l’assistente prima della beta.9, esegui di nuovo `engramma connect` e riavvialo un’ultima volta.

## Chiedere alla memoria in chat

Apri una chat nuova in un assistente collegato e fai una domanda normale, per esempio «dove trovo la chiave di riserva?». Dalla 0.8.0-beta.7 Engramma indica agli assistenti di guardare nella memoria prima di rispondere su qualcosa che potresti aver salvato, di cercare con la domanda intera e di dire quando la risposta non c'è. Se cercare o no lo decide comunque il modello dell'assistente: se non lo fa, chiedigli di controllare la memoria di Engramma.

La ricerca nell'app serve a trovare e correggere note e documenti: mostra i risultati più vicini e non scrive risposte.

## Aggiornare un archivio v1

Se una versione precedente mostra `legacy or invalid registry`, lascia intatto `grants.db`. La migrazione guidata richiede un registro v1 integro su un solo computer fidato. Provala prima con dati sintetici.

1. Ferma assistenti, hook, servizi, riavvii automatici e replica. Conserva una copia protetta separata.
2. Installa la 0.8.0-beta.9 senza setup con [l’installer della versione](/docs/engramma/install/). Da una cartella esterna alla memoria esegui `engramma app` nel terminale.
3. Controlla percorso, dimensione e numero di celle. Invio annulla. **Con `y` autorizzi il ritiro permanente della v1** dopo la verifica della copia di sicurezza. La nuova memoria si apre allo stesso percorso.

Nella cartella adiacente `.engramma-upgrade-…` trovi la copia verificata `backup` e, a operazione conclusa, la memoria ritirata `previous`. **Proteggile entrambe. Contengono chiavi e impostazioni in chiaro.** Nella memoria attiva passano solo le celle, gli originali referenziati e il registro dei permessi con gli accessi sospesi. Rivedi i permessi e riconfigura connessioni, impostazioni e replica. Il servizio rimane fermo.

Anche `engramma self update` propone la migrazione prima di cercare aggiornamenti. Il solo controllo la salta. Se l’attivazione si interrompe dopo il ritiro, tieni fermi i servizi e usa `recover-archive` con il backup verificato e un percorso nuovo. Non rimuovere i file di blocco.

## Migrazione manuale verso un altro percorso

Sostituisci ./vecchia con la memoria attiva e scegli percorsi liberi per nuova memoria e copia.

### Prima di iniziare
1. Chiudi assistenti, hook, app e servizi. Sospendi riavvii automatici e replica.
2. Esegui i comandi da una directory esterna alla memoria.
3. Scegli due percorsi nuovi e distinti, in directory private esistenti, fuori dalla sorgente.

### 1 · Anteprima
Elenca celle e dimensione della sorgente. Non modifica l'archivio.

```sh
engramma --root ./nuova migrate-archive ./vecchia --backup ./sicurezza
```

### 2 · Applica e ritira
**Questo passaggio ritira definitivamente la sorgente.** Controlla i percorsi e mantieni fermi i processi. Il comando verifica le due copie prima del ritiro.

```sh
engramma --root ./nuova migrate-archive ./vecchia --backup ./sicurezza --apply-and-retire
```

### Cosa fa la procedura
- Verifica spazio, file aperti (tramite `lsof` di sistema) e assenza di scritture pendenti. Rifiuta link, file speciali e percorsi interni non UTF-8.
- Spazio stimato: una copia completa per destinazione più 64 MiB per volume. **Non è riservato.**
- Richiede filesystem locali con blocchi SQLite affidabili.
- La verifica dei processi è puntuale: resta necessario impedire i riavvii durante il passaggio.

### Al termine
- Usa esplicitamente la nuova radice. Rivedi i permessi e configura chiavi nuove.
- Voci dei client e percorsi predefiniti restano invariati. Nessun reindirizzamento o riavvio è automatico.

### Se si interrompe
1. Mantieni fermi i servizi. Una cartella con `.migration-pending` è bloccata: **non rimuovere manualmente** quel file, i file SQLite o le cartelle temporanee.
2. Controlla lo stato:

```sh
engramma --root ./vecchia grants list
```

Come procedere
- **Registro ancora v1** → ripeti la migrazione dalla sorgente con due percorsi nuovi.
- **Sorgente ritirata e destinazione bloccata** → usa `recover-archive` sulla copia verificata, verso un altro percorso nuovo.
- **Stato non chiaro** → conserva tutte le copie e interrompi.

Nessun ripristino automatico delle vecchie autorizzazioni. Non sostituire i file di una memoria aperta.
