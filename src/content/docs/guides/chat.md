---
title: Bots & chat
description: Creating bots, talking to them, drafts, jobs, and the Library.
---

## Creating a bot

Press **New** in the sidebar. Three short steps:

1. **Name.** It is all you need to get started. You can also say what the bot is for, for
   example *"Compare supplier price lists and flag price increases."*
2. **Look.** Choose shape and colour, or press **Surprise me**.
3. **How much it can do on its own.** The same three levels of
   [Approvals](/guides/security/#how-much-they-do-on-their-own), for this bot only.

You can also ask a bot to create another one. Every bot has a page in **Settings** with its
model, permanent instructions, memory, skills, folders and notifications.

Bots can be pinned, archived and grouped in sections. A deleted bot stays recoverable for
30 days. Its documents stay in the Library.

## Talking to a bot

Write as you would to a colleague. You can drop files on the message box or paste them.
The bot answers short questions right away. Longer work becomes a [job](#jobs), so the chat
stays free. If you write while the bot is still answering, it reads your message **at the
next step**.

- **Stop** ends the answer, and what you stopped stays closed until you ask for it again. If
  jobs are still going, Homun says so and offers **Stop the job too**.
- If the model or the connection fails, the bot says what it had already done. **Retry**
  continues from there, without repeating it.
- The model is under the message box, and you can change it there. The ring next to it
  shows how full the conversation is.
- The **cost** of an answer shows when you move the pointer over it, and the cost of a job is
  among its details. It says *at least* when some of the prices are unknown, and shows the
  tokens when there is no price at all.

Messages that Homun sends on its own, such as a routine starting, appear as small system
lines, never as if you had written them.

## Jobs

When a request takes longer, such as a search on several sites or a document, the bot says in
a sentence what it understood and hands it to a job. A line under the answer shows the job and
what it is doing. Meanwhile you can write in the chat to:

- **add a detail**, such as *"I'd rather not leave before 8"*: the job takes it in without
  starting over;
- **ask for something else**: it becomes a job of its own;
- **ask what there is so far**: the bot tells you what it has and what is missing;
- **stop one**, such as *"stop the trip"*. If it is not clear which job you mean, the bot asks
  you, or says which one it stopped.

![The chat stays free: a job goes on beside it, with its steps, its document and the box to write to it](../../../assets/guide/job-en.webp)

Press the line to open the job on the right. You see the planned steps, the sites it reads and
its document as it grows. From there you can write to that job alone, or press **Stop**. When it
is done, you can ask for a change in the same place. The result also arrives in the chat.

If a job is stopped or runs out of time, the document keeps what was written and is marked
**incomplete**.

:::note[With a local model]
With a model on your Mac or your network, the bot works in the chat, one thing at a time.
:::

## Finding things

- **Search** in the sidebar looks through bots, teams and messages.
- **⌘F** searches in the open conversation.
- **⌘K** opens a quick question that stays out of the conversation.
- **⌘\\** shows and hides the sidebar, **⌘,** opens Settings.

## Drafts

![An email draft in the chat, with the buttons Send, Discard and Edit](../../../assets/guide/draft-en.webp)

When a bot prepares a message for someone, it shows a **draft card**: recipient, subject,
text, and the account it will leave from. The draft waits for you: press **Send**, or
**Edit** it first, or **Discard** it. If the text contains characters that do not show,
the card says so.

With **Approve for me**, a reviewer can let a draft go because your request or one of your
rules covers it. The card then says **Sent automatically** and why.

If the connection changed in the meantime, for example because you signed in again, Homun asks
you to confirm once more before sending.

If the service does not confirm the sending, the card says **Sending not confirmed**:
check in the app before trying again.

## The bot's panel

The panel on the right shows the work of the bot you are talking to. **Jobs** is always there.
Press **+** to add the other tabs, and the cross on a tab to close it:

- **Jobs**: what is in progress, what is waiting for you, what is done. What you asked in the
  chat stays among the done jobs when the bot carried out at least one action for it. Press a
  job to [follow it](#jobs);
- **Artifacts**: the pages, charts and files of this bot;
- **Routines**: pause them, resume them or add one;
- **Computer**: the [screen, files, commands and terminal](/guides/local-computer/).

The jobs of all bots together are in the [Library](#the-library), and the requests waiting for
you in [**To approve**](/guides/security/#requests).

## The Library

The **Library** in the sidebar gathers what your bots do. It has four tabs:

![The Library on Recent: a job in progress, then today's and yesterday's documents and finished jobs](../../../assets/guide/library-en.webp)

- **Recent**: what is going on now, then the latest jobs and documents, day by day;
- **Artifacts**: the pages, charts and files that bots prepared. You can filter by bot and
  type, pin, rename, archive and delete;
- **Jobs**: the jobs of all bots and teams. You can keep only those waiting for you, in
  progress, failed, asked by you or started by a routine;
- **Routines**: the [routines](/guides/automations/) of all bots.

The search at the top works in every tab. For documents:

- Every change makes a new **version**. You can open the earlier ones and restore one,
  which becomes the newest.
- To change a document, open it and write to the bot from there: **Ask {bot} to change
  it**.
- PDFs, Word documents, spreadsheets, images and code have a preview.
- **Export** saves to `~/Downloads/Homun`.

Items made from external data, such as a web page, carry a mark that says so. After
writing a document, the bot reads the saved copy again and tells you what is missing.
Check the numbers yourself before you use them.
