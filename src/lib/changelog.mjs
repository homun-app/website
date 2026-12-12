// The version history the website publishes for each product. It is read from
// the snapshots in `src/data/changelog/` (kept by `npm run sync:changelogs`
// from each product's CHANGELOG.md, append-only) and never from the GitHub
// Releases: a release can be deleted to tidy the downloads, a version that
// shipped cannot.

// A release tag, with or without "v": 0.3.1001-beta.30, v0.7.5-beta.1.
const tagPattern = /^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/;

export function parseTag(tag) {
	const match = tagPattern.exec(String(tag ?? "").trim());
	if (!match) return null;
	return {
		core: [Number(match[1]), Number(match[2]), Number(match[3])],
		pre: match[4] ? match[4].split(".") : [],
	};
}

// Semantic Versioning precedence (semver.org §11): the core numbers, then a
// pre-release before its version, then the pre-release identifiers one by one,
// numbers by value. Negative when `a` comes first.
export function compareTags(a, b) {
	const left = parseTag(a);
	const right = parseTag(b);
	if (!left || !right) {
		if (left || right) return left ? 1 : -1;
		return String(a).localeCompare(String(b));
	}
	for (let index = 0; index < 3; index += 1) {
		if (left.core[index] !== right.core[index]) return left.core[index] - right.core[index];
	}
	if (!left.pre.length || !right.pre.length) return right.pre.length - left.pre.length;
	for (let index = 0; index < Math.max(left.pre.length, right.pre.length); index += 1) {
		const x = left.pre[index];
		const y = right.pre[index];
		if (x === undefined) return -1;
		if (y === undefined) return 1;
		const xNumber = /^\d+$/.test(x);
		const yNumber = /^\d+$/.test(y);
		if (xNumber && yNumber && Number(x) !== Number(y)) return Number(x) - Number(y);
		if (xNumber !== yNumber) return xNumber ? -1 : 1;
		if (x !== y) return x < y ? -1 : 1;
	}
	return 0;
}

/**
 * Newest first: by the date of the version, then by version on the same day.
 * Not by version alone: Homun published 0.3.1001 before the 0.3.1001 betas.
 */
export const newestFirst = (a, b) =>
	(a.date === b.date ? 0 : a.date < b.date ? 1 : -1) || compareTags(b.version, a.version);

// The anchor of a version on its changelog page: v0.3.1001-beta.30 → v0-3-1001-beta-30.
export const versionAnchor = (version) => version.replace(/[^a-zA-Z0-9]+/g, "-").toLowerCase();

// Plain text of a line of Markdown, for cards and feeds.
export function plainText(markdown = "") {
	return String(markdown)
		.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
		.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
		.replace(/\*\*(.+?)\*\*|__(.+?)__/g, "$1$2")
		.replace(/`([^`]+)`/g, "$1")
		.replace(/(^|\W)[*_]([^*_]+)[*_](?=\W|$)/g, "$1$2")
		.replace(/\s+/g, " ")
		.trim();
}

// The top-level bullets of a Markdown body, each as one line of plain text.
export function bulletsOf(body = "") {
	const bullets = [];
	for (const line of String(body).split("\n")) {
		const start = line.match(/^[-*+]\s+(.*)$/);
		if (start) bullets.push(start[1]);
		// A wrapped bullet goes on, indented; a nested list does not join it.
		else if (bullets.length && /^\s+\S/.test(line) && !/^\s+[-*+]\s/.test(line)) {
			bullets[bullets.length - 1] += ` ${line.trim()}`;
		}
	}
	return bullets.map(plainText).filter(Boolean);
}

const overlaySections = [
	["What's new", "highlights"],
	["Improvements", "improvements"],
	["Fixes", "fixes"],
];

// The Markdown body of notes kept as a summary and lists: those of a GitHub
// Release (normalizeReleases) or the English notes of an older Homun version
// (homun-release-notes-en.json: those were written in Italian). Like a
// CHANGELOG section, the body opens with the summary.
export function notesBody(notes) {
	const sections = overlaySections
		.filter(([, key]) => notes[key]?.length)
		.map(([title, key]) => `### ${title}\n\n${notes[key].map((item) => `- ${item}`).join("\n")}`);
	return [notes.summary?.trim(), ...sections].filter(Boolean).join("\n\n");
}

// The first paragraph of a body that is prose, as plain text: the summary of
// a version, for cards and feeds.
export function summaryOf(body = "") {
	const intro = String(body).split(/^#{1,6}\s/m)[0];
	const paragraph = intro
		.split(/\n[ \t]*\n/)
		.map((block) => block.trim())
		.find((block) => block && !/^(?:[-*+]\s|>|<!--|Roadmap:)/i.test(block));
	return paragraph ? plainText(paragraph) : "";
}

/**
 * The entries of a history snapshot as the pages show them: newest first,
 * with English notes where `overlay` has some for the version.
 */
export function historyEntries(snapshot, overlay = {}) {
	return [...snapshot.items]
		.map((item) => {
			const notes = overlay[item.version];
			if (!notes) return { ...item };
			// English notes replace the Italian ones whole: a version whose
			// English notes are a summary alone shows the summary alone.
			return { ...item, summary: plainText(notes.summary ?? ""), body: notesBody(notes) };
		})
		.sort(newestFirst);
}
