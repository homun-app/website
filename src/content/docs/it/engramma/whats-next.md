---
title: Prossimi passi
slug: it/docs/engramma/whats-next
---

Engramma è già dentro Homun. Per gli sviluppatori, **Engramma 0.8.0-beta.9** è un'anteprima pubblica: la riga di comando `engramma`, un server MCP che porta la tua memoria in Claude e negli altri client MCP, e un'app che la mostra nel browser. Vedi [l'anteprima per sviluppatori](/engramma/#install).

Con la beta.9 una memoria che dai a un assistente già collegato vale dalla sua richiesta successiva, senza riavvio, come già succedeva quando la toglievi. Dopo l'aggiornamento esegui di nuovo `engramma connect` per gli assistenti già collegati e riavviali un'ultima volta. I due programmi Windows sono firmati.

Dalla beta.8 Engramma funziona [direttamente su Windows](/it/docs/engramma/#installare-su-windows): si installa da PowerShell, resta acceso, si aggiorna e si disinstalla. Un assistente che legge più celle cerca per significato in tutte.

Dalla beta.7 l'app parte dalla ricerca e dal grafo collegato. La ricerca mostra prima i risultati più vicini e tiene gli altri in **Mostra altri risultati**. Gli assistenti ricevono indicazioni più chiare su [quando guardare nella tua memoria](/it/docs/engramma/#chiedere-alla-memoria-in-chat).

Puoi [configurare più assistenti insieme](/it/docs/engramma/#verificare-gli-assistenti), correggere i parametri di avvio e verificare cosa può fare ogni sessione.

Puoi collegare [cartelle di documenti](/it/docs/engramma/documents/#cartelle-di-progetto) a una nota di progetto, cercare in tutte le fonti e aprire il passaggio citato.

Dalla beta.4, due dispositivi aggiornati possono continuare il confronto se dopo due scambi restano differenze tra gli archivi. Con un dispositivo precedente resta il limite di due scambi. Per archivi grandi possono servire più sincronizzazioni.

**Disponibile**
- Dentro Homun: note leggibili con fonti, date e quarantena, sul tuo computer.
- Anteprima per sviluppatori: la CLI, il server MCP e l'app, su macOS (Apple Silicon), Linux (x86_64, arm64) e Windows (x86_64, oppure dentro WSL2).
- Sincronizzazione cifrata: la stessa memoria sui tuoi dispositivi, cifrata da un capo all'altro; un relay può inoltrarla ma non leggerla, e puoi usarne uno tuo o nessuno.
- Chi può fare che cosa: ogni strumento collegato ha una sua chiave e può solo ciò che gli concedi — quale memoria, leggere, proporre o scrivere, fino a quando. Una revoca scritta su un dispositivo arriva anche agli altri, pure a quelli rimasti offline.
- Windows, dentro WSL2: il binario Linux gira nel Linux che Windows include; `engramma app` si apre nel browser di Windows e `engramma connect` collega anche gli assistenti installati su Windows (Claude Desktop, Cursor, VS Code, ChatGPT, Gemini CLI).
- Claude Code ricorda in Engramma: `engramma connect` può aggiungere due hook se li abiliti con `--hooks` a Claude Code, così un fatto da tenere arriva alla tua memoria come proposta invece che nella memoria a file di Claude, e ogni sessione parte con un indice delle tue note.
- L'app e l'API locale: `engramma app` apre nel browser la mappa della memoria, la ricerca, le decisioni da prendere e i permessi; tutto passa da un server sul tuo computer, in HTTP, raggiungibile solo da lì.
- Il primo avvio guidato: una riga installa Engramma e finisce in `engramma setup`, che crea la memoria, collega gli assistenti e scarica il modello di ricerca; `engramma self uninstall` toglie tutto.
- Decidi in chat, e l'app è sempre lì: se permetti le proposte, un assistente che può chiedere ti domanda «Lo salvo?» direttamente in chat, uno che non può lascia la proposta nella Coda. `engramma service` tiene l'app accesa in background, avviata al login, senza un terminale aperto.
- [Documenti e fatture](/it/docs/engramma/documents/). Rielabora un PDF già salvato, confronta le righe con l’originale e correggi testo e celle della pagina insieme.
- In background per tutti: `engramma app` e `engramma self update` propongono il servizio anche a chi ha aggiornato, e si ricordano un no. Le note accettate nell'app si trovano anche per significato, una correzione che aggiunge solo un `[[collegamento]]` viene accettata, e su macOS il servizio restituisce la memoria del modello un minuto dopo l'ultima scrittura.

**Dopo**
- Estrarre dai documenti fatti con citazioni.
- Altre piattaforme: i Mac Intel, quando la loro build passa tutti i test.
- Le firme di ogni strumento e del telefono: ogni richiesta all'API locale porta la chiave dello strumento che la manda, e le passkey firmano i permessi; per restringerli serve la tua presenza, per allargarli la passkey dell'amministratore.
- Organizzazioni: una memoria condivisa per il team, con regole firmate su chi può leggere, proporre e scrivere; la memoria personale resta solo tua.
- Protezione a riposo: memoria aziendale cifrata, chiavi in affitto e revoca dei dispositivi.

**Più avanti**
- Server Engramma: molti spazi di memoria in un servizio, accesso unico (SSO) e una console di amministrazione facoltativa.
- Cluster: la memoria distribuita su più macchine, con repliche e backup.

La Roadmap è in inglese: [What's next](/docs/engramma/whats-next/).
