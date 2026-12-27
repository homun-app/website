// The version history of Homun and Engramma: the CHANGELOG parser, the
// append-only merge, the sync, and the snapshots in src/data/changelog/.
// No build needed: the sync workflow runs it before it commits.
import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
	assertAppendOnly,
	currentEntries,
	mergeHistory,
	parseChangelog,
	validateHistory,
} from "./lib/changelog-history.mjs";
import { syncChangelog } from "./sync-changelogs.mjs";
import { compareTags, historyEntries, newestFirst } from "../src/lib/changelog.mjs";
import { ENGRAMMA_RELEASE } from "../src/data/engramma.mjs";
import { renderNotes } from "../src/lib/changelog-markdown.mjs";

// --- Versions in order ---------------------------------------------------
assert.ok(compareTags("v0.3.1001-beta.10", "v0.3.1001-beta.9") > 0, "beta.10 comes after beta.9");
assert.ok(compareTags("v0.3.1001", "v0.3.1001-beta.30") > 0, "a version comes after its pre-releases");
assert.ok(compareTags("0.7.0-beta.5", "v0.6.24-beta.1") > 0);
assert.equal(compareTags("v1.2.3", "1.2.3"), 0);
// On the page, the date leads: Homun published 0.3.1001 before its betas.
assert.ok(newestFirst({ version: "v0.3.1001-beta.1", date: "2026-11-10" }, { version: "v0.3.1001", date: "2026-11-03" }) < 0);
assert.ok(newestFirst({ version: "v0.3.1001-beta.15", date: "2026-11-20" }, { version: "v0.3.1001-beta.10", date: "2026-11-20" }) < 0);

// --- The CHANGELOG formats -----------------------------------------------
// Homun: `## [x.y.z] — date`, an `##` section inside a version, and an
// `[Unreleased]` block at the bottom with sections of its own.
const homunMarkdown = `# Changelog

Intro of the file.

## [0.3.1001-beta.2] — 2026-11-10

Second **beta**.

### What's new

- **One.** A bullet that
  wraps.
- Two.

## [0.3.1001] — 2026-11-03

The stable one.

## Fixes

- A fix.

## [Unreleased]

## Highlights

- Not released yet.
`;
const homun = parseChangelog(homunMarkdown);
assert.deepEqual(homun.map(({ version }) => version), ["v0.3.1001-beta.2", "v0.3.1001"]);
assert.deepEqual(homun.map(({ prerelease }) => prerelease), [true, false]);
assert.equal(homun[0].date, "2026-11-10");
assert.equal(homun[0].summary, "Second beta.", "the summary is the first paragraph, as plain text");
assert.ok(homun[0].body.startsWith("Second **beta**."), "the body keeps the Markdown, summary included");
assert.ok(homun[0].body.includes("- **One.** A bullet that\n  wraps."));
assert.ok(homun[1].body.includes("### Fixes\n\n- A fix."), "an ## heading inside a version is one of its sections");
assert.ok(!homun.some(({ body }) => body.includes("Not released yet")), "[Unreleased] is left out, sections and all");

// Engramma: Keep a Changelog, `## [x.y.z-beta.N] - date`, [Unreleased] on top
// and the link definitions at the bottom.
const engrammaMarkdown = `# Changelog

## [Unreleased]

- Work in progress.

## [0.7.5-beta.1] - 2026-12-12

For the beta developers.

### Added

- **Docs link.**

### Fixed

- Something.

## [0.7.4-beta.1] - 2026-12-11

### Added

- First bullet, no intro.

[Unreleased]: https://github.com/homun-app/engramma/compare/v0.7.5-beta.1...HEAD
[0.7.5-beta.1]: https://github.com/homun-app/engramma/compare/v0.7.4-beta.1...v0.7.5-beta.1
`;
const engramma = parseChangelog(engrammaMarkdown);
assert.deepEqual(engramma.map(({ version }) => version), ["v0.7.5-beta.1", "v0.7.4-beta.1"]);
assert.ok(!engramma.some(({ body }) => body.includes("Work in progress") || body.includes("compare/")));
assert.equal(engramma[1].summary, "", "a version that opens with a section has no summary paragraph");
assert.throws(() => parseChangelog("## [1.0.0] — 2026-01-01\n\nA.\n\n## [1.0.0] — 2026-01-02\n\nB."), /twice/);
assert.throws(() => parseChangelog("## [1.0.0]\n\nNo date."), /no date/);

