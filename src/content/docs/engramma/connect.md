---
title: Connect your assistants
slug: docs/engramma/connect
---

The short installer ends in `engramma setup`, which runs this step for you ([install](/docs/engramma/install/)). To do it again, run `engramma connect` to discover supported local assistants and select which ones to configure. Run `engramma connect --client claude-code` to configure only Claude Code, or `engramma connect --status` to check existing connections. The manual setup below covers local and remote clients.

Claude Code, Claude Desktop, Cursor, VS Code, Codex, Gemini CLI, OpenCode and Homun connect over **stdio**; ChatGPT and claude.ai — which only reach remote HTTPS servers — connect over **HTTP**, through a tunnel you choose, with OAuth 2.1.

**Upgrading?** [Migrate a v1 registry offline](/docs/engramma/install/#upgrading-a-v1-archive) before reconnecting. A label alone no longer starts a local server.

## Check assistant access

A client can show “Connected” while Engramma reports `holds nothing`.
The connection identifies the assistant. Each action still needs permission.

1. In `engramma app` open **Manage → Who can do what**. **Needs permission** means the local assistant is linked but cannot read or write.
2. Select the clients you want, for example Claude Code and Claude Desktop. **Configure together** selects the assistants awaiting permission. Choose **Consultation · Read** for read-only access and select the cells to share. Text an assistant reads may reach its remote model.
3. Choose **Review permissions**. Check each assistant before confirming. The profile replaces existing permissions in the selected cells. Other cells keep their grants. Document cells get at most read access. Import needs separate approval. **Edit** on one assistant can also limit its permissions to 24 hours or 7 days: when they expire, the previous ones do not come back.
4. If you see **Update launch settings**, choose **Fix launch** for that assistant. Compare the exposed cells and write mode. A launch can support proposals or direct edits. Direct edits can change notes without a proposal. Proposals follow the cell policy, which can include automatic approval.
5. Close the client before choosing **Save launch**. Reopen it, start a new session and choose **Refresh inspection** to see what the running session can do.

The correction only updates the arguments of a verified local Engramma entry using the same binary and archive. It preserves permissions and saves a private backup beside the file. To undo, close the client, check for later changes and restore the indicated backup. A changed file requires a new review. Shared identities and dedicated import launches need separate inspection.

**Permissions hold from the next call.** Since 0.8.0-beta.9 a memory you give an assistant that is already connected is there at its next call, with no restart, and one you take back is gone just as soon. What it has already read stays in that conversation. This needs `--follow-grants` in the assistant's entry, which `engramma connect` writes. An entry made before beta.9 stays within its `--cells`: run `engramma connect` again and restart the assistant one last time, or use **Fix launch**.

## Ask your memory in a chat

Open a new chat in a connected assistant and ask a normal question, such as “where is the spare key?”. Since 0.8.0-beta.7 Engramma tells assistants to look in memory before answering about something you may have saved, to search with the whole question, and to say when memory has no answer. The assistant's model still decides whether to search: if it does not, ask it to check your Engramma memory.

## One command

```sh
engramma connect
```

`engramma connect` finds the assistants on this computer — Claude Code, Claude Desktop, Cursor, VS Code, Codex, Gemini CLI and OpenCode, the ones that are there — shows what it would do, and on a terminal asks which to connect. Nothing is written before you answer.

- It writes through the client's own command when the client has one (`claude mcp add`, `codex mcp add`, `code --add-mcp`, `opencode mcp add`), and into the client's file otherwise: only the `engramma` entry changes, the other servers stay as they are, a copy `.bak` sits beside the file, and a file that is not plain JSON is never rewritten.
- The entry points at the absolute path of the binary that ran `connect` — the one thing a web page cannot know.
- Check the effective permissions in the app, under **Manage → Who can do what**. A connected client can still have no access. Choose cells with `--cells`. Proposals require `--propose` and a compatible cell policy. Use `--hooks` to opt into Claude Code hooks. Changing the archive, binary, cells or credential removes incompatible managed hooks. Check custom settings and restart the client.
- On Windows it finds the assistants installed there. Inside WSL it also reaches the apps installed on Windows — Claude Desktop, Cursor, VS Code, Codex and the ChatGPT app, Gemini CLI — shown as `Cursor (Windows)` and so on. Their entry starts Engramma inside WSL through `wsl.exe`, with an identity of its own, such as `cursor-windows`: [Windows, inside WSL2](/docs/engramma/install/#windows-inside-wsl2).
- Run again, it changes nothing and says so. An `engramma` entry that points at another binary is shown, and replaced only when you confirm.

Preview with `engramma connect --dry-run`. Automatic discovery with `--yes` leaves requests in the app, in the permissions register. In the free preset, authorizing a new tool unattended requires explicit `--client` and `--cells`. Managed installations require approval.

```sh
engramma connect --client claude-code     # one client
engramma connect --status                 # who is connected, with which identity
engramma disconnect cursor                # the entry goes, and so do its concessions
```

`engramma connect --status` also says whether the entry still points at a binary that exists, and whether your version is the latest. ChatGPT and claude.ai reach remote servers only: `connect` does not configure them — see [the remote server](#the-remote-server-for-chatgpt-and-claudeai) below.

A cell refuses proposals until you open it (`write: off` is the default policy). When `engramma connect --propose` creates the memory, it opens it with `write: confirm`. On a memory that already exists it changes nothing, and says which command opens it: `engramma policy set write=propose`, or `write=confirm` to be asked in the chat ([policies and reviewers](/docs/engramma/policies-and-reviewers/)).

## By hand

Each local process needs an actor and a private key file. For example, register a tool with `engramma grants tool add reader`, assign its profile in the permissions register (**Manage → Who can do what → Open permissions register**) and obtain the path with `engramma agent-key reader`. Substitute the path for FILE. Protect the file and backups. Give each assistant its own identity and key.

```sh
engramma mcp --cells default --follow-grants --actor reader --agent-key FILE
```

`--follow-grants` lets the assistant see at once the cells you give it later. Without it, `--cells` is the limit. To let it propose notes, add `--write default` and give it that permission.

Search without a cell covers currently readable cells in the launch scope, including documents. Grants for adding, editing and importing are separate. Check the permissions register for active sessions and remaining actions. Older processes can escape detection.

## The eight local clients, by hand

**Claude Code** — terminal:

```sh
claude mcp add engramma -- ~/.cargo/bin/engramma mcp --cells default --follow-grants --actor claude-code --agent-key FILE
```

On Windows the program is `%USERPROFILE%\.cargo\bin\engramma.exe`. The default scope is the current project; `--scope user` makes the server available in every project.

**Claude Desktop** — `~/Library/Application Support/Claude/claude_desktop_config.json`, on Windows `%APPDATA%\Claude\claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "engramma": {
      "command": "/Users/you/.cargo/bin/engramma",
      "args": ["mcp", "--cells", "default", "--follow-grants", "--actor", "claude-desktop", "--agent-key", "FILE"]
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
      "args": ["mcp", "--cells", "default", "--follow-grants", "--actor", "cursor", "--agent-key", "FILE"]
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
      "args": ["mcp", "--cells", "default", "--follow-grants", "--actor", "vscode", "--agent-key", "FILE"]
    }
  }
}
```

The older `.vscode/mcp.json` uses a format that retires in February 2027.

**Codex** — terminal:

```sh
codex mcp add engramma -- ~/.cargo/bin/engramma mcp --cells default --follow-grants --actor codex --agent-key FILE
```

It writes `~/.codex/config.toml`. For the remote server: `codex mcp add engramma --url https://memory.example.net/mcp`, then `codex mcp login engramma`.

**Gemini CLI** — `~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "engramma": {
      "command": "/Users/you/.cargo/bin/engramma",
      "args": ["mcp", "--cells", "default", "--follow-grants", "--actor", "gemini", "--agent-key", "FILE"]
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
        "command": ["/Users/you/.cargo/bin/engramma", "mcp", "--cells", "default", "--follow-grants", "--actor", "opencode", "--agent-key", "FILE"]
      }
    }
  }
}
```

Or from the terminal: `opencode mcp add engramma -- ~/.cargo/bin/engramma mcp --cells default --follow-grants --actor opencode --agent-key FILE`.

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
