// The history of a product's versions, as the website keeps it: one snapshot
// per product in `src/data/changelog/<product>.json`.
//
// - The notes come from the product's CHANGELOG.md (append-only, in git): a
//   `## [x.y.z] — date` or `## [x.y.z-beta.N] - date` section per version.
// - A GitHub Release adds only what a release has: when it was published, its
//   page and, for Homun, the roadmap projects it ships. A version that is in
//   no CHANGELOG but was released keeps the notes of its release.
// - The snapshot is append-only: a version once in it stays, even when its
//   release is deleted or its section leaves the CHANGELOG. Only its link to a
//   release that is gone is dropped.
import { newestFirst, notesBody, parseTag, summaryOf } from "../../src/lib/changelog.mjs";

export const HISTORY_SCHEMA_VERSION = 1;

const versionHeading = /^\[?v?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)\]?\s*(?:[—–-]+\s*(\d{4}-\d{2}-\d{2}))?\s*$/;
const isoDate = /^\d{4}-\d{2}-\d{2}$/;

/**
 * The versions of a CHANGELOG.md, in the order of the file. `[Unreleased]`
 * and whatever follows it until the next version are left out; an `##`
 * heading that is not a version, inside a version, is one of its sections
 * (`### …`); the link definitions of Keep a Changelog are dropped.
 */
