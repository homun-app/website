---
title: Getting started
description: Install Homun, follow the guided setup, and meet your first bot.
---

## Install

1. Download Homun from the [homepage](/#download). It picks the installer for your
   system. The [Download](/guides/download/) page says what you need.
2. Open the `.dmg` and drag **Homun** into `Applications`. The app is signed and
   notarized.
3. Open Homun from `Applications`.

Keep Homun in `Applications`: from anywhere else, such as the disk image or `Downloads`,
updates cannot be installed. If it is in the wrong place, Homun offers to move itself.

## The guided setup

The first time you open Homun, a short guide takes you from nothing to a working bot. You
can skip a step with **Skip for now** and come back to it later.

1. **You.** Give your first bot a name and a look: a shape (Arch, Capsule, Wave, Circle
   or Gem) and a colour. This bot is your main contact: it answers you, works for you and
   coordinates the others.
2. **Model.** Choose the brain of your bots. Connect an online provider with an API key,
   which the guide tests right there, pick Ollama if it is on your Mac, or download
   the model built into Homun. The built-in model suits simple tasks: for real work, use an
   online one. Some models listed by Ollama run in Ollama's
   cloud: the guide tells you which. See [Models](/guides/models/).
3. **Computer.** Homun prepares the bots' computer. It downloads Apple's tool from GitHub
   (170 MB, signed by Apple) and the Linux system Apple recommends. Keep about 19 GB
   free: most of it comes back at the end. Apple's installer
   opens and asks for your Mac password. See [The bots' computer](/guides/local-computer/).
4. **Permissions.** Choose how much your bot may do on its own:
   - **Ask me first**: it reads, searches and works in its own computer by itself. Before
     acting outside it, it asks you.
   - **Do what I ask**: it does by itself what your request needs, and still asks for
     money, messages to new people, deletions and anything outside the request. This choice
     needs a model that checks the actions.

   You can change this at any time in **Settings › Approvals**. See
   [Approvals & safety](/guides/security/).
5. **Ready.** **All set** means you can start. If the last page says **Only the model is
   missing**, the bot cannot answer yet: choose a model there, or later from the chat.

To resume the steps you skipped, open **Settings › General › Initial guide**.

## Your first conversation

Your bot asks what you want to start from and suggests a few first jobs that need no
connection, such as a polite payment reminder or a checklist for the week. Pick one, or
write your own request as you would to a person:

- *"Compare the three venues on this list and tell me which one fits 40 people."*
- *"Write a polite message to move Thursday's meeting."*
- *"Every weekday at 8, sort my inbox and draft replies to what can't wait."* This one
  needs your mail connected in [Plugins](/guides/connectors/).

To add another bot, press **New** in the sidebar. See [Bots & chat](/guides/chat/).

## Closing and quitting

**Closing the window** does not stop anything: bots and routines keep working, and Homun stays in
the menu bar.

**Quitting** Homun turns off bots, routines and the bots' computer. If a bot is working, Homun
tells you which one and asks:

- **Continue in the background**: the window closes and the bot goes on;
- **Quit and resume later**: the work stops and resumes when you open Homun again;
- **Cancel**.

You get the same question when you shut down the Mac. If you don't answer within 30 seconds,
Homun saves and quits. While Homun is closed, no routine runs.

## Updates

Installed in `Applications`, Homun checks for new versions by itself. When one is
available it tells you and shows what changes. Nothing downloads until you choose to, and
you can restart then or install when you quit. **Settings › General › Version and
updates** has **Check for updates**, and next to it you can turn on **Get pre-release
versions**.

## Next

- [Core concepts](/concepts/): how bots, teams, plugins and approvals fit together.
- [Plugins](/guides/connectors/): connect the apps your bots will use.
