---
title: Install
slug: docs/engramma/install
---

Engramma ships as a single `engramma` binary. The shell installer downloads the right archive for your platform, checks its sha256, and puts the binary in cargo's bin directory (`$HOME/.cargo/bin`, created if missing).

```sh
curl --proto '=https' --tlsv1.2 -LsSf \
  https://github.com/homun-app/engramma/releases/download/v0.7.5-beta.1/engramma-cli-installer.sh | sh
```

The URL names the version on purpose: GitHub's `releases/latest` link skips prereleases, so while only `-beta` versions exist it points at nothing. Newer versions are on the [releases page](https://github.com/homun-app/engramma/releases).

Or the short form: the same installer through the site's address, which then hands the terminal to `engramma setup` — the guided first run. It creates your memory in `~/.engramma`, connects the assistants it finds ([connect your assistants](/docs/engramma/connect/)), offers the hooks of Claude Code, asks where you decide what is kept (in the chat, by default), downloads the search model (once, about 420 MB), and offers to keep Engramma running in the background, so the app is one click away with no terminal open:

```sh
curl -LsSf https://homun.app/engramma/install.sh | sh
```

The setup reads the terminal, not the pipe: the pipe feeds `sh` only. Without a terminal (CI, a container) the script installs, prints the command to run, and exits; `sh -s -- --no-setup` (or `ENGRAMMA_NO_SETUP=1`) installs without the setup. Installed with the long form, run `engramma setup` yourself — it can be run again whenever you like, and says what is already in place.

## Updates

On a terminal, Engramma says when a newer version is out — `engramma <new> is out (you have <old>) — engramma self update` — and, when the new version changes the sync rules, that every device must update. `engramma self update` installs it with the installer of the release, in the same place; `engramma self update --check` only says whether there is one. A binary that the installer did not put there (`cargo install`, a build of the source) has no receipt: `self update` says so and names the command to use instead. What the check sends, and how to turn it off: [privacy](/docs/engramma/privacy/).

## Platforms

| Platform | Status |
|---|---|
| macOS arm64 (Apple Silicon) | **shipped** — the test suite runs on it in CI; the release binary was exercised by hand (`init`, `add`, `search`, `verify`, MCP handshake) |
| Linux arm64 (glibc) | **shipped** — built on a native arm runner; test suite in CI; the binary exercised by hand in Docker |
| Linux x86_64 (glibc) | **shipped** — test suite in CI; the binary exercised by hand in Docker |
| Windows (WSL2) | **runs the Linux binary inside WSL2** — a weekly CI job runs the release-built binary inside WSL; the app and the assistants tried by hand ([below](#windows-inside-wsl2)) |
| macOS Intel | not shipped — its CI job is exploratory (non-blocking); it enters when it turns green and blocking |
| Windows (native) | not shipped — the engine does not compile there yet (Unix-only APIs in the sync and MCP layers) |

The Linux binaries are built on Ubuntu 22.04 and need **glibc ≥ 2.35** (Ubuntu 22.04+, Debian 12+, Fedora 36+). RHEL 9 and its rebuilds ship 2.34 and are not covered: build from source there.

## Windows, inside WSL2

Since 0.7.2-beta.1 Engramma runs on Windows as the **Linux binary inside WSL2**, the Linux that Windows ships. Set up WSL2 with Ubuntu first — Microsoft's installer, run once in PowerShell as administrator ([the steps](https://github.com/homun-app/engramma/blob/main/docs/windows.md#1-install-wsl2)); then, in the Ubuntu terminal, the same command as on Linux:

```sh
curl -LsSf https://homun.app/engramma/install.sh | sh
```

- **Keep the memory in the Linux home** (`~/.engramma`, the default). A memory on the Windows drive (`/mnt/c`) works, but its file locks are not reliable there: Engramma says so on stderr.
- **The app opens in the Windows browser**: `engramma app` uses `wslview` when it is installed, else `explorer.exe`. WSL2 forwards `127.0.0.1` to Windows, so the browser reaches the server inside WSL.
- **`connect` reaches the apps installed on Windows** — Claude Desktop, Cursor, VS Code, Codex and the ChatGPT app, Gemini CLI — beside the ones inside WSL. Their entry starts Engramma inside WSL through `wsl.exe`, with an identity of its own, such as `cursor-windows`. Restart Claude Desktop and ChatGPT after connecting.

The whole guide, with what to do when the browser does not open or `connect` cannot see the Windows side: [docs/windows.md](https://github.com/homun-app/engramma/blob/main/docs/windows.md) in the repository. A native Windows build is not planned for the next releases.

## macOS, said honestly

The binaries are not signed. A binary installed with the `curl` command above does **not** get the quarantine attribute, so Gatekeeper does not block it — the terminal installer is the recommended road. A tarball downloaded **from the browser** does get it; if you go that way, clear it once:

```sh
xattr -d com.apple.quarantine /path/to/engramma
```

Signing and notarization need an Apple Developer certificate as a repository secret — a decision still open.

## Build from source

Requires Rust 1.95 (edition 2024):

```sh
git clone https://github.com/homun-app/engramma.git
cd engramma
cargo build --release -p engramma-cli
# binary: target/release/engramma
```

`Cargo.lock` pins every dependency (add `--locked` to build exactly those); the first build downloads them from crates.io.

## Where your data lives

Everything Engramma writes stays under one data root, `~/.engramma` by default. Set `ENGRAMMA_ROOT` to put it somewhere else — the whole of this documentation assumes you did, when it shows a command with `--root`:

```console
$ export ENGRAMMA_ROOT=~/engramma-demo
$ engramma init
initialized: /home/you/engramma-demo
```

Inside the root: `cells/<name>.sqlite` (one file per memory space), `config.json` (the embedder), `models` (the embedding model, unless `ENGRAMMA_MODEL_DIR` says otherwise), `oauth.db` (the grants of the HTTP server), `device.key` and `devices.db` (sync).

## Uninstall

```sh
engramma self uninstall
```

It asks everything first — the plan, the search model, the memory — and touches nothing until the last answer: Ctrl-C at any question stops it all. Then it disconnects every assistant it connected (the hooks of Claude Code with them), removes the search model, and removes the binary last. **Your memory stays** unless you say otherwise: asked to delete it, it shows what would go — the notes and proposals of each cell, the size, the other devices it syncs with — offers an export to `~/engramma-export` first, and asks you to type `delete`. `--yes` takes the defaults without asking and never deletes the memory; `--delete-memory` does, `--keep-model` keeps the model. It refuses while `engramma app` or a sync service runs on the memory.

A binary the installer did not put there (`cargo install`, a build of the source) has no receipt: the rest is done, the binary stays, and the command says how to remove it. The notes are plain Markdown with a header; `engramma export` writes them to a folder whenever you want ([import and the vault](/docs/engramma/import-and-the-vault/)).
