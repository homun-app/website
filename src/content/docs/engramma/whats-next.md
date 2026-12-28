---
title: What's next
slug: docs/engramma/whats-next
---

Where Engramma goes from here. The full plan, phase by phase, is § 12 of the design document in the repository; the [Vision page](/vision/) shows where all our products are going.

**Now — 0.8.0-beta.9.** A memory you give an assistant that is already connected is there at its next call, with no restart, as a revocation already was. After the update, run `engramma connect` again for the assistants already connected and restart them one last time. The two Windows programs are signed.

**Since 0.8.0-beta.8**, Engramma runs on [Windows itself](/docs/engramma/install/#windows): it installs from PowerShell, stays on in the background, updates and uninstalls. Scanned documents are not read there yet. An assistant that reads several cells finds by meaning over all of them, on every platform.

**Since 0.8.0-beta.7**, the app is built around search and a linked graph. Search shows the closest results first and keeps the others under **Show other results**: it finds notes and documents, it does not write answers. Assistants get clearer instructions on [when to look in your memory](/docs/engramma/connect/#ask-your-memory-in-a-chat), and results from several cells are ordered by meaning when a local model is ready.

[Set permissions for several assistants](/docs/engramma/connect/#check-assistant-access), for 24 hours or 7 days if you prefer, correct launch settings and check what each session can do.

Link [document folders](/docs/engramma/documents/#project-folders) to a project note, search all its sources and open the cited passage. [Read the migration guide](/docs/engramma/install/#upgrading-a-v1-archive).

When both devices run beta.4 or later, they can keep comparing their archives if differences remain after two exchanges. Older peers keep the two-exchange limit. Large archives may take several sync sessions to catch up.

**Since 0.7.6-beta.1, running in the background for everyone.** `engramma app` and `engramma self update` now offer the background service to people who upgraded, and remember a no ([`service`](/docs/engramma/cli-reference/#service)). Notes you accept in the app are found by meaning too, a correction that only adds a `[[link]]` is accepted, and on macOS the service gives the model's memory back a minute after its last write.

**Since 0.7.5-beta.1, you decide in the chat, and the app is always there.** When you allow proposals, an assistant that can ask says “Save this?” right in the chat, and one that can't leaves it in the Queue ([policies](/docs/engramma/policies-and-reviewers/)). `engramma service` keeps the app running in the background, started at login, with no terminal open ([`service`](/docs/engramma/cli-reference/#service)).

**Since 0.7.4-beta.1, a guided first run.** One line installs Engramma and ends in `engramma setup`: your memory, your assistants connected, search by meaning on — and `engramma self uninstall` takes it all away, deleting the memory only on an explicit choice ([install](/docs/engramma/install/)).

**Claude Code hooks** are optional. [Choose them explicitly](/docs/engramma/connect/).

**Since 0.7.2-beta.1, Windows inside WSL2.** The Linux binary runs in the Linux that Windows ships: `engramma app` opens in the Windows browser, and `engramma connect` reaches the assistants installed on Windows — [install on Windows](/docs/engramma/install/#windows-inside-wsl2).

**Before it — 0.7.1, the app.** `engramma app` opens your memory in the browser: the notes as a map, search that shows why each note matched, the proposals that wait for your decision, the permissions of each tool. It runs on a local API — HTTP with OpenAPI, on this computer only. It builds on 0.7.0, who may do what: each tool you connect gets its own key and holds only what you grant — which memory, read, propose or write, until when — and a revocation written on one device reaches the others, offline ones included.

**Next.**

- Extract facts with citations from documents.
- **Signed by each tool and your phone** (planned): every request to the local API carries the key of the tool that sent it, and passkeys sign the permissions; narrowing one needs you present, widening one needs the admin's passkey.
- **Organizations** (planned): shared memory with signed rules — who reads, who proposes, who writes — while personal memory stays yours alone.
- **Protection at rest** (planned): encrypted company memory, keys on lease, device revocation.
- **Engramma server**: many spaces in one service, single sign-on, an optional control panel, read audit.
- **0.9 — Cluster**: replicas, placement, backups to object storage.

**More platforms**: Intel Macs, when their build passes every test.

The vision, in three lines: one person's memory on their own devices; spaces shared by role, with rules everyone can verify and no central server required; an optional server, single sign-on and audit, scaling to a cluster.
