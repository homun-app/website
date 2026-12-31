import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import * as brand from "../src/data/brand.mjs";
import {
	ENGRAMMA_RELEASE, ENGRAMMA_SHORT_INSTALL, ENGRAMMA_WINDOWS_INSTALL, ENGRAMMA_CONNECT, ENGRAMMA_FAQ, ENGRAMMA_HERO_TERMINAL, ENGRAMMA_HUB,
	ENGRAMMA_RULES, ENGRAMMA_CONFLICT, ENGRAMMA_MEANING, ENGRAMMA_GRAPH, ENGRAMMA_TIME, ENGRAMMA_CONTROL,
	ENGRAMMA_NUMBERS, ENGRAMMA_CLIENTS, ENGRAMMA_ROADMAP, ENGRAMMA_PLATFORMS_LINE, ENGRAMMA_CAPTURE_LINE
} from "../src/data/engramma.mjs";

const output = "dist/engramma/index.html";
assert.ok(existsSync(output), "Build must include the Engramma product page");
const html = readFileSync(output, "utf8");
const plain = (fragment) => fragment
	.replace(/<[^>]+>/g, " ")
	.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
	.replace(/&#39;/g, "'").replace(/&quot;/g, '"');
const section = (from, to) => html.slice(html.indexOf(`id="${from}"`), to ? html.indexOf(`id="${to}"`) : undefined);

// The page is the Lovable redesign (src/site/sections/EngrammaPage.tsx); everything it says
// about the engine comes from src/data/engramma.mjs, which the rest of this file checks
// against the capture of the released binary.
const anchors = [...html.matchAll(/<(?:header|section)\b[^>]*\sid="([^"]+)"/g)].map(([, id]) => id);
assert.deepEqual(anchors, ["engramma-film", "engramma-why", "engramma-video", "engramma-tour", "engramma-documents", "engramma-method", "engramma-embedding", "engramma-terminal", "engramma-connect", "engramma-changelog", "engramma-faq"]);

// The demonstration, after the film and the hero: Claude proposes, the app accepts, ChatGPT
// reads (scripts/capture/app-demo/VIDEO.md). The README of the engine links
// to this anchor, so the anchor and the files stay.
const video = section("engramma-video", "engramma-tour");
for (const file of ["across-assistants.mp4", "across-assistants.jpg"]) assert.ok(existsSync(`public/engramma/promo/${file}`), `The video ${file} must be in public/engramma/promo`);
for (const file of ["mp4", "jpg"]) assert.match(video, new RegExp(`"/engramma/promo/across-assistants\\.${file}\\?v=[\\w.-]+"`), `The promo's ${file} carries its version, so the CDN does not serve the old one`);
assert.ok(!/\sautoplay\b/.test(video), "No autoplay in the markup: the page starts the promo when it scrolls into view, unless reduced motion is asked");

// The tour of the app, after the video: a clip and its still for each
// tab, recorded from the released app (scripts/capture/app-demo/record.mjs).
const tour = section("engramma-tour", "engramma-documents");
for (const [prefix, lang] of [["", "en"], ["it/", "it"]]) {
	const guide = readFileSync(`dist/${prefix}docs/engramma/documents/index.html`, "utf8");
	for (const suffix of ["", "-edit"]) {
		const asset = `/engramma/invoice-${lang}${suffix}.webp`;
		assert.ok(guide.includes(asset) && existsSync("dist" + asset), asset);
	}
}
const documents = section("engramma-documents", "engramma-method");
assert.ok(documents.includes('src="/engramma/invoice-en.webp"'));
assert.ok(documents.includes('href="/docs/engramma/documents/"'));
for (const scene of ["map", "search", "documents", "time", "decide", "grants"]) {
	for (const file of [`${scene}.webm`, `${scene}.jpg`]) assert.ok(existsSync(`public/engramma/tour/${file}`), `The tour clip ${file} must be in public/engramma/tour`);
}
assert.ok(tour.includes("/engramma/tour/map.webm?v=") && tour.includes("/engramma/tour/map.jpg?v="), "The tour opens on the map clip, with its still");
assert.match(plain(tour), /engramma app/, "The tour names the command");
for (const tab of ["Memory", "Search", "Documents", "Time", "Decide", "Permissions"]) assert.match(tour, new RegExp(`role="tab"[^>]*>${tab}<`), `The tour has the tab ${tab}`);

// The install: the short command, the installer of this version and its release.
assert.ok(plain(html).includes(ENGRAMMA_SHORT_INSTALL), "The page must carry the short install");
assert.ok(html.includes(`href="${ENGRAMMA_RELEASE.installerUrl}"`), "The page must link the installer of this version");
assert.ok(html.includes(`href="${ENGRAMMA_RELEASE.releaseUrl}"`), "The page must link the release");
assert.doesNotMatch(html, /\bdata-homun-download\b/, "The Engramma page must not download Homun");
assert.match(plain(html), new RegExp(`A beta:\\s+${ENGRAMMA_RELEASE.version.replaceAll(".", "\\.")}`), "The beta notice names the version");
assert.match(html, /Gatekeeper/, "The page carries the Gatekeeper note");
assert.ok(plain(html).includes(`Beta ${ENGRAMMA_RELEASE.version.split(".").slice(0, 2).join(".")}`), "The hero names the release line");

// Every line of the hero terminal is a line of the capture: the released
// binary wrote it (scripts/fixtures/engramma-session.txt), on the notes of the page.
const capture = readFileSync("scripts/fixtures/engramma-session.txt", "utf8").split("\n");
// The capture is of the release the page ships, built from its tagged commit.
const versionLine = ENGRAMMA_CAPTURE_LINE;
const capturedVersion = ENGRAMMA_CAPTURE_LINE.split(" ")[1];
assert.ok(capture.includes(versionLine), `The capture must be of the released binary: "${versionLine}" is not in it`);
assert.doesNotMatch(capture.join("\n"), /\/Users\/|\/home\//, "The capture is public: no personal path in it");
// The CLI prints in English since 0.6.19: the labels it printed in Italian
// before are neither in the capture nor on the page.
const italianLabels = ["registro verificato", "punteggio", "in coda", "decisa da", "rettifica"];
for (const label of italianLabels) {
	assert.ok(!capture.some((row) => row.includes(label)), `The capture must be of a binary that prints English: "${label}" is in it`);
	assert.ok(!plain(html).includes(label), `The page must not carry an Italian label of the CLI: "${label}"`);
}
const words = (line) => (typeof line === "string" ? line : line.map((part) => (typeof part === "string" ? part : part[1])).join(""));
const quoted = (value) => value.replace(/"/g, "").replace(/\s+/g, " ");
for (const [index, line] of ENGRAMMA_HERO_TERMINAL.lines.entries()) {
	const value = words(line);
	if (!value) continue;
	const inCapture = value.startsWith("$ ")
		? capture.some((row) => quoted(row.replace(" --cell work", "")) === quoted(value))
		: capture.includes(value);
	assert.ok(inCapture, `Line ${index + 1} of the hero terminal is not in the capture: ${value}`);
}

// The stories of the hub are captured: their times, actors, facts and decisions are rows
// the binary printed. (The redesign shows no hub; the data keeps its stories honest.)
for (const { proposedAt, decided, actor, fact } of ENGRAMMA_HUB.scenes) {
	for (const value of [proposedAt, decided.at]) {
		assert.ok(capture.some((row) => row.includes(value)), `The time ${value} must be in the capture`);
	}
	assert.ok(capture.some((row) => row.includes(actor)), `The actor ${actor} must be in the capture`);
	assert.ok(capture.some((row) => row.includes(fact.replaceAll("’", "'")) || row.includes(fact)), `The fact of ${actor} must be in the capture`);
	for (const piece of decided.text.split(" · ")) {
		assert.ok(capture.some((row) => row.includes(piece)), `The decision of ${actor} must be in the capture: ${piece}`);
	}
}
// Every reader of a story is a node of the drawing (the animation flies to
// it), and story 1 is read by the client that read the cell in the capture:
// the MCP Inspector, in S6. Codex only read as a driver, in S16.
for (const { to } of ENGRAMMA_HUB.scenes) {
	assert.ok(ENGRAMMA_HUB.tools.some(({ name }) => name === to), `The reader of a story must be a node of the hub: ${to}`);
}
assert.equal(ENGRAMMA_HUB.scenes[0].to, "MCP Inspector", "Story 1 is read by the MCP Inspector, the client that read in the capture");
assert.ok(capture.some((row) => row.startsWith("$ mcp-inspector --cli engramma mcp --cells work")), "The capture must hold the read of the MCP Inspector in story 1");

// The graph path, the two validity spans, the cosines of the meaning and
// the lines of the control are the ones the engine printed: a capture run
// again moves the ids, and the page has to follow.
const ulid = /\b([0-9A-HJKMNP-TV-Z]{26})\b/g;
assert.ok(capture.some((row) => row.trim() === `via: ${ENGRAMMA_GRAPH.via}`), "The graph path of the page is the one the engine printed");
for (const [, id] of ENGRAMMA_GRAPH.via.matchAll(ulid)) {
	assert.ok(capture.some((row) => row.includes(id)), `The capture must hold the note of the graph path: ${id}`);
}
for (const { valid } of [ENGRAMMA_TIME.old, ENGRAMMA_TIME.now]) {
	assert.ok(capture.includes(`   validity: ${valid}`), `The capture must print the validity span: ${valid}`);
}
// The Italian notes are the cross-language demonstration: the page says so,
// and every note carries its English.
assert.ok(ENGRAMMA_MEANING.languages.includes("English") && ENGRAMMA_MEANING.languages.includes("Italian"), "Meaning must say the question and the notes are in two languages");
for (const { english } of ENGRAMMA_MEANING.hits) assert.ok(english && english.length > 10, "Every Meaning note needs its English");
for (const { title, cosine } of ENGRAMMA_MEANING.hits) {
	const at = capture.findIndex((row, index) => row.includes(title) && capture.slice(index, index + 6).includes(`   cosine: ${cosine}`));
	assert.ok(at >= 0, `The capture must print the cosine of "${title}": ${cosine}`);
}
assert.ok(capture.includes(ENGRAMMA_CONTROL.verify.result), "The result of verify on the page is a line of the capture");
// The examples of the capability cards quote those captured values.
assert.ok(plain(html).includes(ENGRAMMA_CONTROL.verify.result), "The page shows the result of verify the binary printed");
assert.ok(plain(html).includes(`cosine: ${ENGRAMMA_MEANING.hits[0].cosine}`), "The page shows the cosine the engine printed");
assert.ok(plain(html).includes(ENGRAMMA_TIME.old.title) && plain(html).includes(ENGRAMMA_TIME.now.title), "The page shows both versions of the time example");
for (const part of [ENGRAMMA_CONTROL.proposal.why, ENGRAMMA_CONTROL.proposal.decided]) {
	for (const piece of part.split(" · ")) {
		assert.ok(capture.some((row) => row.includes(piece)), `The queue must print what the page says of the proposal: ${piece}`);
	}
}

// Each rule of truth names the document that makes the engine keep it, and
// none promises what the binary does not do: an assistant signs proposals,
// never decisions, and a correction accepted first is the one that stands.
const truth = html;
for (const { title, body, source } of ENGRAMMA_RULES) {
	assert.ok(plain(truth).includes(title), `Truth needs the rule: ${title}`);
	assert.ok(plain(truth).includes(body), `Truth needs the body of: ${title}`);
	assert.ok(truth.includes(`href="${source.url}"`), `The rule "${title}" must link its document`);
	assert.ok(source.url.startsWith(ENGRAMMA_RELEASE.repository), `The rule "${title}" must link the repository`);
}
assert.ok(capture.some((row) => row.includes("decisions are signed by who decides")), "The capture must show that `revert --by mcp:` is a usage error");
assert.ok(capture.some((row) => row.includes("--proposed-by mcp:claude-code")), "The capture must show the way to undo what an assistant proposed");
// Rule 4 and its example follow the binary, through the whole story of S11,
// S11b, S14 and S14b: the second correction is refused while the first
// stands; once the first is reverted the second is accepted, and the other
// is refused in its turn and rejected. What the example keeps is active at
// the end of the story; what it refuses ends in a tombstone.
assert.ok(capture.some((row) => row.includes("is not the current version — already corrected by")), "The capture must show the second correction refused");
const proposalId = (text) => {
	const at = capture.findIndex((row) => row.includes("memory_propose(") && row.includes(`"text":"${text}"`));
	return at < 0 ? null : (/^\s*\{[^\n]*?"id":"([0-9A-HJKMNP-TV-Z]{26})"/.exec(capture[at + 1] ?? "")?.[1] ?? null);
};
const sides = [ENGRAMMA_CONFLICT.left, ENGRAMMA_CONFLICT.right];
const kept = sides.find(({ text }) => text === ENGRAMMA_CONFLICT.verdict.kept);
const refused = sides.find(({ text }) => text !== ENGRAMMA_CONFLICT.verdict.kept);
assert.ok(kept && refused && kept !== refused, "The verdict of the example must keep one of the two corrections");
for (const text of sides.map(({ text }) => text)) {
	assert.ok(proposalId(text), `The capture must hold the correction: ${text}`);
}
assert.equal(ENGRAMMA_CONFLICT.refused, sides.indexOf(refused) === 0 ? "left" : "right", "The drawing must set a step back the correction the example refuses");
assert.ok(capture.includes(`rejected (tombstone): ${proposalId(refused.text)}`), "The correction the example refuses ends in a tombstone");
const lastActive = capture.findLastIndex((row) => row.includes(`[active] Contratti Acme (${proposalId(kept.text).slice(-8)})`));
assert.ok(lastActive >= 0 && capture.slice(lastActive, lastActive + 14).includes(`   source: ${kept.actor}`), "The correction the example keeps is active at the end of the story");

// Only measured figures, each with its source in the repository.
for (const { value, source } of ENGRAMMA_NUMBERS) {
	assert.ok(html.includes(`href="${source.url}"`), `The figure ${value} must link its source`);
	assert.ok(source.url.startsWith(ENGRAMMA_RELEASE.repository), `The figure ${value} must come from the repository`);
}

const connect = section("engramma-connect", "engramma-changelog");
assert.ok(connect.includes("One command for every assistant."));
assert.ok(connect.includes('href="/docs/engramma/connect/"'));
assert.ok(connect.includes("engramma connect --yes"));
assert.doesNotMatch(connect, /One assistant at a time|role="tablist"/);
// The window of connect is a run of the binary, kept whole in its own fixture.
const connectRun = readFileSync("scripts/fixtures/engramma-connect.txt", "utf8").split("\n");
assert.ok(connectRun[0].startsWith(`${ENGRAMMA_CONNECT.capturedWith} `), "The connect fixture names the release it was taken on");
assert.ok(connectRun.join("\n").includes([...ENGRAMMA_CONNECT.lines].join("\n")), "The lines of connect are a run of the binary");
assert.doesNotMatch(connectRun.join("\n"), /\/Users\/|\/home\//, "The connect fixture carries no personal path");
const embedding = section("engramma-embedding", "engramma-terminal");
assert.match(embedding, /role="tablist"/);
assert.doesNotMatch(embedding, /(?:Pause|Play) model walkthrough/);

// "tested" goes to a client that was exercised end to end on this beta, and
// to the two that were on the 12th of November: each note says which.
const tested = ENGRAMMA_CLIENTS.filter(({ tested }) => tested).map(({ name }) => name);
assert.deepEqual(tested, ["Claude Code", "Codex", "ChatGPT", "claude.ai"]);
// Claude Code is "tested" because story 1 of the capture is real on its
// proposing side: the capture holds the call it made, and the note says where.
const claudeCode = ENGRAMMA_CLIENTS.find(({ id }) => id === "claude-code");
assert.equal(claudeCode.tested, true);
assert.ok(claudeCode.note.includes("Exercised on this beta"), "Claude Code's note must say it was exercised on this beta");
assert.ok(claudeCode.note.includes("story 1 of the capture"), "Claude Code's note must point to story 1 of the capture");
assert.ok(claudeCode.note.includes("scripts/fixtures/engramma-session.txt"), "Claude Code's note must name the capture");
assert.ok(capture.some((row) => row.includes("tool_use: mcp__engramma__memory_propose")), "Claude Code is \"tested\": the capture must hold the call it made (it has to be logged in when the capture runs)");
// Codex is "tested" because story 1 was run again with it as the reader, on
// 0.6.17-beta.1: on the capture of this release it is a driver carrying its
// configuration, and the note says both things.
const codex = ENGRAMMA_CLIENTS.find(({ id }) => id === "codex");
assert.equal(codex.tested, true);
assert.ok(codex.note.includes("Exercised on 0.6.17-beta.1") && codex.note.includes("run again with Codex as the reader"), "Codex's note must say on which release it was exercised, and how");
assert.ok(codex.note.includes("Not re-run on this beta"), "Codex's note must say that it was not re-run on this beta");
assert.ok(capture.some((row) => row.includes("--actor codex") && row.includes("the configuration Codex's config.toml would carry")), "The capture must show Codex as a driver on this release");
assert.match(capturedVersion, /^\d+\.\d+\.\d+-beta\.\d+$/, "The capture names the release it was taken on");

// The product changelog follows the page: the current release and the latest tagged phases.
const changelogSection = section("engramma-changelog", "engramma-faq");
assert.ok(plain(changelogSection).includes("Latest Engramma releases."));
// «Full changelog» leads to every version, on the Engramma changelog page.
assert.ok(changelogSection.includes('href="/engramma/changelog/"'));
const vision = readFileSync("dist/vision/index.html", "utf8");
for (const { releases } of ENGRAMMA_ROADMAP.shipped) {
	for (const { href } of releases) assert.ok(vision.includes(href), `Missing tagged Engramma phase: ${href}`);
}

// The developer preview is a prerelease, so every link names the version
// (GitHub's releases/latest skips prereleases).
assert.match(ENGRAMMA_RELEASE.version, /^\d+\.\d+\.\d+-beta\.\d+$/);
assert.ok(html.includes(ENGRAMMA_RELEASE.installerUrl), "The page must carry the versioned installer");
for (const [, href] of html.matchAll(/\bhref="([^"]+)"/g)) {
	assert.doesNotMatch(href, /releases\/latest/, "No releases/latest link while Engramma is a prerelease");
	assert.doesNotMatch(href, /\.mcpb|engramma[^/?#]*\.(?:dmg|exe|msi|deb|appimage|zip|tar\.xz|tar\.gz)$/i, "No direct binary downloads: the installer checks them");
}
// The platforms the release does not ship yet are named as such, not left out.
assert.ok(plain(html).includes(ENGRAMMA_PLATFORMS_LINE), "The page must say which platforms the release ships");
const notShipped = ENGRAMMA_RELEASE.platforms.filter(({ shipped }) => !shipped);
assert.deepEqual(notShipped.map(({ label }) => label.split(" · ").pop()), ["Intel"]);
for (const { label, shipped } of notShipped) {
	assert.ok(!shipped && ENGRAMMA_PLATFORMS_LINE.includes(label.split(" · ").pop()), `${label} is listed as not shipped`);
}

// Windows has its own command, of the same release, a switch away from the other.
assert.ok(ENGRAMMA_WINDOWS_INSTALL.includes(`/${ENGRAMMA_RELEASE.tag}/engramma-cli-installer.ps1`), "The Windows command names the current release");
assert.match(plain(html), /macOS & Linux\s+Windows/, "The install offers both systems");

// The FAQ has one source, and what ships is not called a plan.
const faq = section("engramma-faq");
for (const { question } of ENGRAMMA_FAQ) assert.ok(plain(faq).includes(question), `The FAQ needs: ${question}`);
assert.ok(!ENGRAMMA_FAQ.some(({ answer }) => /on the roadmap/.test(answer)), "The FAQ calls no shipped feature a plan");

// The short install is a script of this site, written at build time from the
// release data: it runs the installer of the current release, then
// `engramma setup` on the terminal (the pipe feeds `sh` only).
assert.equal(ENGRAMMA_SHORT_INSTALL, "curl -LsSf https://homun.app/engramma/install.sh | sh");
const script = "dist/engramma/install.sh";
assert.ok(existsSync(script), "The site must serve /engramma/install.sh");
const installSh = readFileSync(script, "utf8");
assert.ok(installSh.startsWith("#!/bin/sh\n"), "install.sh is a POSIX sh script");
assert.ok(installSh.includes(`installer="${ENGRAMMA_RELEASE.installerUrl}"`), "install.sh must run the installer of the current release");
assert.ok(installSh.includes("--proto '=https' --tlsv1.2"), "install.sh fetches the installer over TLS 1.2+ only");
assert.ok(installSh.includes('exec "$bin" setup </dev/tty >/dev/tty 2>&1'), "install.sh hands the terminal to engramma setup");
assert.ok(installSh.includes("--no-setup"), "install.sh can skip the setup");
const syntax = spawnSync("sh", ["-n", script]);
assert.equal(syntax.status, 0, `install.sh must parse: ${syntax.stderr}`);
const nginx = readFileSync("nginx/default.conf", "utf8");
const rule = nginx.match(/location = \/engramma\/install\.sh\s*\{([^}]*)\}/);
assert.ok(rule, "nginx must answer /engramma/install.sh");
assert.ok(!/return\s+30\d/.test(rule[1]), "install.sh is served, not redirected");
assert.ok(rule[1].includes('Cache-Control "no-cache"'), "install.sh must not stay cached: it names the release");

assert.ok(brand.ENGRAMMA_LETTERS?.[0]);
assert.ok(readFileSync("src/assets/brand/engramma-wordmark-light.svg", "utf8").includes(brand.ENGRAMMA_LETTERS[0]));
console.log("Engramma product page contract passed");

// An upgrade must stop before downloading anything if setup would run.
// Mock curl in the shell so the check can never contact GitHub.
for (const existing of ["archive", "binary", "fresh"]) {
	const probe = spawnSync("sh", ["-c", `
		set -eu
		HOME=$(mktemp -d)
		export HOME
		trap 'rm -rf "$HOME"' 0
		curl() { exit 77; }
		case "$1" in
			archive) mkdir "$HOME/.engramma" ;;
			binary) mkdir -p "$HOME/.cargo/bin" && touch "$HOME/.cargo/bin/engramma" ;;
		esac
		set --
		( . ./dist/engramma/install.sh )
	`, "probe", existing], { env: { PATH: "/usr/bin:/bin" }, encoding: "utf8" });
	assert.equal(probe.status, existing === "fresh" ? 77 : 1, probe.stderr);
	if (existing !== "fresh") assert.match(probe.stderr, /upgrading-a-v1-archive/);
}
