---
title: Quickstart
slug: docs/engramma/quickstart
---

Ten minutes, one terminal, real output. Install first ([Install](/docs/engramma/install/)), then give Engramma a place to live:

```console
$ export ENGRAMMA_ROOT=~/engramma-demo
$ engramma init
initialized: <tmp>/root
Next: engramma connect
```

## A first note

A note is a body of Markdown plus a header the command builds for you. Every write states where it comes from (`--source`) and how much to trust it (`--confidence`):

```console
$ printf 'Gaia ha traslocato a [[Milano]] con [[Giulia]] a settembre 2026.\n' > gaia.md
$ engramma add gaia.md --source user --confidence stated --title "Gaia abita a Milano" --tag casa/milano --valid-from 2026-09-01
added: 01MAY6YYB7X7A17GPSWGRRTVBS
```

`[[Milano]]` and `[[Giulia]]` are entities: the graph grows with your notes, and a question that mentions a name reaches notes that never spell it out.

## Search that explains itself

```console
$ engramma search "trasloco di Gaia"
1. [active] Gaia abita a Milano (WGRRTVBS)
   score 1.0000 (raw 0.6500)
   lists: text
   terms: trasloc, gai
   BM25 rank: 1
   support: strong
   graph weight: 0.35 (gap 0.00)
   validity: 2026-09-01 → now
   source: user
```

Every result says which list found it (`lists`), the terms that matched (`terms`), the graph path when the graph carried it, its validity and its source. This search ran on words alone, before any model was configured: [the meaning model](/docs/engramma/how-it-works/) joins once you pull it.

```console
$ engramma model pull granite-embedding-97m-multilingual-r2
downloaded: granite-embedding-97m-multilingual-r2@835ad140 in <tmp>/models
$ engramma model use granite-embedding-97m-multilingual-r2
model granite-embedding-97m-multilingual-r2@835ad140 is building (config in <tmp>/root/config.json): `engramma embed` fills it, the search goes on with the current model
$ engramma embed
embedded: 1 notes
model ready: granite-embedding-97m-multilingual-r2@835ad140
```

Now a question in other words, with no term in common with the note, still finds it:

```console
$ engramma search "where does Gaia live now?"
1. [active] Gaia abita a Milano (WGRRTVBS)
   score 1.0000 (raw 0.6500)
   lists: text, vector
   terms: gai
   BM25 rank: 1
   semantic rank: 1
   cosine: 0.8857
   ...
```

## Verify

The log is the truth; notes, graph and indexes derive from it. Check it any time:

```console
$ engramma verify
log verified: 2 operations, hash chain, reconstruction and FTS index in place
vector coverage: granite-embedding-97m-multilingual-r2@835ad140 [ready] 1/1 notes
```

## The app

To see the memory instead of reading it line by line:

```console
$ engramma app --no-open
app: http://127.0.0.1:56240/enter?token=...
```

Without `--no-open` it opens your browser on that address: a search over notes and documents that shows why each result matched, and a graph of how they are linked. **Manage** holds the proposals that wait for you, what each assistant may do, the state of the memory and your preferences. It serves on `127.0.0.1` only, on any free port, and the token in the address is good for one way in. Ctrl-C stops it. If a server is already running for the same memory, `engramma app` opens that one instead of starting another.

## From here

- [Concepts](/docs/engramma/concepts/) — what a cell is, what a note is made of.
- [Give your memory to Claude](/docs/engramma/connect/) — the MCP server, stdio and HTTP.
- [The CLI reference](/docs/engramma/cli-reference/) — every command and option.
