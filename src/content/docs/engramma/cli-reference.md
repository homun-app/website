---
title: CLI reference
slug: docs/engramma/cli-reference
---

Every top-level command of the `engramma` binary, version `0.8.0-beta.9`, with every option its own `--help` prints — captured verbatim from the released binary. The help and the output the CLI prints at run time are both in English.

Global options, accepted by every command before the subcommand: `--root <ROOT>` (data root, default `~/.engramma`, or `$ENGRAMMA_ROOT`; cells live in `<root>/cells/<name>.sqlite`), `--cell <CELL>` (cell to operate on, default `default`, or `docs` for `engramma docs`; names are `[a-z0-9_-]+`), `--json` (stable JSON output), `-h, --help`, `-V, --version`.

Exit codes: `0` success · `2` usage error · `3` note not found · `4` internal error, or a decision the engine refuses (`STALE_TARGET`: the correction of a note that is no longer the current version, or a revert under a later correction) · `5` pending work (a purge that could not finish) · `6` cell schema newer than the binary · `7` another sync service holds the root. Note ids accept a unique prefix or a suffix of at least 4 characters; the short ids the CLI prints are the last 8 of the ULID.

Commands that take a subcommand — `self`, `cell`, `docs`, `proposals`, `conflicts`, `grants`, `policy`, `service`, `model`, `devices`, `sync`, `mailbox`, `vault`, `oauth`, `local-source` — document their subcommands in their own list below. Each of those 67 subcommands also answers `engramma <parent> <sub> --help` with its own help, where its own options are (for example `proposals accept --no-embed`).

## The command list

```text
Personal memory engine: notes, graph, time, search

Usage: engramma [OPTIONS] <COMMAND>

Commands:
  migrate-archive  Migrate a stopped v1 archive to a NEW --root, saving a separate private backup
  recover-archive  Preview or restore a stopped offline backup into a NEW --root
  agent-key        Get a private launch file for an existing local agent (no grants)
  init             Create the data root and the default cell
  setup            Set up Engramma: your memory, your assistants, the search model
  connect          Configure MCP clients. With --yes, name both --client and --cells to authorize a new tool in the free preset. Otherwise review requests in Permissions
  disconnect       Remove a client's entry and revoke what its tool holds (v0.7.0.1)
  self             Update or uninstall engramma itself (v0.7.0.1; uninstall v0.7.4)
  cell             Manage cells
  docs             Add, inspect, and forget documents (PDF, Office, web pages)
  add              Add a note (body from a file or stdin)
  get              Read a note (id or id prefix)
  edit             Edit a note in $EDITOR and apply the difference
  rm               Logical delete (tombstone)
  confirm          Promote a quarantined note to active
  purge            Right to be forgotten: the note, its versions, its edges and the payloads of its operations go, for good (v0.3)
  supersede        Close a note and replace it with a new one from a file
  search           Search notes
  neighbors        Graph neighbours of an entity
  path             Shortest path between two entities
  tags             Tags (with children)
  entities         Entities by prefix
  timeline         Notes about an entity ordered by validity
  history          Versions of a note (v0.5: who proposed, who decided, and why)
  proposals        The proposals queue and its decisions (v0.5)
  conflicts        The conflict copies to resolve (v0.6.4): who lost, when, in quarantine or not — the copy is a note, read it with `get`
  decisions        The decisions registry: who, when, what, why (v0.5)
  revert           Cancel decisions — the git revert of the registry (v0.5)
  grants           The grants: who may do what on which cell — list, concede, restrict, revoke, the tools and the queue of requests (v0.7.0)
  policy           The cell's policy: who may propose, how far the machine may go (v0.5)
  review           The local review page: the queue, the decisions, the notes (127.0.0.1 only, Ctrl-C to stop) (v0.5)
  serve            The local JSON API for the app, on the loopback only (Ctrl-C to stop) (v0.7.1)
  app              The app: reuse a running serve, else start one (v0.7.1)
  service          Manage the background user service for `serve`
  recover          Recover a note trashed by an assistant, using its last active version from history
  restore          Restore a version
  import           Import a folder (Engramma export or `--obsidian` vault)
  export           Export the cell as an Engramma folder
  model            Manage embedding models (list, pull, use)
  embed            Embed pending notes with the configured embedder
  devices          Manage the devices of this data root (v0.6)
  sync             Synchronize this data root's cells (v0.6)
  mailbox          The blind mailbox node (v0.6)
  verify           Verify the log (hash chain + replay)
  repair           Repair what verify found: the phantom notes' content moves to NEW ids, the old (purged) ids are forgotten by the rule
  compact          Compact the log: register a checkpoint (no second copy of the cell) and forget the old payloads
  consolidate      Consolidation candidates: near duplicates and probable contradictions — the engine proposes, the application decides (v0.3)
  vault            The markdown view: two-way sync with a folder of notes (v0.3)
  oauth            The OAuth grants of `mcp --http`: what waits for you, what you approved, and how to cut it off (v0.5.2)
  local-source     Manage local document import permissions and inspect origins (owner only)
  mcp              Start the MCP server (stdio, or HTTP with --http)

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
  -V, --version      Print version
```

