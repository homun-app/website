---
title: Core concepts
description: The pieces of Homun (bots, teams, the bots' computer, apps, skills, approvals, routines, memory and models) and how they fit together.
---

## Bots

A **bot** is an assistant with one job. It has a name, a look, a description, a model, and its own chat. Bots keep working when you close the window: Homun keeps running in the background and finishes what it started.

One job per bot works better than one bot for everything: each bot keeps a focused memory and its own skills, and they all work in the same contained computer. One of them is your **main contact**: it answers you and coordinates the others.

## Teams

A **team** groups several bots under a **coordinator**. You write to the team, the coordinator answers and brings in the others, and you get one result. For work that has to meet precise conditions, you can assign a **mission**. See [Teams](/guides/teams/).

## The bots' computer

The bots share **one contained computer**: a box separate from your system with a browser, a terminal and files. Each bot has its own home folder inside it. When a site has no app connection, the bot can open the browser and do the job there. You can watch the screen and take over, for example to sign in. See [The bots' computer](/guides/local-computer/).

## Plugins

A **plugin** connects your bots to a service you use: Gmail, Calendar, Trello, Slack and a thousand more, plus any MCP server. You connect it once and decide which bots use it and what they may do with it. See [Plugins](/guides/connectors/).

## Skills

A **skill** is a recipe: how to do a piece of work the way you like it. You can write one, import one, or ask a bot to save what it just did as a skill. See [Skills](/guides/skills/).

## Approvals

You decide how much a bot may do on its own: **Ask for approval**, **Approve for me** or **Full access**. Messages to other people are prepared as **drafts** that wait for you. See [Approvals & safety](/guides/security/).

## Routines

A **routine** is a request that starts by itself: at a time, such as every weekday at 8:00, or when something happens, such as an email arriving or a price changing. See [Routines](/guides/automations/).

## Memory

Bots remember facts and rules between conversations, with the source and the date of each one. Memory runs on [Engramma](/docs/engramma/), Homun's memory engine. See [Memory](/guides/memory/).

## Models

Each bot uses a model you choose: an online provider, a model on your Mac or your network, or the model built into Homun that runs entirely on your machine. The built-in one suits simple tasks: for real work, use an online model. See [Models](/guides/models/).

## The Library

The **Library** gathers what your bots do: their jobs, their routines, and the documents, charts and files they prepare, which you can search, compare by version and export. See [Bots & chat](/guides/chat/#the-library).
