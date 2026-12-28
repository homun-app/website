---
title: Memory
description: What a bot remembers between conversations, where each memory comes from, and how to correct or forget it.
---

Bots remember facts and rules between conversations: that a client signs only annual
contracts, how you like your reports, who to copy on invoices. Memory runs on
[Engramma](/docs/engramma/), Homun's memory engine, and stays on your computer.

## What a memory looks like

Every memory is a short note. Open it and look at **Why do I know this?**: you see whether
you told the bot, the bot inferred it, or it came from external content, with the date and
a link to the conversation. When something changes, the earlier text stays under **Previous
versions**.

Memories belong to one bot, or are **shared** by every bot. Some are **always at hand**,
the others are **looked up when needed**.

## Opening a bot's memory

In the bot's settings, open **Memory**. You can search, choose between the notes of this
bot and the shared ones, and see which are **Active**, **To confirm** or **Deleted**.

## Waiting for confirmation

What a bot learns while reading the web or other external content does not enter its memory
directly. It waits under **To confirm** until you confirm it. A page cannot plant a memory
by itself.

## Correcting and forgetting

You can edit a memory, or simply correct the bot in chat: it keeps the correction for next
time. A deleted memory moves to **Deleted**, where you can restore it or **Forget forever**.
Forgetting erases the text and cannot be undone.

## Search by meaning

Out of the box, memory search works on text and on the links between notes. To find a note
even with different words, download the model for **Search by meaning** (about 400 MB) from
the Memory page. You can remove it from **Settings › Data and computer › Disk space**.

## Copies before an update

When a new version of Homun updates the memory format, it first makes a copy of the memory
on your Mac. The Memory page lists the most recent copies. They cannot be restored from
there, because an old copy could bring back permissions you have revoked. To keep a copy of
your own, see [Your copy](/guides/your-copy/).

Read more in the [Engramma docs](/docs/engramma/how-it-works/).