## `migrate-archive`

```text
Migrate a stopped v1 archive to a NEW --root, saving a separate private backup

Usage: engramma migrate-archive [OPTIONS] --backup <BACKUP> <SOURCE>

Arguments:
  <SOURCE>

Options:
      --backup <BACKUP>
      --root <ROOT>       Data root (default: ~/.engramma)
      --apply-and-retire  Confirm clients and automatic restarts are stopped. Verify both copies then retire SOURCE
      --cell <CELL>       Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json              Stable JSON output
  -h, --help              Print help
```

## `recover-archive`

```text
Preview or restore a stopped offline backup into a NEW --root

Usage: engramma recover-archive [OPTIONS] <BACKUP>

Arguments:
  <BACKUP>

Options:
      --apply        Create the isolated copy after reviewing the plan
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `agent-key`

```text
Get a private launch file for an existing local agent (no grants)

Usage: engramma agent-key [OPTIONS] <LABEL>

Arguments:
  <LABEL>

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --rotate       Invalidate the previous key, including running sessions
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `init`

```text
Create the data root and the default cell

Usage: engramma init [OPTIONS]

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `setup`

```text
Set up Engramma: your memory, your assistants, the search model

Usage: engramma setup [OPTIONS]

Options:
      --propose      Enable proposal requests. Existing policies, including off, stay unchanged
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --yes          Configure detected assistants without granting implicit read access
      --json         Stable JSON output
      --no-model     Skip the search model
  -h, --help         Print help
```

The first run, guided: it creates the memory as `init` does, opens it to proposals if you allow them, connects the assistants it finds with the engine of `connect`, offers the two hooks of Claude Code, asks where you decide what is kept — in the chat (`write: confirm`), in the app (`propose`) or by a reviewer — downloads the search model, and offers to keep Engramma running in the background with [`service`](#service). Each step is complete in itself; run again, it says in one line what is already in place. The short installer, `curl -LsSf https://homun.app/engramma/install.sh | sh`, ends in it.

## `connect`

```text
Configure MCP clients. With --yes, name both --client and --cells to authorize a new tool in the free preset. Otherwise review requests in Permissions

Usage: engramma connect [OPTIONS]

Options:
      --client <CLIENT>  Only these clients, by id (comma-separated)
      --root <ROOT>      Data root (default: ~/.engramma)
      --cell <CELL>      Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --cells <CELLS>    The memory the assistants read (comma-separated; the `default` cell)
      --json             Stable JSON output
      --no-propose       The assistants only read: no proposals
      --propose          Allow proposals on memory cells, subject to their existing policy
      --hooks            Install the Claude Code hooks (inject note index on session start)
      --no-hooks         Only the entries: no hooks in the assistants that have them (Claude Code)
      --yes              Skip the questions (for scripts)
      --dry-run          Show what would be written, change nothing
      --status           Say what is connected, change nothing
  -h, --help             Print help
```

## `disconnect`

```text
Remove a client's entry and revoke what its tool holds (v0.7.0.1)

Usage: engramma disconnect [OPTIONS] <CLIENT>

Arguments:
  <CLIENT>  The client, by id

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `self`

```text
Update or uninstall engramma itself (v0.7.0.1; uninstall v0.7.4)

