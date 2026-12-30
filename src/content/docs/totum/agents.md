---
title: "Connect your agents"
description: "What you can do from the phone with each agent, and how to connect it."
slug: docs/totum/agents
---

Totum finds the agents already on your Mac. In **Agents** choose **Connect…** next to one. If one is missing, install it and choose **Rescan**.

Each agent keeps using your own account with its provider.

| Agent | Follow | Permissions | Questions | Write | Start |
| --- | --- | --- | --- | --- | --- |
| Claude Code | Yes | Yes | Yes | No | No |
| Codex | Yes | Yes | Yes | Yes | Yes |
| OpenCode | Yes | Yes | Yes | Yes | Yes |
| ZCode | Yes | Yes | Own chats | Own chats | Yes |
| Qoder CLI | Yes | Yes | No | Yes | Yes |
| Gemini CLI | Yes | Yes | No | Yes | Yes |
| Goose | Yes | Yes | No | Yes | Yes |
| Factory Droid | Yes | No | No | No | No |
| Hermes Agent | Yes | No | No | No | No |

**Own chats** means the chats you started from the phone. To start jobs, the phone also needs [that permission](/docs/totum/pair/#what-the-phone-can-do).

## Claude Code

Totum adds its plugin to Claude Code. From the phone you read conversations, approve or refuse permissions and answer Claude's questions. To start a chat or write a new message, use your computer.

Sessions that were already open show up after you restart them.

## Codex

Totum uses the Codex inside the ChatGPT app, so you need that app. You see your Codex chats, continue them and start new ones.

If a chat is open in the ChatGPT app, your message joins Codex's queue there, and you answer its permissions in the app.

## OpenCode

You need version 2 or later. Totum adds its plugin, and from the phone you can do everything in the table, or stop the agent.

## ZCode

Totum adds its plugin to ZCode. In chats you opened in ZCode you can approve permissions from the phone, and you answer questions in ZCode.

If a chat was already open, quit ZCode and open it again to see its questions and last message.

## Gemini CLI

Sign in once from the terminal. Totum follows the chats it starts, not the ones you opened in the terminal before.

## Goose

Totum uses the provider you already set up in Goose. macOS may ask for access to the Keychain: choose **Always Allow** if you don't want to be asked every time.

If Goose's rules always allow some tools without asking, Totum only shows its state.

## Qoder CLI

Run `qodercli login` in the terminal first.

## Factory Droid and Hermes Agent

You see their sessions and state. Totum doesn't send them commands, because we couldn't verify that they always ask before acting.

## Disconnect an agent

In **Agents** choose **Disconnect**. Totum removes what it had added.
