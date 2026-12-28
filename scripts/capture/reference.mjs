#!/usr/bin/env node
// The CLI reference (src/content/docs/engramma/cli-reference.md) from the
// binary itself: the --help of every command and subcommand goes to
// scripts/fixtures/engramma-help.txt, and every text block of the page is
// that help, block for block — the contract scripts/check-engramma-docs.mjs
// holds it to. The prose of the page stays as written.
//
//   node scripts/capture/reference.mjs [engramma]     at every release
//
// The binary is the one of the release the site names (src/data/engramma.mjs):
// `engramma` on the PATH, unless another path is given. A command that is new
// gets a section of its own; its subcommands are quoted where the page already
// has a `### ` heading for them.

import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ENGRAMMA_RELEASE } from "../../src/data/engramma.mjs";

const BIN = process.argv[2] ?? "engramma";
const REPO = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const HELP = join(REPO, "scripts", "fixtures", "engramma-help.txt");
const PAGE = join(REPO, "src", "content", "docs", "engramma", "cli-reference.md");

const run = (...args) => {
	const { status, stdout, stderr } = spawnSync(BIN, args, { encoding: "utf8", env: { ...process.env, ENGRAMMA_NO_UPDATE_CHECK: "1" } });
	if (status !== 0) throw new Error(`engramma ${args.join(" ")}: ${stderr || `exit ${status}`}`);
	return stdout.replace(/[ \t]+$/gm, "").replace(/\n+$/, "");
};
const [, version, commit] = /^engramma (\S+) \(commit (\w+)/.exec(run("--version")) ?? [];
if (version !== ENGRAMMA_RELEASE.version) throw new Error(`the site speaks of ${ENGRAMMA_RELEASE.version}, this binary is ${version}`);

const listed = (help) => [...(help.split("\nCommands:\n")[1]?.split("\n\n")[0] ?? "").matchAll(/^ {2}([a-z][\w-]*) {2,}\S/gm)].map(([, name]) => name).filter((name) => name !== "help");
const main = run("--help");
const sections = new Map([["engramma --help", main]]);
const parents = [];
let subs = 0;
for (const name of listed(main)) {
	const help = run(name, "--help");
	sections.set(name, help);
	const own = listed(help);
	if (own.length) parents.push(name);
	subs += own.length;
	for (const sub of own) sections.set(`${name} ${sub}`, run(name, sub, "--help"));
}
writeFileSync(HELP, `Engramma ${version} — the --help of every command
Captured verbatim from the released binary (commit ${commit}) by
scripts/capture/reference.mjs: the top-level commands in the order of the
main help, each followed by its subcommands.

${[...sections].map(([name, help]) => `### ${name}\n${help}\n`).join("\n")}`);

// The page: what is written by hand is the top, and what follows each block.
const page = readFileSync(PAGE, "utf8");
const listAt = page.indexOf("\n## The command list\n");
if (listAt < 0) throw new Error("the reference has no '## The command list'");
const head = page.slice(0, listAt)
	.replace(/version `[^`]+`/, `version \`${version}\``)
	.replace(/Commands that take a subcommand — .*? — document/, `Commands that take a subcommand — ${parents.map((name) => `\`${name}\``).join(", ")} — document`)
	.replace(/Each of those \d+ subcommands/, `Each of those ${subs} subcommands`);
const prose = new Map();
for (const [, name, after] of page.slice(listAt).matchAll(/^##+ `?([^`\n]+)`?\n\n```text\n[\s\S]*?\n```\n([\s\S]*?)(?=^##+ |(?![\s\S]))/gm)) {
	const key = name === "The command list" ? "engramma --help" : name;
	if (!sections.has(key)) throw new Error(`the page has a section for \`${key}\`, which the binary no longer has`);
	prose.set(key, after.trim());
}
const blocks = [];
for (const [name, help] of sections) {
	const isSub = name !== "engramma --help" && name.includes(" ");
	if (isSub && !prose.has(name)) continue;
	const title = name === "engramma --help" ? "The command list" : `\`${name}\``;
	const text = prose.get(name);
	blocks.push(`${isSub ? "###" : "##"} ${title}\n\n\`\`\`text\n${help}\n\`\`\`${text ? `\n\n${text}` : ""}`);
}
writeFileSync(PAGE, `${head}\n${blocks.join("\n\n")}\n`);
console.log(`cli-reference.md: ${blocks.length} blocks from ${version}; ${parents.length} parents, ${subs} subcommands`);