Usage: engramma self [OPTIONS] <COMMAND>

Commands:
  update     Take the newest release and install it over this one
  uninstall  Take Engramma away: the assistants, the model, the memory, the binary

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

### `self uninstall`

```text
Take Engramma away: the assistants, the model, the memory, the binary

Usage: engramma self uninstall [OPTIONS]

Options:
      --root <ROOT>    Data root (default: ~/.engramma)
      --yes            No questions: the defaults
      --cell <CELL>    Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --delete-memory  Delete the memory too
      --json           Stable JSON output
      --keep-model     Keep the search model
  -h, --help           Print help
```

Takes Engramma away: every question first — the plan, the model, the memory — and nothing touched until the last answer. It disconnects every assistant, removes the search model, and the binary last. The memory goes only with `--delete-memory` or a typed `delete`, after an offer to export it; `--yes` alone never deletes it. The hidden alias `uninstall` runs the same command.

## `cell`

```text
Manage cells

Usage: engramma cell [OPTIONS] <COMMAND>

Commands:
  list    List cells
  create  Create a cell
  drop    Forget a whole cell: its notes, its files (WAL and snapshots included) and the note files of its bound views (v0.4.2) — irreversible

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `docs`

```text
Add, inspect, and forget documents (PDF, Office, web pages)

Usage: engramma docs [OPTIONS] <COMMAND>

Commands:
  add     Add one or more document files (PDF, DOCX, PPTX, XLSX, HTML, TXT, Markdown, CSV) or web URLs
  list    List documents in the documents cell
  show    Show a document and its passages with anchors
  fix     Correct the extracted text of a passage (keeps original file and anchor intact)
  rename  Rename a document's display title (keeps full_title and updates citations)
  forget  Forget a document, all its passages, and its unreferenced original blob

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

Documents live in a cell of their own kind, `docs` unless `--cell` names another one, created on the first `engramma docs add`. Every file is read in a separate low-priority process with limits on time, memory and size; the original is kept once, by its hash, and never changes. See [your documents](/docs/engramma/documents/).

### `docs add`

```text
Add one or more document files (PDF, DOCX, PPTX, XLSX, HTML, TXT, Markdown, CSV) or web URLs

Usage: engramma docs add [OPTIONS] <INPUTS>...

Arguments:
  <INPUTS>...  File paths or HTTP(S) URLs to add

Options:
      --no-embed     Skip the embedding pass at the end (passages stay pending)
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

Files and `http(s)` URLs, several at once. A web page is saved as it was when you added it. The same file added twice is recognised and not added again. Passages get their vectors at the end, unless `--no-embed`.

### `docs list`

```text
List documents in the documents cell

Usage: engramma docs list [OPTIONS]

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

One line per document: its short id, type, pages, passages, date, size and title.

### `docs show`

```text
Show a document and its passages with anchors

Usage: engramma docs show [OPTIONS] <ID>

Arguments:
  <ID>  Document id (or unique id prefix/suffix)

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

The document and its passages in order, each with its page, section and box, and `corrected` on the ones you corrected.

### `docs fix`

```text
Correct the extracted text of a passage (keeps original file and anchor intact)

Usage: engramma docs fix [OPTIONS] <ID>

Arguments:
  <ID>  Passage id (or unique id prefix/suffix)

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --text <TEXT>  Corrected text for the passage
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --file <FILE>  Read the corrected text from a file (`-` for stdin)
      --json         Stable JSON output
      --no-embed     Skip the embedding pass after writing (passage stays pending)
  -h, --help         Print help
```

A new version of the passage with your text: same id, page, box and section; the original file does not change. The text comes from `--text`, from `--file` (`-` for stdin), or from stdin. `engramma restore` brings back the text that was read.

### `docs rename`

```text
Rename a document's display title (keeps full_title and updates citations)

Usage: engramma docs rename [OPTIONS] <ID> <TITLE>

Arguments:
  <ID>     Document id (or unique id prefix/suffix)
  <TITLE>  New display title for the document

Options:
      --no-embed     Skip the embedding pass after writing
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

The title the citations use from now on. The title found in the file stays in the document as its full title.

