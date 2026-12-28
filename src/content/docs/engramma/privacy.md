---
title: Privacy
slug: docs/engramma/privacy
---

What leaves your computer, and what never does. Each statement below was verified on the engine's code.

## What stays

- **The memory**: one SQLite file per cell, on your disk. Plain Markdown notes you can read, edit and export. No server, no account, no cloud.
- **The search**: BM25, the embedding model and the graph walk all run inside the engine, in process. The vector model is IBM Granite Embedding Multilingual R2, Apache-2.0, executed by `tract` in pure Rust.
- **The log**: hash-chained, local. `verify` replays it without touching the network.

## What goes out

**The models you ask for, once each.** `engramma setup`, `engramma model pull` and the app under **Manage → Memory health** download a search model from Hugging Face: about 420 MB for the default one. It comes from a pinned revision, and each file's sha256 is verified before it is put in place. Without a model, search runs on words and graph.

**The parts that read scans, if you install them.** Recognition runs on your computer. Its components are downloaded once, at fixed versions and with their sha256 checked, from jsDelivr and GitHub. The optional ones come from ModelScope and Hugging Face.

**The web pages you add.** `engramma docs add https://…`, or an address pasted in the app, fetches that page from its site and keeps the copy.

**One request a day: the update check.** On a terminal, at most once every 24 hours, an interactive command leaves behind a single `GET` to the releases API of GitHub — no data of yours, nothing about your notes, devices or clients — and the next command says if a newer version is out. Never in `engramma mcp` (stdio or HTTP), never with `--json`, never in `sync serve`. `ENGRAMMA_NO_UPDATE_CHECK=1`, or `"update_check": false` in `<root>/config.json`, turns it off. `engramma self update --check` asks once, when you run it, and `engramma self update` downloads the new release from GitHub.

Nothing else, in this version, on any code path: no telemetry, no analytics, no crash reports.

If you configure them — and only then:

- **A remote embedder** (Ollama, or any OpenAI-compatible endpoint), if you write it into `<root>/config.json`. The engine never calls one unless you did.
- **The sync's relay**, if you share cells between devices: it forwards sealed envelopes through QUIC and cannot read them. The public relay of n0 by default, your own with `--relay`, none with `--no-relay`. The blind mailbox holds sealed envelopes and no keys.
- **The HTTP server's tunnel**, if you serve MCP to remote clients: it terminates TLS. With Tailscale Funnel the TLS ends on your computer; with Cloudflare Tunnel or ngrok the tunnel provider sees the tool responses — the text of the notes that were searched. The server itself listens on loopback only, and no token exists until you approve the connection on that computer. When a client identifies itself with a web address, the server reads that public page to check it.

## Who reads, over MCP

Whatever a connected client reads, its provider sees: the tool responses are text. Cells you did not name are not exposed; a grant's cells and scopes only narrow what the process offers. Reads leave no trace in the log — only changes are signed.

## Forgetting

`engramma purge <id> --reason "why"` is the right to be forgotten: the note, its versions, its edges, its vectors, its FTS row, the entities left orphaned, and the **payloads of its operations**. `secure_delete` zeroes the freed pages, the FTS optimize merges the segments (the stems leave the index too), a `VACUUM` rebuilds the file. If the WAL or a markdown view still holds bytes, the answer says so (`pending`) and names what to reach — the purge does not lie. Exports made before the purge are outside the engine's control.

The declared boundary, said plainly: **whoever has your shell is you.** An agent with access to your machine can run the CLI. The queue, the per-cell policy and the revert are the defenses that hold inside that boundary; pretending otherwise is not.
