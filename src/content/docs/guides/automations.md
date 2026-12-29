---
title: Routines
description: Work that starts by itself, at a time or when something happens, created by you or suggested by Homun.
---

A **routine** is a request that starts by itself: every weekday at 8:00, on the first of
the month, or when an email arrives. The bot does the work as if you had just asked, and
the chat shows a small line with the name of the routine.

## Creating a routine

- **Ask for it**: *"Every weekday at 8, sort my inbox."* The bot shows one card with the
  name, the schedule and the request. Allow it and the routine is active,
  and shows in the bot's **Routines** tab.
- **From the bot's panel**, from the **Library** or from **Settings › Routines**: press **New routine**.
- **From your chats**: in **Settings › Routines**, **Suggest from chats** makes the bot read
  its chat again with its model and propose routines. You check each one before it starts.

A routine can use its own model, different from the bot's.

## When it starts

| Start | What it does |
| --- | --- |
| **At a time** | Every hour, day, weekday, week or month, exact or within about 15 minutes, or a cron expression. |
| **An email arrives** | For every new email, or only for those you describe, if the mail connection allows it. |
| **Calendar** | A set time before an event. |
| **A file changes** | One file, or all the files with an extension, in a folder linked to the bot. |
| **A price changes**, **An item is back in stock** | From a list read through a connector. |
| **A connector has news** | When a read-only tool of a connector returns something new. |
| **A web call** | A local address with a token, also with filters for GitHub events. |
| **When I return to the computer** | After a long absence. |

For files, prices and news, the first check only records the starting point and does not
start the work.

## Managing routines

![The list of routines, each with its bot, its time and a switch](../../../assets/guide/routines-en.webp)

The **Library** and **Settings › Routines** show the routines of all bots, as a **List** or in a **Calendar**,
with the next start, the last success, and pause and resume. The panel of each bot shows
its own.

If your Mac was off, Homun was closed or the bot was busy at the set time, the routine runs once as soon as
it can and says it is late. If the next time is close, it skips to that one. For a routine
that checks sources through a connector, Homun can pause it after 5 failed calls in a row
and tell you why.

## What a routine may do

A routine follows the same [approvals](/guides/security/) as a chat, with one difference:
a consent given with **Always allow** in chat does not automatically apply to commands on
your Mac started by a routine. The card has a separate choice, **including in routines**,
and **Settings › Approvals › Mac commands in routines** shows what you allowed.

On websites a routine can use a search box. Other forms ask you.

## When results arrive

Results that are ready arrive right away, with a notification. **Settings › General ›
When to deliver** lets non-urgent messages wait: **Right away**, **Morning** or **Working
hours**. The time zone is in the same place.

## When you are away

Under **Settings › Data and computer › Advanced**:

- **A look when you are back**: after some hours away, the bot checks what changed and
  tells you;
- **Routine pause**: after some days away, routines pause, and the bot offers to resume
  them when you return.
