---
title: Connect your assistants
slug: docs/engramma/connect
---

The short installer ends in `engramma setup`, which runs this step for you ([install](/docs/engramma/install/)). To do it again, or on Engramma 0.7.0-beta.3 and newer, run `engramma connect` to discover supported local assistants and select which ones to configure. Run `engramma connect --client claude-code` to configure only Claude Code, or `engramma connect --status` to check existing connections. The manual setup below covers local and remote clients.


Claude Code, Claude Desktop, Cursor, VS Code, Codex, Gemini CLI, OpenCode and Homun connect over **stdio**; ChatGPT and claude.ai — which only reach remote HTTPS servers — connect over **HTTP**, through a tunnel you choose, with OAuth 2.1.

## One command

```sh
engramma connect
```

`engramma connect` finds the assistants on this computer — Claude Code, Claude Desktop, Cursor, VS Code, Codex, Gemini CLI and OpenCode, the ones that are there — shows what it would do, and on a terminal asks which to connect. Nothing is written before you answer.

- It writes through the client's own command when the client has one (`claude mcp add`, `codex mcp add`, `code --add-mcp`, `opencode mcp add`), and into the client's file otherwise: only the `engramma` entry changes, the other servers stay as they are, a copy `.bak` sits beside the file, and a file that is not plain JSON is never rewritten.
- The entry points at the absolute path of the binary that ran `connect` — the one thing a web page cannot know.
- Each client is a tool with an identity of its own, `--actor <client>`: it may **read** the cells you chose and **propose** notes, which wait for your decision. Never write: that is yours to give, with `engramma grants concede`. `--no-propose` connects it read-only; `--cells` picks the cells.
- Inside WSL (0.7.2-beta.1 and newer) it also reaches the apps installed on Windows — Claude Desktop, Cursor, VS Code, Codex and the ChatGPT app, Gemini CLI — shown as `Cursor (Windows)` and so on. Their entry starts Engramma inside WSL through `wsl.exe`, with an identity of its own, such as `cursor-windows`: [Windows, inside WSL2](/docs/engramma/install/#windows-inside-wsl2).
- Run again, it changes nothing and says so. An `engramma` entry that points at another binary is shown, and replaced only when you confirm.

Without a terminal it shows its plan and stops (exit 2): `--yes` connects them all, `--client a,b` only those, `--dry-run` prints the diff of every file it would write and writes nothing. If the data root is not there yet, `connect` creates it as `engramma init` does.

```sh
engramma connect --client claude-code     # one client
engramma connect --status                 # who is connected, with which identity
engramma disconnect cursor                # the entry goes, and so do its concessions
```

`engramma connect --status` also says whether the entry still points at a binary that exists, and whether your version is the latest. ChatGPT and claude.ai reach remote servers only: `connect` does not configure them — see [the remote server](#the-remote-server-for-chatgpt-and-claudeai) below.

A new cell refuses proposals until you open it (`write: off` is the default policy): `connect` says so, with the command that opens it — `engramma policy set default write=propose`, and every proposal then waits for you ([policies and reviewers](/docs/engramma/policies-and-reviewers/)).

## By hand

Local clients use the `default` cell, the one `engramma init` creates: a cell that does not exist is an error. Read-only first:

```sh
engramma mcp --cells default
```

Five tools, none of them writes: `memory_search`, `memory_get`, `memory_neighbors`, `memory_tags`, `memory_timeline`. Every result carries its explanation and its source; quarantined notes never appear. With `--write default --actor <name>` a sixth tool appears, `memory_propose`: the assistant may *propose* a fact — it lands in the queue, the search does not see it, until you or a reviewer you configured decide ([policies and reviewers](/docs/engramma/policies-and-reviewers/)). No tool ever confirms, deletes or changes a policy.

The actor comes from the configuration, never from what the client says it is: `--actor claude-code` signs `mcp:claude-code`.

## The eight local clients, by hand

**Claude Code** — terminal:

```sh
claude mcp add engramma -- ~/.cargo/bin/engramma mcp --cells default
```

The default scope is the current project; `--scope user` makes the server available in every project.

**Claude Desktop** — `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "engramma": {
      "command": "/Users/you/.cargo/bin/engramma",
      "args": ["mcp", "--cells", "default"]
    }
  }
}
```

The configuration takes absolute paths only. Quit and restart the app after saving the file.

**Cursor** — `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "engramma": {
      "type": "stdio",
      "command": "/Users/you/.cargo/bin/engramma",
      "args": ["mcp", "--cells", "default"]
    }
  }
}
```

**VS Code** — `.mcp.json` at the workspace root (the file Claude Code reads for a project too):

```json
{
  "mcpServers": {
    "engramma": {
      "type": "stdio",
      "command": "/Users/you/.cargo/bin/engramma",
      "args": ["mcp", "--cells", "default"]
    }
  }
}
```

The older `.vscode/mcp.json` uses a format that retires in February 2027.

**Codex** — terminal:

```sh
codex mcp add engramma -- ~/.cargo/bin/engramma mcp --cells default
```

It writes `~/.codex/config.toml`. For the remote server: `codex mcp add engramma --url https://memory.example.net/mcp`, then `codex mcp login engramma`.

**Gemini CLI** — `~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "engramma": {
      "command": "/Users/you/.cargo/bin/engramma",
      "args": ["mcp", "--cells", "default"]
    }
  }
}
```

**OpenCode** — `opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "engramma": {
        "type": "local",
        "command": ["/Users/you/.cargo/bin/engramma", "mcp", "--cells", "default"]
      }
    }
  }
}
```

Or from the terminal: `opencode mcp add engramma -- ~/.cargo/bin/engramma mcp --cells default`.

**Homun** needs no configuration: Engramma is its memory, in process.

## The remote server, for ChatGPT and claude.ai

Engramma stays a local program with one owner: it listens **on loopback only** and does not terminate TLS. The tunnel you put in front decides who sees the traffic in clear. Tailscale Funnel terminates TLS on your computer (recommended); Cloudflare Tunnel and ngrok terminate it themselves and see the tool responses, so the text of the notes.

```sh
engramma mcp --cells default --http 127.0.0.1:8787 \
  --public-url https://memory.example.net
```

```console
mcp-http: listening on http://127.0.0.1:8787 — public: https://memory.example.net (approve the connections with `engramma oauth pending`)
```

Over HTTP there is no `--actor`: the proposing actor is the **label you choose when you approve the connection**. No token exists until you type, on the computer where Engramma runs, the code your browser shows:

```console
$ engramma oauth pending
$ engramma oauth approve XXXX-XXXX --label chatgpt --yes
```

`engramma oauth grants` lists the connections, `engramma oauth revoke <label>` cuts one off — its token dies at the next request. Choose a stable public URL: the address **is** the identity of the resource, and changing it means every client reconnects and you approve again.

For ChatGPT's deep research, start the server with `--compat chatgpt`: fixed-schema `search`/`fetch` wrappers that exist for that client's document only. claude.ai: Settings → Connectors → Add custom connector, address `https://…/mcp`.
