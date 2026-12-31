import { ENGRAMMA_RELEASE } from "../src/data/engramma.mjs";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(`../dist/${path}`, import.meta.url), "utf8");
const plain = (html) => html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/\s+/g, " ");
const releases = JSON.parse(
	await readFile(new URL("../src/data/releases.json", import.meta.url), "utf8"),
);
// The changelog shows stable releases as its evidence: a pre-release is
// a channel, not what the page hands out.
const visibleStableReleases = releases.items.filter(({ prerelease }) => !prerelease).slice(0, 4).map(({ version }) => version);
const [latestVersion, previousVersion] = visibleStableReleases;

function assertNoNestedAnchors(html) {
	let depth = 0;
	for (const [token] of html.matchAll(/<\/?a\b[^>]*>/gi)) {
		depth += token.startsWith("</") ? -1 : 1;
		assert.ok(depth >= 0 && depth <= 1, "Page contains nested or unmatched links");
	}
	assert.equal(depth, 0, "Page contains an unmatched link");
}

const [changelogHtml, rss] = await Promise.all([
	read("changelog/index.html"),
	read("changelog/rss.xml"),
]);

// The public roadmap is no longer published: no page is built, and every old URL leads to Vision & Changelog.
const oldRoadmapSlugs = [
	"homun-flow",
	"operational-workspace",
	"team-spaces-roles",
	"homun-mobile",
	"more-ways-to-reach-homun",
	"adaptive-company-intelligence",
	"voice-meeting-capture",
	"developer-platform",
	"client-work",
	"sales-operations",
	"content-marketing",
	"internal-operations",
	"customer-support",
	"mobile-companion",
	"shared-spaces",
	"voice-capture",
];
assert.ok(!existsSync(new URL("../dist/roadmap/archive/index.html", import.meta.url)), "The roadmap archive page must not be built");
const redirect = await read("roadmap/index.html");
assert.ok(redirect.includes("url=/vision/"), "The old roadmap must redirect to Vision & Changelog");
for (const slug of oldRoadmapSlugs) {
	const stub = await read(`roadmap/${slug}/index.html`);
	assert.ok(stub.includes("url=/vision/"), `The old roadmap URL /roadmap/${slug}/ must redirect to Vision & Changelog`);
}

// No built page links to the removed roadmap.
const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const builtPages = (await readdir(dist, { recursive: true })).filter((name) => name.endsWith(".html"));
assert.ok(builtPages.length > 0, "No built page found");
for (const name of builtPages) {
	const html = await readFile(join(dist, name), "utf8");
	assert.ok(!html.includes('href="/roadmap'), `${name} still links to the removed roadmap`);
}

const vision = await read("vision/index.html");
assert.ok(vision.includes('id="vision"') && vision.includes('id="changelog"'));
assert.ok(vision.indexOf('id="vision"') < vision.indexOf('id="changelog"'));
assertNoNestedAnchors(vision);
const changelog = vision.slice(vision.indexOf('id="changelog"'));
// The newest Homun beta of the snapshot, not a version written here: the
// releases on GitHub change (6/12/2026 only the latest beta is kept).
const homunBeta = releases.items.find(({ prerelease }) => prerelease)?.version;
assert.ok(homunBeta, "the snapshot must hold the Homun beta");
assert.ok(changelog.includes(ENGRAMMA_RELEASE.tag) && changelog.includes(homunBeta));
for (const system of ["homun", "engramma", "totum"]) {
	assert.ok(vision.includes(`data-changelog-system="${system}"`), `Vision must include ${system} entries`);
	if (system === "homun") continue; // its page is the home: check-homepage.mjs and check-news.mjs
	const product = await read(`${system}/index.html`);
	// The product roadmap section is gone: the changelog is the page's own section.
	assert.ok(!product.includes(`id="${system}-roadmap"`), `${system} must not render the removed roadmap section`);
	assert.ok(product.includes(`id="${system}-changelog"`), `${system} must render its changelog`);
	// Engramma has a page with every version; Totum's milestones are on Vision.
	const fullChangelog = { engramma: "/engramma/changelog/" }[system] ?? `/vision/?system=${system}#changelog`;
	assert.ok(product.includes(`href="${fullChangelog}"`), `${system}: «Full changelog» must lead to ${fullChangelog}`);
	// Up to three recent entries.
	const entries = [...product.matchAll(new RegExp(`data-changelog-system="${system}"`, "g"))].length;
	assert.ok(entries >= 1 && entries <= 3, `${system} shows ${entries} changelog entries, not 1 to 3`);
}

// With fewer than two stable releases there is no order to check.
if (latestVersion && previousVersion) {
	assert.ok(changelogHtml.includes(latestVersion), "Changelog is missing the latest release");
	assert.ok(changelogHtml.includes(previousVersion), "Changelog is missing the previous release");
	assert.ok(changelogHtml.indexOf(latestVersion) < changelogHtml.indexOf(previousVersion), "Changelog release order is wrong");
	assert.ok(rss.includes(latestVersion), "RSS is missing the latest release");
	assert.ok(rss.includes(previousVersion), "RSS is missing the previous release");
	assert.ok(rss.indexOf(latestVersion) < rss.indexOf(previousVersion), "RSS release order is wrong");
}

console.log("Roadmap removal and rendered page contract passed");
