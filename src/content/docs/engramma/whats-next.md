---
title: What's next
slug: docs/engramma/whats-next
---

Where Engramma goes from here. The full plan, phase by phase, is § 12 of the design document in the repository; the [product page's roadmap](/engramma/#roadmap) keeps the same list current.

**Now — 0.7.0, who may do what.** The developer preview: public binaries, the installer, [the compatibility promise](/docs/engramma/compatibility/). Each tool you connect gets its own key and holds only what you grant — which memory, read, propose or write, until when — and a revocation written on one device reaches the others, offline ones included. the command line lists and changes the permissions; from MCP a tool can read its own and ask for more, never grant them.

**Next.**

- **Your documents** (planned): PDF, Office files and web pages become sourced notes. Today Engramma reads Markdown only — [import and the vault](/docs/engramma/import-and-the-vault/).
- **0.7.1 — A local API**: a server on your own computer — HTTP with OpenAPI, every request signed by the tool's own key, loopback only.
- **0.7.2 — Signed from your phone**: passkeys sign the permissions; narrowing one needs you present, widening one needs the admin's passkey.
- **Organizations** (planned): shared memory with signed rules — who reads, who proposes, who writes — while personal memory stays yours alone.
- **Protection at rest** (planned): encrypted company memory, keys on lease, device revocation.
- **0.8 — Engramma server**: many spaces in one service, single sign-on, an optional control panel, read audit.
- **0.9 — Cluster**: replicas, placement, backups to object storage.

**More platforms**: Windows and Intel Macs, when their builds pass every test.

The vision, in three lines: one person's memory on their own devices; spaces shared by role, with rules everyone can verify and no central server required; an optional server, single sign-on and audit, scaling to a cluster.
