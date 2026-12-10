#!/usr/bin/env node
// The CLI reference (src/content/docs/engramma/cli-reference.md) from the
// captured help (scripts/fixtures/engramma-help.txt): the prose at the top
// stays as written, the version line names the captured release, and every
// block below "## The command list" is the help of the fixture, block for
// block — the contract scripts/check-engramma-docs.mjs holds it to.
//
//   node scripts/capture/reference.mjs     after a capture, before the check

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const HELP = join(REPO, "scripts", "fixtures", "engramma-help.txt");
const PAGE = join(REPO, "src", "content", "docs", "engramma", "cli-reference.md");

const help = readFileSync(HELP, "utf8");
const version = /^Engramma (\S+) — the --help of every command/.exec(help)?.[1];
if (!version) throw new Error("the fixture does not name its release");

const sections = [];
for (const line of help.split("\n")) {
	const heading = /^### (.+)$/.exec(line);
	if (heading) sections.push({ name: heading[1], body: [] });
	else if (sections.length) sections.at(-1).body.push(line);
}
// The subcommands: their count and their parents, from the Commands: blocks.
const parents = [];
let subs = 0;
for (const { name, body } of sections) {
	if (name === "engramma --help") continue;
	const joined = body.join("\n");
	const at = joined.indexOf("\nCommands:");
	if (at < 0) continue;
	const block = joined.slice(at).split(/\n\n/)[0];
	const found = [...block.matchAll(/^\s{2}(\S+)\s{2,}\S/gm)].length;
	if (found) {
		parents.push(name);
		subs += found;
	}
}

const page = readFileSync(PAGE, "utf8");
const listAt = page.indexOf("\n## The command list\n");
if (listAt < 0) throw new Error("the reference has no '## The command list'");
let head = page.slice(0, listAt);
head = head.replace(/version `[^`]+`/, `version \`${version}\``);
head = head.replace(
	/Commands that take a subcommand — .*? — document their subcommands in their own list below\. Each of those \d+ subcommands/,
	`Commands that take a subcommand — ${parents.map((name) => `\`${name}\``).join(", ")} — document their subcommands in their own list below. Each of those ${subs} subcommands`,
);

const blocks = sections.map(({ name, body }) => {
	const title = name === "engramma --help" ? "The command list" : `\`${name}\``;
	return `## ${title}\n\n\`\`\`text\n${body.join("\n").replace(/\n+$/, "")}\n\`\`\``;
});
writeFileSync(PAGE, `${head}\n${blocks.join("\n\n")}\n`);
console.log(`cli-reference.md: ${sections.length} blocks from ${version}; ${parents.length} parents, ${subs} subcommands`);
