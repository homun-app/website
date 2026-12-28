---
title: Install
slug: docs/engramma/install
---

> **Already have a memory?** [Read the upgrade steps](#upgrading-a-v1-archive) before installing. The short installer stops when it detects an existing installation. Custom roots may go undetected.

On Windows, see [Windows](#windows) below. On macOS and Linux, Engramma ships as a single `engramma` binary. The shell installer downloads the right archive for your platform, checks its sha256, and puts the binary in cargo's bin directory (`$HOME/.cargo/bin`, created if missing).

```sh
curl --proto '=https' --tlsv1.2 -LsSf \
  https://github.com/homun-app/engramma/releases/download/v0.8.0-beta.9/engramma-cli-installer.sh | sh
```

The URL names the version on purpose: GitHub's `releases/latest` link skips prereleases, so while only `-beta` versions exist it points at nothing. Newer versions are on the [releases page](https://github.com/homun-app/engramma/releases).

Or the short form: the same installer through the site's address, which then hands the terminal to `engramma setup` — the guided first run. It creates your memory in `~/.engramma`, connects the assistants it finds, to read only ([connect your assistants](/docs/engramma/connect/)), offers the hooks of Claude Code, downloads the search model (once, about 420 MB), and offers to keep Engramma running in the background, so the app is one click away with no terminal open:

```sh
curl -LsSf https://homun.app/engramma/install.sh | sh
```

The setup reads the terminal, not the pipe: the pipe feeds `sh` only. Without a terminal (CI, a container) the script installs, prints the command to run, and exits; `sh -s -- --no-setup` (or `ENGRAMMA_NO_SETUP=1`) installs without the setup. Installed with the long form, run `engramma setup` yourself — it can be run again whenever you like, and says what is already in place.

To let the assistants also propose notes, install with `--no-setup` and run `engramma setup --propose`: on a new memory it asks where you decide what is kept, in the chat or in the app. On a memory that is already there, use `engramma connect --propose` and [open the memory to proposals](/docs/engramma/policies-and-reviewers/).

## Upgrading a v1 archive

If an older version reports `legacy or invalid registry`, leave `grants.db` intact. The guided upgrade requires a valid v1 registry on a trusted local computer. Rehearse on synthetic data first.

1. Stop assistants, hooks, services, automatic restarts and replication. Keep a separate protected backup.
2. Install 0.8.0-beta.9 with the versioned installer above, without setup. From outside the archive, run `engramma app` in a terminal.
3. Check the path, size and cell count. Press Enter to cancel. **Typing `y` authorizes permanent retirement of v1** after the backup is verified. The new memory opens at the same path.

The adjacent `.engramma-upgrade-…` folder holds the verified `backup` and, on success, the retired `previous` archive. **Keep both private. They contain plaintext keys and settings.** Only cells, referenced originals and the permissions registry move into active use. Access is suspended. Review permissions and configure connections, settings and sync again. The service stays stopped.

`engramma self update` also offers the migration before it checks for updates. With `--check` it skips it. If activation is interrupted after retirement, keep services stopped and use `recover-archive` with the verified backup and a fresh destination. Never remove a lock file to force the archive open.

## Manual migration to a different path

For a separate destination, replace ./old with your existing root and choose unused paths for the new root and backup.

### Before you begin
1. Close assistants, hooks, apps and services. Suspend automatic restarts and replication.
2. Run the commands from a directory outside the memory.
3. Choose two new, distinct paths, in existing private directories, outside the source.

### 1 · Preview
Lists source cells and size. Does not modify the archive.

```sh
engramma --root ./new migrate-archive ./old --backup ./backup
```

### 2 · Apply and retire
**This permanently retires the source.** Verify the paths and keep all processes stopped. The command checks both copies before retirement.

```sh
engramma --root ./new migrate-archive ./old --backup ./backup --apply-and-retire
```

### What the procedure does
- Checks space, open files (via system `lsof`) and the absence of pending writes. Rejects links, special files and non-UTF-8 internal paths.
- Estimated space: one full copy per destination plus 64 MiB per volume. **Space is not reserved.**
- Requires local filesystems with reliable SQLite locking.
- The process check is a point-in-time snapshot: you must still prevent restarts during the pass.

### When done
- Use the new root explicitly. Review permissions and configure new keys.
- Client entries and default paths remain unchanged. No redirection or restart is automatic.

### If interrupted
1. Keep services stopped. A folder with `.migration-pending` is locked: **do not manually remove** that file, SQLite files or temporary directories.
2. Check the state:

```sh
engramma --root ./old grants list
```

Next steps
- **Registry still v1** → repeat the migration from the source using two new paths.
- **Retired and destination locked** → use `recover-archive` on the verified copy, targeting another new path.
- **Unclear state** → keep all copies and stop.

No automatic restore of old authorisations. Never replace the files of an open memory.

## Updates

On a terminal, Engramma says when a newer version is out — `engramma <new> is out (you have <old>) — engramma self update` — and, when the new version changes the sync rules, that every device must update. `engramma self update` installs it with the installer of the release, in the same place; `engramma self update --check` only says whether there is one. A binary that the installer did not put there (`cargo install`, a build of the source) has no receipt: `self update` says so and names the command to use instead. What the check sends, and how to turn it off: [privacy](/docs/engramma/privacy/).

**Coming to 0.8.0-beta.9 from an earlier version**, run `engramma connect` again for the assistants already connected, and restart each of them one last time. From then on a permission you give or take back holds from their next call, with no restart. Until then they work as before, within the memories of their old entry.

## Platforms

| Platform | Status |
|---|---|
| macOS arm64 (Apple Silicon) | **shipped** — verified locally on Apple Silicon; the release binary was exercised by hand (`init`, `add`, `search`, `verify`, MCP handshake) |
| Linux arm64 (glibc) | **shipped** — built on a native arm runner; test suite in CI; the binary exercised by hand in Docker |
| Linux x86_64 (glibc) | **shipped** — test suite in CI; the binary exercised by hand in Docker |
| Windows (x86_64) | **shipped from 0.8.0-beta.8**, signed from 0.8.0-beta.9 — new; test suite and installer in CI on Windows ([below](#windows)) |
| Windows (WSL2) | **runs the Linux binary inside WSL2** — a weekly CI job runs the release-built binary inside WSL; the app and the assistants tried by hand ([below](#windows-inside-wsl2)) |
| macOS Intel | not shipped — outside the release matrix |

The Linux binaries are built on Ubuntu 22.04 and need **glibc ≥ 2.35** (Ubuntu 22.04+, Debian 12+, Fedora 36+). RHEL 9 and its rebuilds ship 2.34 and are not covered: build from source there.

## Windows

From 0.8.0-beta.8 Engramma runs on Windows itself, x86_64. Windows 11 on ARM runs the same program. It is new there: tell us what does not work. In PowerShell, not as administrator:

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://github.com/homun-app/engramma/releases/download/v0.8.0-beta.9/engramma-cli-installer.ps1 | iex"
```

Then open a **new** terminal and run the guided setup:

```powershell
engramma setup
```

- **The programs are signed from 0.8.0-beta.9**, by the maintainer's Certum certificate for open source developers: Properties > Digital Signatures shows it. SmartScreen may still warn about a new version until enough people have run it.
- **It can stay on in the background** without a black window: `engramma service install` starts it when you sign in, with no administrator.
- **`engramma self update`** compares the sha256 and puts the old programs back if one cannot be changed. The PowerShell installer does not compare the sha256.
- **Not there yet:** text recognition in scanned PDFs and pictures. A memory on a FAT or exFAT drive is refused.

The memory is in `%USERPROFILE%\.engramma`, apart from the one inside WSL2: use one of the two. The whole guide: [docs/windows.md](https://github.com/homun-app/engramma/blob/main/docs/windows.md).

## Windows, inside WSL2

Since 0.7.2-beta.1 Engramma runs on Windows as the **Linux binary inside WSL2**, the Linux that Windows ships. Set up WSL2 with Ubuntu first — Microsoft's installer, run once in PowerShell as administrator ([the steps](https://github.com/homun-app/engramma/blob/main/docs/windows.md#1-install-wsl2)); then, in the Ubuntu terminal, the same command as on Linux:

```sh
curl -LsSf https://homun.app/engramma/install.sh | sh
```

- **Keep the memory in the Linux home** (`~/.engramma`, the default). A memory on the Windows drive (`/mnt/c`) works, but its file locks are not reliable there: Engramma says so on stderr.
- **The app opens in the Windows browser**: `engramma app` uses `wslview` when it is installed, else `explorer.exe`. WSL2 forwards `127.0.0.1` to Windows, so the browser reaches the server inside WSL.
- **`connect` reaches the apps installed on Windows** — Claude Desktop, Cursor, VS Code, Codex and the ChatGPT app, Gemini CLI — beside the ones inside WSL. Their entry starts Engramma inside WSL through `wsl.exe`, with an identity of its own, such as `cursor-windows`. Restart Claude Desktop and ChatGPT after connecting.

The whole guide, with what to do when the browser does not open or `connect` cannot see the Windows side: [docs/windows.md](https://github.com/homun-app/engramma/blob/main/docs/windows.md) in the repository.

## Apple Silicon and Gatekeeper

Starting with 0.8.0-beta.2, the Mac executable is signed with Developer ID and notarized by Apple. Gatekeeper may need internet access on first launch to check the ticket. The archive also has an independent [maintainer signature](https://github.com/homun-app/engramma/blob/v0.8.0-beta.9/docs/macos-release.md).

If macOS blocks the executable, check your connection and [download the current release](https://github.com/homun-app/engramma/releases/tag/v0.8.0-beta.9) again. Keep Gatekeeper enabled.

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
Next: engramma connect
```

Inside the root: `cells/<name>.sqlite` (one file per memory space), `blobs` (the originals of your documents), `grants.db` (who may do what), `.agent-keys` (the private key files of your assistants), `config.json` (the embedder), `oauth.db` (the grants of the HTTP server), `device.key` and `devices.db` (this device and its sync). The search model stays outside, in `~/.cache/engramma/models`, unless `ENGRAMMA_MODEL_DIR` says otherwise. The folder holds private keys: keep it, and its backups, to yourself.

## Uninstall

```sh
engramma self uninstall
```

It asks everything first — the plan, the search model, the memory — and touches nothing until the last answer: Ctrl-C at any question stops it all. Then it disconnects every assistant it connected (the hooks of Claude Code with them), removes the search model, and removes the binary last. **Your memory stays** unless you say otherwise: asked to delete it, it shows what would go — the notes and proposals of each cell, the size, the other devices it syncs with — offers an export to `~/engramma-export` first, and asks you to type `delete`. `--yes` takes the defaults without asking and never deletes the memory; `--delete-memory` does, `--keep-model` keeps the model. It refuses while `engramma app` or a sync service runs on the memory.

A binary the installer did not put there (`cargo install`, a build of the source) has no receipt: the rest is done, the binary stays, and the command says how to remove it. The notes are plain Markdown with a header; `engramma export` writes them to a folder whenever you want ([import and the vault](/docs/engramma/import-and-the-vault/)).