### `docs forget`

```text
Forget a document, all its passages, and its unreferenced original blob

Usage: engramma docs forget [OPTIONS] <ID>

Arguments:
  <ID>  Document id (or unique id prefix/suffix)

Options:
      --root <ROOT>      Data root (default: ~/.engramma)
      --yes              Skip the interactive confirmation (required without a terminal)
      --cell <CELL>      Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --reason <REASON>  Why (kept in the purge log; never the content)
      --json             Stable JSON output
  -h, --help             Print help
```

Shows what goes — the document, its passages, their vectors, and the original if no other document shares it — and asks. Without a terminal it needs `--yes`. `--reason` is kept in the purge log; the content never is.

## `add`

```text
Add a note (body from a file or stdin)

Usage: engramma add [OPTIONS] --source <SOURCE> --confidence <CONFIDENCE> <FILE>

Arguments:
  <FILE>  File with the body markdown ("-" = stdin)

Options:
      --no-embed                 Skip the embedding pass at the end (notes stay pending)
      --root <ROOT>              Data root (default: ~/.engramma)
      --cell <CELL>              Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --source <SOURCE>          Provenance (required)
      --confidence <CONFIDENCE>  Reliability (required)
      --json                     Stable JSON output
      --type <TYPE>              Note type [default: fact]
      --title <TITLE>            Title
      --tag <TAGS>               Tag (repeatable)
      --valid-from <VALID_FROM>  Valid from (date or datetime)
      --lang <LANG>              Language override for stemming
  -h, --help                     Print help
```

## `get`

```text
Read a note (id or id prefix)

Usage: engramma get [OPTIONS] <ID>

Arguments:
  <ID>

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `edit`

```text
Edit a note in $EDITOR and apply the difference

Usage: engramma edit [OPTIONS] <ID>

Arguments:
  <ID>

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `rm`

```text
Logical delete (tombstone)

Usage: engramma rm [OPTIONS] <ID>

Arguments:
  <ID>

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `confirm`

```text
Promote a quarantined note to active

Usage: engramma confirm [OPTIONS] <ID>

Arguments:
  <ID>

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `purge`

```text
Right to be forgotten: the note, its versions, its edges and the payloads of its operations go, for good (v0.3)

Usage: engramma purge [OPTIONS] --reason <REASON> <ID>

Arguments:
  <ID>

Options:
      --reason <REASON>  Why (kept in the log; never the content)
      --root <ROOT>      Data root (default: ~/.engramma)
      --cell <CELL>      Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --yes              Skip the interactive confirmation (for scripts)
      --json             Stable JSON output
  -h, --help             Print help
```

## `supersede`

```text
Close a note and replace it with a new one from a file

Usage: engramma supersede [OPTIONS] --source <SOURCE> --confidence <CONFIDENCE> <OLD> <FILE>

Arguments:
  <OLD>   Note to close (id or prefix)
  <FILE>  File with the new note body

Options:
      --root <ROOT>              Data root (default: ~/.engramma)
      --source <SOURCE>
      --cell <CELL>              Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --confidence <CONFIDENCE>
      --json                     Stable JSON output
      --type <TYPE>              [default: fact]
      --title <TITLE>
      --tag <TAGS>
      --valid-from <VALID_FROM>
  -h, --help                     Print help
```

## `search`

```text
Search notes

Usage: engramma search [OPTIONS] <TEXT>

Arguments:
  <TEXT>  Query text

Options:
      --mode <MODE>          text | vector | hybrid (default: hybrid when an embedder is ready)
      --root <ROOT>          Data root (default: ~/.engramma)
      --cell <CELL>          Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --fusion <FUSION>      Fusion for hybrid search: rrf | convex-0.3 | convex-0.5 | convex-0.7
      --json                 Stable JSON output
      --tau <TAU>            Abstention threshold for vector-only results (default 0.30)
      --strict               Drop `support: "weak"` results (vector-only, thin cosine margin: near in meaning, unconfirmed by any text match)
      --k <K>                [default: 10]
      --hops <HOPS>          Graph expansion 0-2 (default: 1 for memory, 0 for documents)
      --as-of <AS_OF>        Valid at this date (YYYY-MM-DD)
      --tag <TAGS>
      --type <TYPES>
      --include-quarantined
      --lang <LANG>
      --with-docs            Include documents cells in the search (active by default when a documents cell exists and `--cell` is not set)
      --no-docs              Search only the target cell, excluding documents cells
  -h, --help                 Print help
```

