---
title: Models
description: Use an online provider, a model on your Mac or your network, or the model built into Homun that runs entirely on your computer.
---

Each bot uses a model you choose. You can mix them: an online model for the bot that writes
reports, a local one for the bot that reads your mail.

## Where models come from

- **On your Mac**: [Ollama](https://ollama.com) and [LM Studio](https://lmstudio.ai) are
  found automatically. They are free, and your data stays on your Mac.
- **On your network**: an OpenAI-compatible server at an address of yours.
- **Online, pay as you go**: OpenAI, Anthropic, Mistral, OpenRouter, Z.ai, xAI, DeepSeek,
  Groq, or any OpenAI-compatible service, with your API key.
- **Built-in**: a model that runs inside Homun.

:::caution[Ollama also has online models]
Some models listed by Ollama run in Ollama's cloud and are billed there. Homun shows how
many you have and treats them as online models: what you write to them leaves your Mac.
:::

## Adding a source

Open **Settings › Models** and press **Add a source**. Enter the key or the address. Homun
tests it and shows how many models are available. The key stays in the Mac's Keychain.

## Which model for which job

- **Simple tasks**, such as a quick question or a short text: the built-in model and other
  small local models are fine.
- **Real work**, such as research on several sites, documents with precise numbers or jobs with
  many steps: use a strong online model. Small local models often stop halfway or make mistakes.

With an online model, longer requests become [jobs](/guides/chat/#jobs) and the chat stays free.
With a local one, the bot does one thing at a time.

## The built-in model

The built-in model is **Qwen3.5 4B** (2.7 GB on disk, about 4.5 GB of memory, Apache-2.0
license). With less than 16 GB of memory it will be slow and may freeze your Mac: Homun
warns you before installing it. You can pause the download, resume it, and remove the model
later.

## Choosing the model

- **Main model** in **Settings › Models** applies to every bot. Add a **backup**: if the
  model does not answer, bots switch to it.
- To give one bot a different model, change it under the message box or on the bot's page.
- **For approvals**: the model that checks actions with **Approve for me**. Without it,
  doubtful actions ask you.
- **For special tasks**, you can choose a separate model for looking at the screen.
- **Per-model limits** set how much text a model receives and writes.

For work between bots, see [Models for team work](/guides/teams/#models-for-team-work).

## Costs

The cost of a job is among its details, and the cost of an answer shows when you move the
pointer over it. **Settings › Usage & costs**
shows requests, tokens and cost by model, by bot or by origin. If a model has no known
price, the total is the minimum, and you can add the price yourself.
