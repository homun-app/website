// The changelog pages of the built site: /changelog/ (Homun) and
// /engramma/changelog/ list every version of their history snapshot, newest
// first, and so do their feeds. Run after `astro build`.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ENGRAMMA_CHANGELOG, ENGRAMMA_RELEASE, ENGRAMMA_ROADMAP } from "../src/data/engramma.mjs";
import { historyEntries, versionAnchor } from "../src/lib/changelog.mjs";

const read = (path) => readFileSync(path, "utf8");
const english = JSON.parse(read("src/data/homun-release-notes-en.json"));

for (const { product, history, page, overlay } of [
	{ product: "homun", history: "src/data/changelog/homun.json", page: "changelog", overlay: english },
	{ product: "engramma", history: "src/data/changelog/engramma.json", page: "engramma/changelog", overlay: {} },
]) {
	const entries = historyEntries(JSON.parse(read(history)), overlay);
	const html = read(`dist/${page}/index.html`);
	const rss = read(`dist/${page}/rss.xml`);

	// One article per version, in the order of the history, each with its notes.
	const articles = [...html.matchAll(/<article id="([^"]+)"[^>]*data-version="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
	assert.deepEqual(articles.map((match) => match[2]), entries.map(({ version }) => version), `${page}: every version, newest first`);
	for (const [index, entry] of entries.entries()) {
		const [, id, , article] = articles[index];
		assert.equal(id, versionAnchor(entry.version));
		assert.equal(article.includes(">Pre-release<"), entry.prerelease, `${entry.version} must say whether it is a pre-release`);
		if (entry.body) assert.ok(article.includes('class="version-notes'), `${entry.version} must show its notes`);
		// A link only to a release that exists.
		assert.equal(article.includes("Open the GitHub release"), Boolean(entry.githubUrl), `${entry.version}: link only to a live release`);
		if (entry.githubUrl) assert.ok(article.includes(`href="${entry.githubUrl}"`));
	}
	// The notes are rendered, not shown as Markdown.
	assert.ok(!/<p>[^<]*\*\*[^<]*\*\*/.test(html), `${page}: Markdown left unrendered`);
	assert.ok(html.includes(`href="/${page}/rss.xml"`), `${page}: link to the feed`);

	const items = [...rss.matchAll(/<item>[\s\S]*?<link>([^<]+)<\/link>/g)].map((match) => match[1]);
	assert.deepEqual(
		items,
		entries.map(({ version }) => `https://homun.app/${page}/#${versionAnchor(version)}`),
		`${page}/rss.xml: every version, newest first`,
	);
}

// «Latest» on Homun's page is the newest stable version of the history.
const homunPage = read("dist/changelog/index.html");
assert.equal((homunPage.match(/>Latest</g) ?? []).length, 1, "one «Latest» on the Homun changelog");
assert.ok(homunPage.includes(">Homun 2<"), "the Homun 2 versions are marked as such");

// The Engramma page leads to every version; its roadmap names only the
// current release by hand, and the changelog for the rest.
const engrammaPage = read("dist/engramma/index.html");
assert.ok(engrammaPage.includes(`href="${ENGRAMMA_CHANGELOG}"`), "the Engramma page links its changelog");
const shipped = ENGRAMMA_ROADMAP.now.releases.filter(({ version }) => /^\d/.test(version));
assert.equal(shipped.length, 1, "the roadmap's «Now» lists the current release only, the changelog has the rest");
assert.ok(shipped[0].version.startsWith(ENGRAMMA_RELEASE.version.split("-")[0]));
assert.ok(ENGRAMMA_ROADMAP.now.releases.some(({ href }) => href === ENGRAMMA_CHANGELOG), "«Now» links every version");

console.log("Changelog pages contract passed");