// --- The notes reach the page as safe HTML ---------------------------------------
// A CHANGELOG is another repository's text, committed by an unattended sync.
const hostile = await renderNotes([
	"Intro <script>alert(1)</script> <img src=x onerror=alert(1)>",
	"",
	"- [link](javascript:alert(1)) and **bold** and `<cell>`",
	"",
	"<iframe src=\"https://example.com\"></iframe>",
].join("\n"));
assert.ok(!/<script|<img|<iframe|onerror|javascript:/i.test(hostile), `unsafe HTML in rendered notes: ${hostile}`);
assert.ok(hostile.includes("<strong>bold</strong>") && hostile.includes("<code>&#x3C;cell></code>"), "Markdown still renders");

// A file of the product's repository opens there, at the version of the notes.
const linked = await renderNotes(
	"[guide](docs/windows.md) [site](https://homun.app/) [bad](javascript:alert(1))",
	"https://github.com/homun-app/engramma/releases/tag/v0.8.0-beta.8",
);
assert.ok(linked.includes('href="https://github.com/homun-app/engramma/blob/v0.8.0-beta.8/docs/windows.md"'), linked);
assert.ok(linked.includes('href="https://homun.app/"') && !linked.includes("javascript:"), linked);

// --- Append-only ------------------------------------------------------------
const release = (version, extra = {}) => ({
	version,
	name: version.slice(1),
	publishedAt: "2026-12-11T10:00:00Z",
	githubUrl: `https://github.com/homun-app/engramma/releases/tag/${version}`,
	prerelease: true,
	summary: "From the release.",
	highlights: ["A highlight."],
	improvements: [],
	fixes: [],
	platforms: [],
	assets: [],
	projectSlugs: [],
	...extra,
});
const first = mergeHistory([], currentEntries(engramma, [release("v0.7.4-beta.1"), release("v0.7.3-beta.1")]));
assert.deepEqual(first.map(({ version }) => version), ["v0.7.5-beta.1", "v0.7.4-beta.1", "v0.7.3-beta.1"]);
assert.equal(first[1].source, "changelog", "the CHANGELOG's notes win over the release's");
assert.equal(first[1].publishedAt, "2026-12-11T10:00:00Z");
assert.ok(first[1].githubUrl, "a release that exists is linked");
assert.equal(first[2].source, "github-release", "a release missing from the CHANGELOG keeps its own notes");
assert.ok(first[2].body.startsWith("From the release."));

// The release of 0.7.4 is deleted and 0.7.3 leaves the CHANGELOG and GitHub:
// both versions stay, without a link; 0.7.4 keeps its time and notes.
const second = mergeHistory(first, currentEntries(engramma, []));
assert.deepEqual(second.map(({ version }) => version), first.map(({ version }) => version));
assert.equal(second[1].githubUrl, undefined, "no link to a release that is gone");
assert.equal(second[1].publishedAt, "2026-12-11T10:00:00Z", "the time of a release once seen is kept");
assert.equal(second[2].body, first[2].body);
// A CHANGELOG cut down to its newest version loses nothing either.
const third = mergeHistory(second, currentEntries(engramma.slice(0, 1), []));
assert.deepEqual(third.map(({ version }) => version), first.map(({ version }) => version));
assert.throws(
	() => assertAppendOnly({ product: "engramma", items: first }, { product: "engramma", items: first.slice(1) }),
	/would lose v0\.7\.5-beta\.1/,
);

