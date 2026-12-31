---
title: Architecture
description: The parts of Homun 0.3 and how they fit together.
---

Homun 0.3 is a desktop app. Everything that keeps your bots running lives on your
computer. A few things reach the network on their own, such as update checks and the free
web search a bot uses. The rest depends on your choices.

## The parts

| Part | What it does |
| --- | --- |
| **The app** | The window you use: chats, teams, the Plugin page, settings. |
| **The background process** | A second process of the same executable, the daemon, keeps bots, routines and teams running when the window is closed. Quitting Homun stops it. While the app is open, Homun sits in the menu bar. |
| **The agent loop** | For each request: the model answers, asks for tools, each tool call goes through approvals, results go back to the model, until the work is done. |
| **The transcript** | Every chat is a sequence of events (messages, tool calls, results, approvals) saved in a local SQLite database. |
| **The bots' computer** | One contained box shared by every bot, run by Apple container or Docker, with a browser, a terminal and files. Each bot has its own home inside. |
| **Plugins** | Direct connections, servers in the sandboxed computer, Composio and your own MCP servers, exposed to bots as tools. |
| **Memory** | [Engramma](/docs/engramma/), a local engine written in Rust, with notes, sources, history and quarantine. |
| **The Vault** | Encrypted secrets and logins. The key is protected by the system keychain. |
| **Models** | Online providers, local servers, and the built-in model, behind one interface. |
| **Updates** | Signed releases from GitHub, with release notes shown before you install. |

## Where things run

- **On your computer**: the app, the background process, the transcripts, the memory,
  the Vault, the Library, the bots' box, and the built-in model if you install it.
- **On services**: the online models and the plugins you choose, the free web-search
  services when a bot searches, GitHub for updates, skills and plugins, and the downloads
  you start, such as the bots' computer and the built-in model.

## Source code

Homun is open source under the [GNU AGPL, version 3 or later](/license/). The code is on
[GitHub](https://github.com/homun-app).
