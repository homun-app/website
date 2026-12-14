---
title: What's next
slug: docs/engramma/whats-next
---

Where Engramma goes from here. The full plan, phase by phase, is § 12 of the design document in the repository; the [product page's roadmap](/engramma/#roadmap) keeps the same list current.

**Now — 0.7.7-beta.1, your documents, cited page by page.** PDF, Word, PowerPoint, Excel and web pages become passages you search next to your memory, each with its page, section and box. The app opens the original on the page with the passage lit, and a date or a name read wrong is corrected in place, the original untouched ([your documents](/docs/engramma/documents/)). The sync rules change: update every device together.

**Since 0.7.6-beta.1, running in the background for everyone.** `engramma app` and `engramma self update` now offer the background service to people who upgraded, and remember a no ([`service`](/docs/engramma/cli-reference/#service)). Notes you accept in the app are found by meaning too, a correction that only adds a `[[link]]` is accepted, and on macOS the service gives the model's memory back a minute after its last write.

**Since 0.7.5-beta.1, you decide in the chat, and the app is always there.** An assistant that can ask says “Save this?” right in the chat, and one that can't leaves it in the Queue ([policies](/docs/engramma/policies-and-reviewers/)). `engramma service` keeps the app running in the background, started at login, with no terminal open ([`service`](/docs/engramma/cli-reference/#service)).

**Since 0.7.4-beta.1, a guided first run.** One line installs Engramma and ends in `engramma setup`: your memory, your assistants connected, search by meaning on — and `engramma self uninstall` takes it all away, deleting the memory only on an explicit choice ([install](/docs/engramma/install/)).

**Since 0.7.3-beta.1, Claude Code remembers in Engramma.** `engramma connect` adds two hooks to Claude Code: a fact to keep goes to your memory as a proposal instead of Claude's own file memory, and every session starts with an index of your notes.

**Since 0.7.2-beta.1, Windows inside WSL2.** The Linux binary runs in the Linux that Windows ships: `engramma app` opens in the Windows browser, and `engramma connect` reaches the assistants installed on Windows — [install on Windows](/docs/engramma/install/#windows-inside-wsl2).

**Before it — 0.7.1, the app.** `engramma app` opens your memory in the browser: the notes as a map, search that shows why each note matched, the proposals that wait for your decision, the permissions of each tool. It runs on a local API — HTTP with OpenAPI, on this computer only. It builds on 0.7.0, who may do what: each tool you connect gets its own key and holds only what you grant — which memory, read, propose or write, until when — and a revocation written on one device reaches the others, offline ones included.

**Next.**

- **Scans too** (next): scanned pages and photos of pages read on your computer (OCR), with the uncertain words shown for you to correct; then facts drawn from your documents, each with its citation, decided like every proposal.
- **Signed by each tool and your phone** (planned): every request to the local API carries the key of the tool that sent it, and passkeys sign the permissions; narrowing one needs you present, widening one needs the admin's passkey.
- **Organizations** (planned): shared memory with signed rules — who reads, who proposes, who writes — while personal memory stays yours alone.
- **Protection at rest** (planned): encrypted company memory, keys on lease, device revocation.
- **0.8 — Engramma server**: many spaces in one service, single sign-on, an optional control panel, read audit.
- **0.9 — Cluster**: replicas, placement, backups to object storage.

**More platforms**: native Windows and Intel Macs, when their builds pass every test.

The vision, in three lines: one person's memory on their own devices; spaces shared by role, with rules everyone can verify and no central server required; an optional server, single sign-on and audit, scaling to a cluster.