## `neighbors`

```text
Graph neighbours of an entity

Usage: engramma neighbors [OPTIONS] <ENTITY>

Arguments:
  <ENTITY>

Options:
      --depth <DEPTH>        [default: 1]
      --root <ROOT>          Data root (default: ~/.engramma)
      --cell <CELL>          Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --rel <RELS>
      --include-quarantined  Include edges declared by quarantined notes
      --json                 Stable JSON output
  -h, --help                 Print help
```

## `path`

```text
Shortest path between two entities

Usage: engramma path [OPTIONS] <A> <B>

Arguments:
  <A>
  <B>

Options:
      --include-quarantined  Include edges declared by quarantined notes
      --root <ROOT>          Data root (default: ~/.engramma)
      --cell <CELL>          Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json                 Stable JSON output
  -h, --help                 Print help
```

## `tags`

```text
Tags (with children)

Usage: engramma tags [OPTIONS] [PREFIX]

Arguments:
  [PREFIX]

Options:
      --include-quarantined  Count quarantined notes too
      --root <ROOT>          Data root (default: ~/.engramma)
      --cell <CELL>          Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json                 Stable JSON output
  -h, --help                 Print help
```

## `entities`

```text
Entities by prefix

Usage: engramma entities [OPTIONS] [PREFIX]

Arguments:
  [PREFIX]

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `timeline`

```text
Notes about an entity ordered by validity

Usage: engramma timeline [OPTIONS] <ENTITY>

Arguments:
  <ENTITY>

Options:
      --include-quarantined  Include edges declared by quarantined notes
      --root <ROOT>          Data root (default: ~/.engramma)
      --cell <CELL>          Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json                 Stable JSON output
  -h, --help                 Print help
```

## `history`

```text
Versions of a note (v0.5: who proposed, who decided, and why)

Usage: engramma history [OPTIONS] <ID>

Arguments:
  <ID>

Options:
      --diff         Line-by-line diff between consecutive versions
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `proposals`

```text
The proposals queue and its decisions (v0.5)

Usage: engramma proposals [OPTIONS] [COMMAND]

Commands:
  show    One proposal in full: note, proposer, decision, reviewer metadata
  accept  Accept it: the note becomes active (with --edit, fix the text first)
  reject  Reject it: the lapide keeps the text, the revert can undo
  review  Retry the FAILED automatic reviews (never the escalated ones)

Options:
      --root <ROOT>    Data root (default: ~/.engramma)
      --state <STATE>  Only this state (pending | accepted | rejected | reverted)
      --by <BY>        Only this proposer (exact or prefix, e.g. `mcp:`)
      --cell <CELL>    Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json           Stable JSON output
  -h, --help           Print help
```

## `conflicts`

```text
The conflict copies to resolve (v0.6.4): who lost, when, in quarantine or not — the copy is a note, read it with `get`

Usage: engramma conflicts [OPTIONS] [COMMAND]

Commands:
  show     Read one copy in full (v0.6.5): the original's body, the copy's body and the fork's — the quarantined copies too, which `get` never shows
  resolve  Resolve one copy: `--keep original` (the delete), `--keep copy` (the copy's body wins), `--keep merged --body-file <f>` (the hand merge; `-` = stdin)

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `decisions`

```text
The decisions registry: who, when, what, why (v0.5)

Usage: engramma decisions [OPTIONS]

Options:
      --by <BY>                    Only this actor (exact or prefix, e.g. `reviewer:`)
      --root <ROOT>                Data root (default: ~/.engramma)
      --cell <CELL>                Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --proposed-by <PROPOSED_BY>  Only decisions on this proposer's proposals (exact or prefix, e.g. `mcp:`) (v0.6.18)
      --json                       Stable JSON output
      --since <SINCE>              Decided since this date (YYYY-MM-DD)
      --until <UNTIL>              Decided until this date (YYYY-MM-DD, inclusive)
      --state <STATE>              Only this standing (active | reverted)
  -h, --help                       Print help
