---
title: Download
description: Get Homun for macOS on Apple Silicon, and what your Mac needs to run it.
---

The [homepage](/#download) offers the current release for your system and picks the
right installer. Today that is a **beta for macOS**, on Apple Silicon: it is the most
up to date, and it can still have defects. The previous stable 0.3 stays on the
[releases page](https://github.com/homun-app/homun-releases/releases). If you install a
beta, Homun also offers you the next ones.

## macOS (Apple Silicon)

Download the `.dmg`, open it and drag **Homun** into `Applications`. The app is signed and
notarized, so it opens without a warning. There is no build for Intel Macs yet.

For the [bots' computer](/guides/local-computer/):

- on **macOS 26 or later**, Homun sets up Apple container: it downloads Apple's tool
  (170 MB, signed by Apple) and the Linux system Apple recommends (about 1 GB), and
  Apple's installer asks for your Mac password;
- on earlier versions, install
  [Docker Desktop](https://www.docker.com/products/docker-desktop/) and keep it open.

## Windows and Linux

Not yet. Homun runs only on Macs with an Apple chip. Every published file, the 0.2 installers
included, is on the [releases page](https://github.com/homun-app/homun-releases/releases).

## Requirements

- For real work, an **online model**. The built-in model suits simple tasks only. See
  [Which model for which job](/guides/models/#which-model-for-which-job).
- A [model](/guides/models/): an API key for an online provider, a model on your Mac or
  your network, or room for the built-in one. The built-in model takes 2.7 GB on disk and
  about 4.5 GB of memory. With less than 16 GB of memory the app warns you that it will be
  slow and may freeze your Mac.
- About **19 GB free** on your Mac the first time Homun prepares the bots' computer with Apple
  container. Most of it is needed only during the preparation: about 6 GB stay in use, and
  Homun always leaves 5 GB free. **Settings › Data and computer › Disk space** shows what is in use and lets
  you free it.

## Updates

Homun checks for new versions at startup and every six hours. When one is available it
tells you and shows what changes. Nothing downloads until you choose to, and you can
restart then or install when you quit. **Settings › General** has **Check for updates**
and **Get pre-release versions**: these come out before the release and can have defects.
