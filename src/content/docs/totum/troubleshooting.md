---
title: "When something doesn't work"
description: "The most common problems, and what to try first."
slug: docs/totum/troubleshooting
---

## The phone can't reach the Mac

Check these, in order:

1. The Mac is on and awake.
2. Totum is open: you see it in the menu bar.
3. The phone and the Mac are on the same Wi-Fi. Guest networks often keep devices apart.
4. In Totum's settings on the Mac, **Let phones connect over the network** is on.
5. If you use a VPN on only one of the two, turn it off and try again. To use Totum through a VPN, see [Away from home](/docs/totum/away/).

## The phone says that the Mac went to sleep

Wake the Mac. To avoid it next time, see [Battery and a Mac that stays awake](/docs/totum/battery/).

## The pairing code doesn't work

It lasts two minutes: ask for a new one. If the camera can't read it, use the [short code](/docs/totum/pair/).

## A chat doesn't show up

- Claude Code: restart the session if it was open before you connected Totum.
- ZCode: quit it and open it again.
- Gemini CLI and Goose: Totum shows the chats it started.
- Any agent: check in **Agents** that it says **Connected**.

## An agent isn't in the list

Check that it is [one of those Totum connects](/docs/totum/agents/), then choose **Rescan** in **Agents**. If it needs a sign-in, do it in the agent first.

## I can't start a job from the phone

- The phone needs the permission **Also let this phone start new sessions**. See [Pair your phone](/docs/totum/pair/).
- The project's folder must be listed in **Projects** on the Mac.
- With Claude Code, Droid and Hermes you can't start jobs from the phone.

## The phone and the Mac have different versions

If Totum says that the versions don't work together, update both.

## Ask for help

On the Mac open **Diagnostics** and choose **Export report…**. The report doesn't contain your messages, your folders' paths or your keys. Send it to [hello@homun.app](mailto:hello@homun.app) and tell us what you were doing.