```

## `revert`

```text
Cancel decisions — the git revert of the registry (v0.5)

Usage: engramma revert [OPTIONS] [DECISION]

Arguments:
  [DECISION]  A decision op id (or its last-8 prefix)

Options:
      --by <BY>                    Bulk: every decision of this actor (prefix), e.g. `reviewer:x`
      --root <ROOT>                Data root (default: ~/.engramma)
      --cell <CELL>                Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --proposed-by <PROPOSED_BY>  Bulk: every decision taken on this proposer's proposals (exact or prefix), e.g. `mcp:claude-code` (v0.6.18)
      --json                       Stable JSON output
      --since <SINCE>              Bulk: only decisions taken since this date (YYYY-MM-DD)
      --until <UNTIL>              Bulk: only decisions taken until this date (YYYY-MM-DD)
      --dry-run                    Show what would happen, change nothing
      --yes                        Skip the interactive confirmation (for scripts)
  -h, --help                       Print help
```

## `grants`

```text
The grants: who may do what on which cell — list, concede, restrict, revoke, the tools and the queue of requests (v0.7.0)

Usage: engramma grants [OPTIONS] <COMMAND>

Commands:
  profile   Preview or apply a permission profile to a linked local tool
  list      The concessions of this root (the owner sees all), and the open requests
  tools     The tools linked to this root
  tool      The tools: link one by hand
  concede   Give a subject some actions on a cell (`--on`; every cell when left out)
  restrict  Narrow a concession by id: fewer actions, a nearer end (never wider)
  revoke    End a concession by its id, or everything a subject holds (`--tool`, `--host`, `--all-hosts`; on one cell with `--on`)
  request   Ask on behalf of a subject (what `memory_request_grant` writes)
  queue     The open requests
  deny      Say no to a request by id
  answer    Grant what a request asked (the request closes)
  explain   What the judge says now for an actor on a cell

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `policy`

```text
The cell's policy: who may propose, how far the machine may go (v0.5)

Usage: engramma policy [OPTIONS] <COMMAND>

Commands:
  show  The current policy
  set   Change it: `write=... reviewer=... min_confidence=... kinds=a,b allow_supersede=... max_auto_per_hour=...` (only from here — never from the web, never from MCP)

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `review`

```text
The local review page: the queue, the decisions, the notes (127.0.0.1 only, Ctrl-C to stop) (v0.5)

Usage: engramma review [OPTIONS]

Options:
      --port <PORT>  Port (default: any free one)
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --open         Open the browser at the printed address
      --json         Stable JSON output
  -h, --help         Print help
```

## `serve`

```text
The local JSON API for the app, on the loopback only (Ctrl-C to stop) (v0.7.1)

Usage: engramma serve [OPTIONS]

Options:
      --port <PORT>      Port (default: any free one)
      --root <ROOT>      Data root (default: ~/.engramma)
      --cell <CELL>      Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --listen <LISTEN>  The loopback address to listen on (default: 127.0.0.1; only 127.0.0.1 or ::1)
      --json             Stable JSON output
  -h, --help             Print help
```

## `app`

```text
The app: reuse a running serve, else start one (v0.7.1)

Usage: engramma app [OPTIONS]

Options:
      --port <PORT>  Port (default: any free one)
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --no-open      Do not open the browser at the printed address
      --json         Stable JSON output
  -h, --help         Print help
```

## `service`

```text
Manage the background user service for `serve`

Usage: engramma service [OPTIONS] <COMMAND>

Commands:
  install    Install and start the background service for this data root
  uninstall  Stop and remove the background service for this data root
  status     Show whether the background service is installed and running

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

Keeps `serve` running in the background, so the app is one click away with no terminal open: a LaunchAgent on macOS (`~/Library/LaunchAgents/app.homun.engramma.plist`, its log in `~/Library/Logs/Engramma/serve.log`), a systemd user unit on Linux, a startup entry on Windows. It starts at login and starts again if it stops by mistake. A data root other than the default gets a service of its own, its name ending in a short hash of the root. On Linux and in WSL without systemd it says so and changes nothing. `engramma setup` offers it; `engramma app` starts it when it is installed and stopped, and restarts it when its version is not the binary's; `engramma self update` restarts it; `engramma self uninstall` removes it.

