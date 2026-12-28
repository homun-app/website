---
title: Skills
description: Recipes that teach a bot how to do a piece of work your way.
---

A **skill** is a recipe: the steps, the format and the details for a piece of work, done
the way you like it.

## Where skills come from

Open **Plugin** from the sidebar and choose **Skills**.

- **You write them**: press **Add** and choose **Create a skill**, or **Create with a bot**,
  which opens the chat with your request ready.
- **A bot saves them**: after a job that went well, ask the bot to save it as a skill. It
  shows the proposal on a card, and you allow it or deny it.
- **The catalog**: a curated list of skills to browse by category, downloaded from GitHub at
  the exact version the catalog names.
- **Your other apps**: **Import skills** looks for the skills already on your Mac, from apps
  such as Claude Code, Codex, Cursor or ZCode. You can copy them into Homun, or link the
  original folder in read-only mode. Only text files are imported and no script is run.
- **GitHub and Claude Code plugins**: a plugin in the Claude Code format can carry skills
  and MCP servers. Homun imports only those: the plugin's hooks and commands never run.

Imported skills **arrive switched off**. Choose the bots that will use them and turn them
on.

## Using and changing skills

Bots choose the right skill on their own when a request matches it. Some skills run only
when you call them with **/** in the chat.

Each skill says where it comes from. Skills from GitHub can be updated from there: Homun
shows which files change first, and warns you if you had edited the skill. The last 10
versions are kept.
