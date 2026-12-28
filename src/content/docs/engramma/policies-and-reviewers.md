---
title: Policies and reviewers
slug: docs/engramma/policies-and-reviewers
---

Who may propose, and how far the machine may go. The policy is per cell, it is an operation in the log (so history says who allowed what, and when), and **only you change it**: with `engramma policy set`, or in the app under **Manage → Preferences**. No MCP tool changes it.

```console
$ engramma policy show
write: off
min_confidence: 0.8
kinds: all
allow_supersede: none
max_auto_per_hour: 20
```

## `write`

- `off` — a cell nobody has opened stays closed, on every surface: proposals are refused even if the server was started with `--write`.
- `propose` — everything lands in the queue.
- `confirm` — what `engramma setup --propose` and `engramma connect --propose` open a new memory with. A memory that already exists keeps its policy. An assistant that supports MCP forms (elicitation) asks you “Save this?” in the chat — Claude Code and Cursor do; one that doesn't, such as Claude Desktop, leaves the proposal in the app, under **Manage → To do**, as `propose` would. Closing the form without an answer leaves it waiting there too.
- `auto` — a reviewer you configured decides.

```console
$ engramma policy set write=propose
policy updated
```

## The reviewer, and its limits

Reviewers live in `reviewers.yaml` in the data root: the file contains the **name of the environment variable** holding the key, never the key. Two kinds: `command` (an external program, fixed argv, no shell) and `openai` (any `/v1/chat/completions` endpoint with JSON-schema output — OpenAI, llama-server, Ollama). Every answer must be `{decision: accept|reject|escalate, reason, confidence}`; anything else is `escalate` — fail towards the human. A transport failure marks the review failed, retryable with `engramma proposals review`.

`auto` runs inside limits you set:

- `reviewer` — which reviewer, by name.
- `min_confidence` — below it (default 0.8), the decision goes to you.
- `kinds` — the note types the reviewer may accept.
- `allow_supersede` — `none` (default), `inferred`, `any`.
- `max_auto_per_hour` — the breaker, 20 by default: past the cap, every proposal goes to you.

Never automatic, whatever the policy: `confidence: external` proposals, and proposals on purged or tombstoned notes.

```console
$ engramma policy set write=auto reviewer=local min_confidence=0.8 kinds=fact,preference max_auto_per_hour=10
policy updated
$ engramma policy show
write: auto
reviewer: local
min_confidence: 0.8
kinds: fact,preference
allow_supersede: none
max_auto_per_hour: 10
```

## Decisions, and how to undo them

`engramma decisions` is the registry: who, when, what, why.

```console
$ engramma proposals accept YN8GDSXB
accepted: 01M9FVQ8HC49TKJF0NYN8GDSXB
embedded: 2 (pending: 0)
$ engramma decisions
9X7WE9JC  accept  user@cli  2026-12-10T11:34:22Z
      proposal YN8GDSXB
      why: accepted from the CLI
```

`revert` is the git revert of that registry — a **new** operation, history is never rewritten:

```console
$ engramma revert --by user --dry-run
would revert 1 decisions:
  conflicts: 0 (left alone)
  purged: 0 (reverted in the registry, the content does not come back)
$ engramma revert --by user --yes
would revert 1 decisions:
  ...
reverted 1, conflicts 0, purged 0
```

The bulk form takes `--by` (an exact actor or a prefix, e.g. `reviewer:`) narrowed by `--since`/`--until`, with the preview first — `--dry-run` shows what would happen, and writes nothing. In the app, **Decided** under **Manage → To do** shows the same registry and cancels one decision or many.

Decisions are signed by who decides, never by who proposed: `--by mcp:…` is a usage error, and `--proposed-by mcp:claude-code` selects the decisions taken on what that assistant proposed. A single decision goes back the same way, by id, and the proposal returns to the queue. Purged content does not come back.

A revert is refused while a later correction stands on it. Two corrections in a row — one closes the note, the next closes the note the first made current — and the first cannot go back before the second: the revert names the correction to revert first.

```console
$ engramma revert 01M9FVQD60Y3NECJWYB2DHQQY2 --dry-run
would not revert: 01M9FVQDWVK2X4FENNQRFSF2GG corrects this note: revert that correction first
$ engramma revert 01M9FVQD60Y3NECJWYB2DHQQY2 --yes
engramma: conflict: 01M9FVQDWVK2X4FENNQRFSF2GG corrects this note: revert that correction first
```

Once the later correction is reverted, the first one goes back too:

```console
$ engramma revert 01M9FVQE7X890JF29RWZ8WPZQA --yes
reverted: the proposal goes back to the queue: QRFSF2GG
$ engramma revert 01M9FVQD60Y3NECJWYB2DHQQY2 --yes
reverted: the proposal goes back to the queue: 588JMYF1
```
