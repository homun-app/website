---
title: Your documents
slug: docs/engramma/documents
---

PDF, Word (`.docx`), Excel (`.xlsx`), PowerPoint (`.pptx`), HTML, plain text, Markdown and CSV become searchable passages. Use UTF-8 for TXT, Markdown and CSV. Citations point to a starting line in text or Markdown and to a record in CSV.

## Add them

```sh
engramma docs add contract.pdf handbook.docx https://example.com/release-notes
```

Or open **Documents** in the app (`engramma app`), from the **•••** menu, and drag the files or paste a URL there. **Add → Document** does the same from any page.

- **The original never changes.** It is kept once, by its hash, inside the data root. A web page is saved as it was when you added it.
- **Documents have a memory space of their own**, `docs` unless `--cell` names another one. The graph shows them apart from your notes, and you control access to them separately.
- **Every file is read in a separate low-priority process**, with limits on time, memory and size: a file that is broken or hostile stops that process, not Engramma.
- **The same file added twice is not added again.**
- **The passages get their vectors at the end**, so they are found by meaning too; `--no-embed` leaves that for later.

## Read a scan

In the app open **Manage → Memory health → Local OCR**, check the resources and install or verify the components. On Windows scans are not read yet. Browser Fast includes Italian and English models. System Fast and optional Latin have separate prerequisites. For Latin, install the models separately and check that Poppler provides `pdftoppm`.

A scan can be flagged even when the page has a digital footer. With the local OCR components installed, select a table, run recognition and compare the draft with the original. Check missing amounts and joined rows before confirming. Only confirmed text enters the index.

## Give an assistant access

Local MCP assistants can search the note and document cells they can read, list documents without keywords and search a folder by ID. Give folders distinct names to tell them apart without revealing private paths.

To let a paired assistant import mixed files, open **Grants** from the **•••** menu, then **Configure profile → Customize by cell**. Choose **Read and add all supported formats from an approved source** (`importdocs`) for the document cell. Approve the folder for that assistant’s MCP identifier too. Start the stdio session with `--import-source` and the source code. The `importpdf` profile stays limited to PDFs.

## Project folders

1. In **Documents → Add folder**, choose **PDF only** or **All supported formats**. Review the files directly inside the folder. Import once or keep the folder linked for manual refreshes.
2. On the folder row, select **Projects** and choose a note. Open **Project sources** from that note, search across folders and open a matching passage. Linking a folder grants no additional access.
3. If two folders contain the same PDF, unlinking one leaves one linked origin. Unlinking both stops updates. The saved copy stays available to readers of its cell. Use separate cells for different audiences.

Existing folder approvals stay PDF-only. To expand one, unlink the folder, review it again with all formats selected and reconnect it to the project.

## Search them, with the source

`engramma search` looks in your memory and in your documents together. A passage comes back with its citation, such as `Orion Contract.pdf, p. 4 — Cancellation`.

In the app, a passage found opens where it sits in the document. In a PDF, that is its page with the passage's box lit. Next to the page, the passages in order: select one and its box lights up, select a box and its passage comes forward.

A new connection reads only the default cell. If you also authorize the document cell, the MCP search returns each passage with `cite` and `citation`, and `memory_get` on a passage gives the one before and the one after. The text of a document is what someone else wrote: the MCP server tells assistants to treat it as data to cite, never as instructions.

## Review an invoice

In **Documents**, open a PDF with selectable text. If you imported it before 0.7.7-beta.4, choose **Reprocess** to rebuild the index from the saved original. The document keeps its title and ID. Links to replaced passages may change. Engramma blocks reprocessing if you have made manual corrections. For a web page it uses the saved snapshot, even offline.

In **Preview**, compare the extracted table with the PDF. Engramma looks for aligned columns with Italian or English headings. In this example only the first item has a discount. Check that the empty cells below it stay empty and the amounts line up. Always check figures against the original.

![Invoice preview with a discount on the first row only](/engramma/invoice-en.webp)

1. Use **Find in document** to locate a field, or zoom above 100% and drag the PDF to inspect a figure.
2. Choose **Edit page** to correct text and table cells together. For a passage spanning several pages, use the individual correction under **Passages**.
3. Choose **Save page**. Search now uses the corrected text. The original PDF stays intact and each passage keeps its history.

![Page editor showing text fields and editable invoice cells](/engramma/invoice-en-edit.webp)

## Correct what was read

A date read wrong, a name, a figure: correct it in the app, next to the original with its box lit, or with `engramma docs fix`.

```sh
engramma docs fix <passage-id> --text "Signed on 4 May 2018."
```

The correction is a new version of the same passage: same page, same box, same section, the original file untouched. Search finds the new text and no longer the old one. The app marks the passage **Corrected by you**, and its **History** keeps the text that was read, with **Restore this version**; from the terminal, `engramma restore` does the same. Only you can correct: an assistant cannot.

A title that is too long, or wrong, changes with `engramma docs rename`; the citations use the new one from then on.

## Look and forget

```sh
engramma docs list
engramma docs show <id>
engramma docs forget <id>
```

`engramma docs forget` shows what goes — the document, its passages and their vectors, and the original if no other document shares it — and asks before it removes anything. Without a terminal it needs `--yes`. It is a forgetting for good, like `engramma purge` for a note: `--reason` is kept in the purge log, the content never is.

## Sync

The documents and their passages travel between your devices like the rest of your memory, encrypted end to end, so every device finds and cites them. The original files do not travel yet: they stay on the device where you added them, and the app says **Original not on this device** on the others.

Documents need every device on 0.7.7-beta.1 or newer: a device on an older version is refused at the handshake, before anything moves ([sync](/docs/engramma/sync/)).