// --- The sync, end to end on a temporary copy ---------------------------------
const root = await mkdtemp(join(tmpdir(), "changelog-sync-"));
try {
	await mkdir(join(root, "src/data/changelog"), { recursive: true });
	const snapshotPath = join(root, "src/data/changelog/engramma.json");
	const seed = {
		schemaVersion: 1,
		product: "engramma",
		source: "https://github.com/homun-app/engramma/blob/main/CHANGELOG.md",
		contentUpdatedAt: "2026-12-01T00:00:00.000Z",
		items: [{ version: "v0.6.17-beta.1", date: "2026-11-25", prerelease: true, summary: "Old.", body: "Old.", source: "changelog" }],
	};
	await writeFile(snapshotPath, JSON.stringify(seed));
	let changelogBody = engrammaMarkdown;
	const fetchImpl = async (url) => {
		if (url === "https://raw.githubusercontent.com/homun-app/engramma/main/CHANGELOG.md") {
			return new Response(changelogBody, { status: 200 });
		}
		if (url.startsWith("https://api.github.com/repos/homun-app/engramma/releases")) {
			return new Response(JSON.stringify([{
				tag_name: "v0.7.4-beta.1",
				name: "0.7.4-beta.1",
				draft: false,
				prerelease: true,
				published_at: "2026-12-11T23:52:28Z",
				html_url: "https://github.com/homun-app/engramma/releases/tag/v0.7.4-beta.1",
				body: "",
				assets: [],
			}]), { status: 200 });
		}
		throw new Error(`Unexpected request: ${url}`);
	};
	const options = { fetchImpl, root, token: null, clock: () => "2026-12-12T00:00:00.000Z" };

	const dry = await syncChangelog("engramma", options);
	assert.equal(dry.status, "WOULD_CHANGE");
	assert.equal(await readFile(snapshotPath, "utf8"), JSON.stringify(seed), "a dry run writes nothing");

	const wrote = await syncChangelog("engramma", { ...options, write: true });
	assert.equal(wrote.status, "WROTE_CHANGE");
	assert.deepEqual(wrote.added, ["v0.7.5-beta.1", "v0.7.4-beta.1"]);
	const written = JSON.parse(await readFile(snapshotPath, "utf8"));
	assert.deepEqual(written.items.map(({ version }) => version), ["v0.7.5-beta.1", "v0.7.4-beta.1", "v0.6.17-beta.1"],
		"a version the CHANGELOG no longer lists stays");
	assert.equal(written.contentUpdatedAt, "2026-12-12T00:00:00.000Z");
	assert.equal(written.items[1].githubUrl, "https://github.com/homun-app/engramma/releases/tag/v0.7.4-beta.1");

	assert.equal((await syncChangelog("engramma", { ...options, write: true })).status, "NO_CHANGE", "the sync is idempotent");

	// A CHANGELOG that reads as empty (a fetch or a format gone wrong) writes nothing.
	changelogBody = "# Changelog\n\nNothing here.\n";
	const before = await readFile(snapshotPath, "utf8");
	await assert.rejects(syncChangelog("engramma", { ...options, write: true }), /lists no version/);
	assert.equal(await readFile(snapshotPath, "utf8"), before);
} finally {
	await rm(root, { recursive: true, force: true });
}

// --- The snapshots of the site --------------------------------------------------
const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const homunHistory = validateHistory(read("src/data/changelog/homun.json"), "homun");
const engrammaHistory = validateHistory(read("src/data/changelog/engramma.json"), "engramma");
const homunVersions = new Set(homunHistory.items.map(({ version }) => version));
const engrammaVersions = new Set(engrammaHistory.items.map(({ version }) => version));

// Every Homun release the site ever published stays: the 97 of the snapshot
// frozen on 6/12/2026, and the betas published after it.
const frozen = read("scripts/fixtures/public-releases-v2.json");
assert.equal(frozen.items.length, 97);
for (const { version } of frozen.items) assert.ok(homunVersions.has(version), `Homun history lost ${version}`);
for (const version of ["v0.3.1000", "v0.3.1001", ...Array.from({ length: 10 }, (_, index) => `v0.3.1001-beta.${index + 21}`).filter((version) => version !== "v0.3.1001-beta.21")]) {
	assert.ok(homunVersions.has(version), `Homun history is missing ${version}`);
}
// The download mirror and the history agree: every release on GitHub is a version.
for (const { version } of read("src/data/releases.json").items) {
	assert.ok(homunVersions.has(version), `${version} is released but not in the history`);
	assert.ok(homunHistory.items.find((item) => item.version === version).githubUrl, `${version} must link its release`);
}
// Engramma: from 0.6.17-beta.1, and the version the site installs.
assert.ok(engrammaVersions.has("v0.6.17-beta.1"));
assert.ok(engrammaVersions.has(ENGRAMMA_RELEASE.tag), `Engramma history is missing ${ENGRAMMA_RELEASE.tag}, the version the site installs`);

// The site is in English: the Homun versions written in Italian have English notes.
const english = read("src/data/homun-release-notes-en.json");
const italian = /^### (?:Novità|Correzioni|Miglioramenti)\b/m;
for (const entry of historyEntries(homunHistory, english)) {
	if (entry.source === "changelog") assert.ok(!italian.test(entry.body), `${entry.version} needs English notes in homun-release-notes-en.json`);
}

console.log(`Changelog history contract passed: Homun ${homunVersions.size} versions, Engramma ${engrammaVersions.size}`);