### `service install`

```text
Install and start the background service for this data root

Usage: engramma service install [OPTIONS]

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

Writes the service and starts it. When another `serve` already holds the root, the service is installed and stays idle, and the line says which process holds it. The service runs `serve` in a mode of its own, which never writes the app's entry address to its log.

### `service uninstall`

```text
Stop and remove the background service for this data root

Usage: engramma service uninstall [OPTIONS]

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

Stops the service and removes it; its log stays. `self uninstall` removes the log too.

### `service status`

```text
Show whether the background service is installed and running

Usage: engramma service status [OPTIONS]

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

Whether it is installed, running (with its pid and port) or stopped, the binary it runs and whether that binary is still there, and the version of the running server next to the binary's. `--json` gives the same, with `held_by` when another process holds the root.

## `recover`

```text
Recover a note trashed by an assistant, using its last active version from history

Usage: engramma recover [OPTIONS] <ID> <VERSION>

Arguments:
  <ID>
  <VERSION>

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `restore`

```text
Restore a version

Usage: engramma restore [OPTIONS] <ID> <VERSION>

Arguments:
  <ID>
  <VERSION>

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `import`

```text
Import a folder (Engramma export or `--obsidian` vault)

Usage: engramma import [OPTIONS] <DIR>

Arguments:
  <DIR>

Options:
      --obsidian     Import a plain Obsidian vault
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --no-embed     Skip the embedding pass at the end (notes stay pending)
      --json         Stable JSON output
  -h, --help         Print help
```

## `export`

```text
Export the cell as an Engramma folder

Usage: engramma export [OPTIONS] <DIR>

Arguments:
  <DIR>

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `model`

```text
Manage embedding models (list, pull, use)

Usage: engramma model [OPTIONS] <COMMAND>

Commands:
  list  List the known models and their state in this cell
  pull  Download a model (pinned revision, sha256-verified)
  use   Set the cell's embedding model (blue/green: builds while the old one serves)

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `embed`

```text
Embed pending notes with the configured embedder

Usage: engramma embed [OPTIONS]

Options:
      --all          Re-embed every living note, even fresh ones
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `devices`

```text
Manage the devices of this data root (v0.6)

Usage: engramma devices [OPTIONS] <COMMAND>

Commands:
  init    Create the device key (or show the existing one)
  invite  Bind the pairing endpoint and print the invite ticket with the real address; waits (10 minutes, one use) for the device that enters
  code    Print a short pairing code
  join    Join with a ticket or a code
  list    List the devices (name, short id, last contact, epochs)
  remove  Remove a device (rotates every shared cell's key)
  log     The device list's own log

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `sync`

```text
Synchronize this data root's cells (v0.6)

Usage: engramma sync [OPTIONS] <COMMAND>

Commands:
  share      Share a cell with the other devices (adopt + key epoch 0)
  unshare    Stop sharing a cell from here (copies elsewhere stay)
  run        One pass with every reachable device and the mailbox, then exit
  serve      Serve: sync on every local write and every 5 minutes
  status     Per cell: devices, last session, pending ops, frontier, epoch
  conflicts  The conflict copies this copy holds

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `mailbox`

```text
The blind mailbox node (v0.6)

Usage: engramma mailbox [OPTIONS] <COMMAND>

Commands:
  serve   Run the blind mailbox node
  add     Add the mailbox to this data root's device list
  remove  Remove the mailbox
  status  The mailbox's health

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `verify`

```text
Verify the log (hash chain + replay)

Usage: engramma verify [OPTIONS]

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `repair`

```text
Repair what verify found: the phantom notes' content moves to NEW ids, the old (purged) ids are forgotten by the rule

Usage: engramma repair [OPTIONS]

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `compact`

```text
Compact the log: register a checkpoint (no second copy of the cell) and forget the old payloads

Usage: engramma compact [OPTIONS]

