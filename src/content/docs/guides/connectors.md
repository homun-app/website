---
title: Plugins
description: Connect Gmail, Trello, Slack and a thousand other apps, or any MCP server, and decide what bots may do with each one.
---

Open **Plugin** from the sidebar: connectors and skills live there. You connect a service
once, then choose which bots use it.

## Connecting a service

Find it in the list and press **Connect**. For each service Homun prefers the most direct
route, in this order:

1. **The provider's server** (direct MCP): Homun talks to the service from your computer,
   with no intermediary. Notion, Linear, Cloudflare, Sentry and Stripe work this way.
2. **In the sandboxed computer**: a verified server that runs in the
   [bots' computer](/guides/local-computer/).
3. **Via Composio**, only for services that have neither of the two. Sign-in and actions go
   through Composio's servers, not only through your Mac. You sign in with a Composio
   account, which has a free plan, with no key to create.

The card of each plugin says where its data goes. If a connection stops working, the card
says why and how to fix it.

## More than one account

You can connect several accounts of the same app, for example a work and a personal Gmail.
Each has its own name, and bots know which one they are using. Draft cards show the account
a message will leave from.

## What bots may do with a plugin

On the plugin's card, under **Permissions**, there are three groups: **Read-only**,
**Writing** and **Other**. For each one choose **Always**, **Ask** or **Block**. The choice
applies to every bot that uses the plugin.

Two protections stay in place whatever you choose. Messages to other people become
[drafts](/guides/chat/#drafts). And after a bot has read content from outside, such as a web
page or an email, writing actions ask again even if you had allowed them.

## MCP servers

From **Add** you can add your own server: a local command or an address. Keys are saved
encrypted, and you can test the connection. You can also search the public MCP registry, or
use **Import from other apps** to bring in the servers you already use in Claude Code,
Claude Desktop, Codex, Cursor, Gemini CLI, VS Code, Windsurf or ZCode.

**Read-only APIs** lets you load a local OpenAPI or GraphQL file and enable single read
operations. The preview does not contact the service, and every request asks for your
approval.

## No connection? The browser

When a site has no plugin, the bot can open the browser on the
[bots' computer](/guides/local-computer/) and do the job there.
