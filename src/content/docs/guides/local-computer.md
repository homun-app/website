---
title: The bots' computer
description: The contained box where the bots browse, run commands and keep their files, how to take over its screen, and how files come and go.
---

The bots share **one contained computer**: a box separate from your system, with a
browser, a terminal and files. Each bot has its own home folder inside, and a common
workspace belongs to them all. Real work happens there, such as filling in a form on a site
that has no app, without touching your files. Inside it, bots run commands without asking,
because it is isolated from your Mac.

## What you can see

Open **Computer** in the bot's panel: it starts on **Screen**. The dot on the tab is green when the computer is on, amber
while it is getting ready and grey when it is off.

![The Computer tab: the page the bot is reading, live, and the job in progress below](../../../assets/guide/computer-en.webp)

- **Screen**: the browser, live. You can enlarge it or **detach it into a window** that
  stays above the other apps. Below it you find the job in progress, or the last one;
- **Files**: what the bot saved. You can preview files, download them to the Mac or upload
  yours, up to 100 MB each;
- **Commands**: what it ran. **Errors only** keeps just those that failed;
- **Terminal**: a terminal of your own in the same computer.

## Taking over

Some steps are yours, such as signing in to a site. The bot shows a card, **{bot} needs
you on their screen**. Open the screen, sign in, then press **I'm done**. You can leave a
note for the bot saying what you did. Your password does not pass through the bot.

You can also step in on your own with **Take control**. The bot stops while you use the
screen.

## Files and websites

- A file downloaded from a site goes to the bot's `Downloads` folder, up to 25 MB.
  Programs are not kept.
- Before sending a file to a site, the bot **always asks**, and the request shows the file
  name, its size and the site.

## Folders on your Mac

A bot does not search or read the files on your Mac unless you link a folder. In the bot's
settings, **Link a folder**, then choose **Read only** or **Read and write**. If a job needs
a folder that is not linked, the bot asks: you can link it, or allow it **Just this once**.
When a bot replaces a file on your Mac, the previous one goes to the Trash.

## If the network goes down

If the bots' network goes down, Homun restores it by itself when no bot is working. If
there is work in progress, it waits for it to end. If other containers on your
Mac must stop too, Homun names them and waits for you to press **Stop and repair**.

## The engine

The box needs an engine. Under **Settings › Data and computer › Bot computer**:

- **Apple container**: on macOS 26 or later with an Apple chip. Homun downloads Apple's
  signed tool and the Linux system Apple recommends (about 1 GB). Apple's installer asks for
  your Mac password.
- **Docker**: on earlier versions, or if you prefer it. Docker must be installed and open.

**Automatic** chooses for you. **Where commands run** can also be set to **Directly on the
Mac**: commands then ask for approval, and the bots have no browser.

## Disk space

**Settings › Data and computer › Disk space** shows how much the bots' computer, their
files, the built-in model and the memory model take. Before a download, 5 GB always stay
free on your Mac. The computer can be rebuilt when needed. The bots' files, once deleted,
cannot be recovered: Homun asks you to confirm.