Options:
      --keep-last <KEEP_LAST>  Keep the last N operations uncompacted (default 1000) [default: 1000]
      --root <ROOT>            Data root (default: ~/.engramma)
      --cell <CELL>            Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --keep-snapshot          Also keep a snapshot FILE next to the cell (the v0.3.1 behavior: the logical state; purge scrubs it with the cell)
      --experimental           v0.6.15 (F2): the compaction is experimental — without this flag the command refuses and says why (the declared defects of the cut are open: crates/engramma-core/tests/open-defects.txt). v0.6.19: `--sperimentale`, the beta's name, still answers
      --json                   Stable JSON output
  -h, --help                   Print help
```

## `consolidate`

```text
Consolidation candidates: near duplicates and probable contradictions — the engine proposes, the application decides (v0.3)

Usage: engramma consolidate [OPTIONS]

Options:
      --limit <LIMIT>  Max candidates per kind [default: 20]
      --root <ROOT>    Data root (default: ~/.engramma)
      --cell <CELL>    Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json           Stable JSON output
  -h, --help           Print help
```

## `vault`

```text
The markdown view: two-way sync with a folder of notes (v0.3)

Usage: engramma vault [OPTIONS] <COMMAND>

Commands:
  init    Export the cell into the folder and bind every note to its file
  sync    One reconciliation, with the report
  watch   Reconcile on filesystem events (500 ms debounce) and every 60 s; Ctrl-C exits
  unbind  Detach a view (v0.4): the cell forgets it and ITS bindings — the files stay on disk, they were never the engine's. Accepts the folder or the view id (even just its first 8 characters)

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `oauth`

```text
The OAuth grants of `mcp --http`: what waits for you, what you approved, and how to cut it off (v0.5.2)

Usage: engramma oauth [OPTIONS] <COMMAND>

Commands:
  pending  The authorization requests waiting for your decision
  approve  Approve one: the code is the one the user's browser shows
  deny     Refuse one (or, with --all, every pending request at once)
  grants   The grants: label, client, cells, scopes, when, last use
  revoke   Revoke a grant (or all of them): its tokens die at the next request
  log      The event log: approvals, refusals, revocations, alarms

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `local-source`

```text
Manage local document import permissions and inspect origins (owner only)

Usage: engramma local-source [OPTIONS] <COMMAND>

Commands:
  allow    Authorise one existing tool and documents cell. Does not confer read or write
  revoke   Stop new imports and receipt retries. Retain the saved documents
  origins  Display local provenance in one documents cell

Options:
      --root <ROOT>  Data root (default: ~/.engramma)
      --cell <CELL>  Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --json         Stable JSON output
  -h, --help         Print help
```

## `mcp`

```text
Start the MCP server (stdio, or HTTP with --http)

Usage: engramma mcp [OPTIONS]

Options:
      --agent-key <AGENT_KEY>          Private launch file from connect or agent-key (stdio only)
      --root <ROOT>                    Data root (default: ~/.engramma)
      --cell <CELL>                    Cell to operate on (default: "default", or "docs" for `engramma docs`)
      --import-source <IMPORT_SOURCE>  Opt into document import from an owner-approved source (stdio only)
      --direct                         Enable versioned note writes on a dedicated local stdio connection
      --json                           Stable JSON output
      --follow-grants                  Serve also the cells you give this --actor while it is connected, with no restart. Without it --cells is the limit (stdio only)
      --cells <CELLS>                  Exposed cells (comma-separated; without this flag no cell is exposed)
      --write <WRITE>                  Cells that also accept PROPOSALS through `memory_propose` (comma-separated; a subset of --cells)
      --actor <ACTOR>                  The label of this server's tool, `mcp:<actor>`: who signs the proposals (required with --write) and whose concessions `memory_grants` shows (v0.7.0: an identity for the reads too). stdio only: over HTTP the actor is the grant's label
      --http <HTTP>                    Serve over HTTP on this loopback address instead of stdio (v0.5.2): `--http 127.0.0.1:8787`
      --public-url <PUBLIC_URL>        The https URL the tunnel publishes for this server (required with --http)
      --allow-dcr                      Accept RFC 7591 dynamic client registration (off by default)
      --compat <COMPAT>                Client compatibility shims: `chatgpt` adds the fixed-schema `search`/`fetch` tools its connectors want
  -h, --help                           Print help
```