export function parseChangelog(markdown) {
	const text = String(markdown ?? "").replaceAll("\r\n", "\n");
	const headings = [...text.matchAll(/^##[ \t]+(.+?)[ \t]*$/gm)];
	const versions = [];
	let current = null;
	for (const [index, heading] of headings.entries()) {
		const content = text.slice(heading.index + heading[0].length, headings[index + 1]?.index ?? text.length);
		const title = heading[1];
		const version = title.match(versionHeading);
		if (version) {
			if (!version[2]) throw new Error(`CHANGELOG version ${version[1]} has no date`);
			current = { version: `v${version[1]}`, date: version[2], parts: [content] };
			versions.push(current);
		} else if (/^\[?unreleased\]?$/i.test(title.trim())) {
			current = null;
		} else if (current) {
			current.parts.push(`### ${title}${content}`);
		}
	}
	const seen = new Set();
	return versions.map(({ version, date, parts }) => {
		if (seen.has(version)) throw new Error(`CHANGELOG lists ${version} twice`);
		seen.add(version);
		const body = parts.join("")
			.split("\n")
			.filter((line) => !/^\[[^\]]+\]:\s+\S+\s*$/.test(line))
			.join("\n")
			.replace(/\n{3,}/g, "\n\n")
			.trim();
		return {
			version,
			date,
			prerelease: parseTag(version).pre.length > 0,
			summary: summaryOf(body),
			body,
			source: "changelog",
		};
	});
}

// A history entry from a release normalized by `normalizeReleases`
// (github-product-data.mjs): the notes are those of its GitHub Release.
export function entryFromRelease(release) {
	const body = notesBody(release);
	return {
		version: release.version,
		date: release.publishedAt.slice(0, 10),
		prerelease: release.prerelease === true || parseTag(release.version)?.pre.length > 0,
		summary: summaryOf(body),
		body,
		source: "github-release",
	};
}

// What a release that exists now adds to the version's entry.
function releaseFacts(release) {
	return {
		publishedAt: release.publishedAt,
		githubUrl: release.githubUrl,
		...(release.projectSlugs?.length ? { projectSlugs: [...release.projectSlugs] } : {}),
	};
}

/**
 * The entries a sync reads now: every version of the CHANGELOG, with the
 * facts of its release when the release exists, and the releases the
 * CHANGELOG does not list.
 */
export function currentEntries(changelogEntries, releases = []) {
	const byVersion = new Map(releases.map((release) => [release.version, release]));
	const entries = changelogEntries.map((entry) => {
		const release = byVersion.get(entry.version);
		return release ? { ...entry, ...releaseFacts(release) } : { ...entry };
	});
	const listed = new Set(entries.map(({ version }) => version));
	for (const release of releases) {
		if (!listed.has(release.version)) entries.push({ ...entryFromRelease(release), ...releaseFacts(release) });
	}
	return entries;
}

/**
 * The next snapshot's entries: the current ones, and every earlier entry the
 * current ones no longer have. An entry keeps its notes from the CHANGELOG
 * over those of a release, its publication time and roadmap projects once
 * known, and a link only to a release that exists now.
 */
export function mergeHistory(previousItems, currentItems) {
	const current = new Map(currentItems.map((entry) => [entry.version, entry]));
	const merged = new Map();
	for (const earlier of previousItems) {
		const now = current.get(earlier.version);
		if (!now) {
			const { githubUrl: _gone, ...kept } = earlier;
			merged.set(earlier.version, kept);
			continue;
		}
		const notes = now.source === "changelog" || earlier.source !== "changelog" ? now : earlier;
		const entry = {
			version: now.version,
			date: notes.date,
			prerelease: notes.prerelease,
			summary: notes.summary,
			body: notes.body,
			source: notes.source,
		};
		const publishedAt = now.publishedAt ?? earlier.publishedAt;
		const projectSlugs = now.projectSlugs ?? earlier.projectSlugs;
		if (publishedAt) entry.publishedAt = publishedAt;
		if (now.githubUrl) entry.githubUrl = now.githubUrl;
		if (projectSlugs?.length) entry.projectSlugs = projectSlugs;
		merged.set(entry.version, entry);
	}
	for (const entry of currentItems) {
		if (!merged.has(entry.version)) merged.set(entry.version, { ...entry });
	}
	return [...merged.values()].sort(newestFirst);
}

/** Every version of `previous` must still be in `next`. */
export function assertAppendOnly(previous, next) {
	const kept = new Set(next.items.map(({ version }) => version));
	const lost = previous.items.map(({ version }) => version).filter((version) => !kept.has(version));
	if (lost.length) throw new Error(`The ${next.product} history would lose ${lost.join(", ")}`);
}

export function validateHistory(snapshot, product) {
	const problems = [];
	if (snapshot?.schemaVersion !== HISTORY_SCHEMA_VERSION) problems.push(`schemaVersion must be ${HISTORY_SCHEMA_VERSION}`);
	if (snapshot?.product !== product) problems.push(`product must be ${product}`);
	if (typeof snapshot?.source !== "string" || !snapshot.source.startsWith("https://github.com/")) {
		problems.push("source must be the CHANGELOG on GitHub");
	}
	if (!Array.isArray(snapshot?.items) || snapshot.items.length === 0) {
		problems.push("items must list at least one version");
	} else {
		const seen = new Set();
		for (const [index, item] of snapshot.items.entries()) {
			const label = item?.version ?? `items[${index}]`;
			if (!parseTag(item?.version) || !String(item.version).startsWith("v")) problems.push(`${label}: version must be a v-prefixed tag`);
			if (seen.has(item?.version)) problems.push(`${label}: listed twice`);
			seen.add(item?.version);
			if (!isoDate.test(item?.date ?? "")) problems.push(`${label}: date must be YYYY-MM-DD`);
			if (typeof item?.prerelease !== "boolean") problems.push(`${label}: prerelease must be a boolean`);
			if (typeof item?.summary !== "string" || typeof item?.body !== "string") problems.push(`${label}: summary and body must be text`);
			// Some early GitHub Releases shipped without notes; a CHANGELOG section never does.
			if (item?.source === "changelog" && !item?.summary && !item?.body) problems.push(`${label}: has no notes`);
			if (!["changelog", "github-release"].includes(item?.source)) problems.push(`${label}: unknown source`);
			if (item?.githubUrl !== undefined && !/^https:\/\/github\.com\/homun-app\/[\w.-]+\/releases\/tag\//.test(item.githubUrl)) {
				problems.push(`${label}: githubUrl must be a release of homun-app`);
			}
			if (item?.publishedAt !== undefined && Number.isNaN(Date.parse(item.publishedAt))) problems.push(`${label}: publishedAt must be a time`);
			if (index > 0 && newestFirst(snapshot.items[index - 1], item) >= 0) {
				problems.push(`${label}: items must go newest first`);
			}
		}
	}
	if (problems.length) throw new Error(`Invalid ${product} history:\n- ${problems.join("\n- ")}`);
	return snapshot;
}
