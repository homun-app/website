---
title: "Battery and a Mac that stays awake"
description: "What Totum does to save battery, and to keep your agents working."
slug: docs/totum/battery
---

## On the phone

When you haven't looked at Totum for about half a minute, the Mac groups the updates that can wait and sends them at most once a minute. Permissions, questions and finished jobs still arrive at once.

We are still measuring how much battery this saves.

## On the Mac

If the Mac goes to sleep, the agents stop and the phone can't wake it. Totum has two switches in its settings:

- **Keep the Mac awake while an agent works** is on at first. On battery it works while the charge is above 20%. If an agent waits for your permission the Mac stays awake for half an hour, and when it finishes for another 15 minutes, so you can reply.
- **Keep the Mac awake while charging** is off at first. Turn it on if you want to start jobs from the phone at any time.

The screen turns off as usual.

:::caution
With the lid closed the Mac sleeps anyway, and the agents stop.
:::
