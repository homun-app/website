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

## Aggiornare un archivio v1

Se una versione precedente mostra `legacy or invalid registry`, lascia intatto `grants.db`. La migrazione guidata richiede un registro v1 integro su un solo computer fidato. Provala prima con dati sintetici.

1. Ferma assistenti, hook, servizi, riavvii automatici e replica. Conserva una copia protetta separata.
2. Installa la 0.8.0-beta.5 senza setup con [l’installer della versione](/docs/engramma/install/). Da una cartella esterna alla memoria esegui `engramma app` nel terminale.
3. Controlla percorso, dimensione e numero di celle. Invio annulla. **Con `y` autorizzi il ritiro permanente della v1** dopo la verifica della copia di sicurezza. La nuova memoria si apre allo stesso percorso.

Nella cartella adiacente `.engramma-upgrade-…` trovi la copia verificata `backup` e, a operazione conclusa, la memoria ritirata `previous`. **Proteggile entrambe. Contengono chiavi e impostazioni in chiaro.** Nella memoria attiva passano solo le celle, gli originali referenziati e il registro dei permessi con gli accessi sospesi. Rivedi i permessi e riconfigura connessioni, impostazioni e replica. Il servizio rimane fermo.

Anche `engramma self update` della beta.5 propone la migrazione prima di cercare aggiornamenti. Il solo controllo la salta. Se l’attivazione si interrompe dopo il ritiro, tieni fermi i servizi e usa `recover-archive` con il backup verificato e un percorso nuovo. Non rimuovere i file di blocco.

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
