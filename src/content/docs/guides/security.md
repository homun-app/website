---
title: Approvals & safety
description: When a bot asks before acting, how drafts and the Vault protect you, and where your data lives.
---

Homun lets bots do real work, so the defaults lean toward asking. You decide how much a bot
may do on its own.

## How much they do on their own

**Settings › Approvals** has three levels. They apply to all bots, and each bot can have
its own:

- **Ask for approval**: the bot asks before actions with effects outside its computer, such
  as sending, writing to a service or acting on your Mac, except where you already gave
  permission. Reading does not ask.
- **Approve for me**: a model checks each action against your request. It goes ahead when it
  can verify the request, and asks you when in doubt. It needs a model
  [for approvals](/guides/models/#choosing-the-model).
- **Full access**: the bot acts without confirmation, even when changing data. Homun asks
  you to confirm this choice. Blocks and mandatory protections remain, and outgoing drafts
  still wait for you.

Inside the [bots' computer](/guides/local-computer/) commands and files do not ask, whatever
the level, because it is isolated from your Mac.

## Requests

Before an action that needs you, the bot shows what it wants to do and why. You find the
request above the message box, in **To approve** in the sidebar and in the notifications.
A job asks
only once, in the chat of its bot. You can **Allow once**, **Deny**, or open **More choices**. Depending on the action, these
include:

- for this turn, until the bot finishes the current request;
- for 10 minutes, on a site or an app;
- for this mission, for the whole team, for 8 hours;
- always, for this bot or for all of them, on a site, or for the reads of a server.

A request is valid for **30 minutes**. After that it counts as a no and nothing is done:
**Resume** makes the bot ask again. With **Snooze for an hour**, the request leaves the page
and comes back later.

If the bot read content from outside before asking, the request says so: check that this is
really what you want.

**To approve** has three tabs: **Waiting for you**, **Already decided** with past decisions and
who or what decided, and **Permissions** with what bots do without asking because you allowed it.
**Remove** takes a permission away, and the bot asks again the next time.

Messages to other people become [drafts](/guides/chat/#drafts).

## Your rules

- **Continue on your own when…** widens what goes through by itself.
- **Stop and always ask me when…** always wins over the others.
- **Per-tool rules** set a tool to **Always allowed**, **Asks first** or **Block**, also for
  a single command. A block on a command also applies with its path in front, but it does not
  stop a copy under another name or a script that does the same thing.

Bots can propose a rule. You decide.

**Saved consents** lists the same permissions as **To approve**, each with **Revoke**. A
consent for a command on your Mac applies in [routines](/guides/automations/) only if you
chose so.

## The Vault

The **Vault** keeps logins for sites, also with the key for one-time codes, secrets such as
API keys, and contacts. Values are encrypted on your Mac, with a key protected by the
Keychain. They cannot be read back, only replaced.

Bots see the **names** of logins and secrets, never the values, and ask for your consent to
use them. Homun fills in the value at the last moment and removes it from any output.
Contacts are visible to bots, because drafts need them. When a bot signs up to a site for
you, the password is generated and saved in the Vault. If you change a login or a contact,
bots ask again even where you had chosen always.

**Chat protection**, in the same section, encrypts the messages of your chats and teams. It
is optional. Save the recovery key somewhere else: if you lose both the key and access to
the device, you lose the chats. Attachments, documents, memory, logs and earlier copies may
stay unencrypted.

## Your data

Bots, chats, memory, routines and the Library live on your computer. What reaches an online
service depends on your choices:

- the [model](/guides/models/) you pick: with a model on your Mac or your network,
  conversations stay there;
- the [plugins](/guides/connectors/) you connect: each card says whether it talks to the
  service directly or passes through Composio's servers;
- web searches: bots use free search services when there is none with a key. You can turn
  them off in **Settings › General › Web search**;
- the sites a bot opens, which see its visit.

You can take everything with you: see [Your copy](/guides/your-copy/).

Homun 0.3 is open source under the [Apache-2.0 license](/license/), so you can read how all
of this works.

## Website analytics

This website uses Umami Cloud to measure aggregate page views and selected interactions,
such as download attempts, outbound GitHub links, and roadmap participation. The website
analytics do not receive data from the Homun app (conversations, prompts, or files) and
Homun does not use them to identify individual visitors.

For the controller, provider, retention, and rights information, read the [website privacy notice](/privacy/).
