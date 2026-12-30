---
title: "Away from home"
description: "Use Totum when the phone is not on the same Wi-Fi as the Mac."
slug: docs/totum/away
---

At home the phone talks directly to the Mac over Wi-Fi. Away from home, in this first version, you use a VPN that has both of them on it.

## With a VPN

1. Put the Mac and the phone on the same VPN. It has to let the two devices reach each other.
2. On the Mac, in Totum's settings, turn on **Also over a VPN**.
3. Open Totum on the phone once while you are at home, so it learns the new way to reach the Mac.
4. Leave home, or turn off Wi-Fi, and open Totum with the VPN on.

What you read and write stays encrypted between the phone and the Mac here too.

## With a server of your own

In **Away from home** you also find **My own server**. It needs a small program, the bridge, on a server that you run. We haven't published that program yet, so for now use a VPN. We'll add the steps here when it's ready.

## What to expect

- The Mac has to be on, awake and online. The phone can't wake it. See [Battery and a Mac that stays awake](/docs/totum/battery/).
- If the phone loses the connection, up to 20 messages wait on it, encrypted, for at most 12 hours. They leave when the Mac is back.
