import { ENGRAMMA_RELEASE } from "../src/data/engramma.mjs";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../dist/${path}`, import.meta.url), "utf8");
const plain = (html) => html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/\s+/g, " ");
const releases = JSON.parse(
	await readFile(new URL("../src/data/releases.json", import.meta.url), "utf8"),
);
// The roadmap page shows stable releases as its evidence: a pre-release is
// a channel, not what the page hands out.
const visibleRoadmapReleases = releases.items.filter(({ prerelease }) => !prerelease).slice(0, 4).map(({ version }) => version);
const [latestVersion, previousVersion] = visibleRoadmapReleases;

function assertNoNestedAnchors(html) {
	let depth = 0;
	for (const [token] of html.matchAll(/<\/?a\b[^>]*>/gi)) {
		depth += token.startsWith("</") ? -1 : 1;
		assert.ok(depth >= 0 && depth <= 1, "Roadmap contains nested or unmatched links");
	}
	assert.equal(depth, 0, "Roadmap contains an unmatched link");
}

const [roadmapHtml, flowHtml, clientHtml, adaptiveHtml, mobileHtml, changelogHtml, rss] = await Promise.all([
	read("roadmap/archive/index.html"),
	read("roadmap/homun-flow/index.html"),
	read("roadmap/client-work/index.html"),
	read("roadmap/adaptive-company-intelligence/index.html"),
	read("roadmap/homun-mobile/index.html"),
	read("changelog/index.html"),
	read("changelog/rss.xml"),
]);
const redirect = await read("roadmap/index.html");
assert.ok(redirect.includes("url=/vision/"), "The old roadmap must redirect to Vision & Changelog");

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
	const product = await read(`${system}/index.html`);
	const direction = product.indexOf(`id="${system}-roadmap"`);
	const changelog = product.indexOf(`id="${system}-changelog"`);
	assert.ok(direction >= 0 && changelog > direction, `${system} must show Now & Next before its changelog`);
	// Homun and Engramma have a page with every version; Totum's milestones are on Vision.
	const fullChangelog = { homun: "/changelog/", engramma: "/engramma/changelog/" }[system] ?? `/vision/?system=${system}#changelog`;
	assert.ok(product.includes(`href="${fullChangelog}"`), `${system}: «Full changelog» must lead to ${fullChangelog}`);
	// Up to three recent entries: Homun keeps only its latest beta on GitHub (6/12/2026).
	const entries = [...product.matchAll(new RegExp(`data-changelog-system="${system}"`, "g"))].length;
	assert.ok(entries >= 1 && entries <= 3, `${system} shows ${entries} changelog entries, not 1 to 3`);
}
const roadmapText = plain(roadmapHtml);
const flowText = plain(flowHtml);
const clientText = plain(clientHtml);
const adaptiveText = plain(adaptiveHtml);
const mobileText = plain(mobileHtml);

for (const [legacy, target] of [
	["mobile-companion", "/roadmap/homun-mobile"],
	["shared-spaces", "/roadmap/team-spaces-roles"],
	["voice-capture", "/roadmap/voice-meeting-capture"],
]) {
	const redirectHtml = await read(`roadmap/${legacy}/index.html`);
	assert.ok(redirectHtml.includes(target), `Legacy route ${legacy} does not redirect to ${target}`);
}

// The copy of the Lovable redesign (src/site/sections/RoadmapPage.tsx); the programs and
// workflows in it come from roadmap.json.
const requiredMainCopy = [
	"Ecosystem roadmap",
	"AI that keeps your company moving.",
	"Where Homun is today",
	"From capable workspace to coordinated work.",
	"Homun Operational Workspace",
	"Homun Flow",
	"How the system expands",
	"One core. Three directions.",
	"Team & Reach",
	"Workflow Products",
	"Company Intelligence",
	"Where should Homun work first?",
	"First pilot candidate",
	"Evidence and future directions",
];
for (const required of requiredMainCopy) assert.ok(roadmapText.includes(required), `Roadmap missing: ${required}`);
// «Product evidence» lists the stable releases: with none published yet the block is not drawn.
if (visibleRoadmapReleases.length > 0) assert.ok(roadmapText.includes("Product evidence"), "Roadmap missing: Product evidence");
for (const version of visibleRoadmapReleases) {
	assert.ok(roadmapText.includes(version), `Roadmap is missing visible release: ${version}`);
}

const orderedSections = [
	"AI that keeps your company moving.",
	"Where Homun is today",
	"Building now",
	"How the system expands",
	"Team & Reach",
	"Workflow Products",
	"Company Intelligence",
	"Where should Homun work first?",
	"Evidence and future directions",
];
// Each heading is looked for after the previous one: the ecosystem timeline near the top
// names some of the same directions.
let sectionPosition = -1;
for (const heading of orderedSections) {
	const position = roadmapText.indexOf(heading, sectionPosition + 1);
	assert.ok(position > sectionPosition, `Roadmap section order is wrong at ${heading}`);
	sectionPosition = position;
}

for (const removed of [
	"One continuous product journey",
	"Available today",
	"Decided product direction",
	"Business workflows we are evaluating",
	"Long-term product advantage",
	"Research, not commitments",
	"Release history",
]) assert.ok(!roadmapText.includes(removed), `Roadmap still renders removed section: ${removed}`);

for (const slug of [
	"operational-workspace", "homun-flow", "team-spaces-roles", "homun-mobile",
	"more-ways-to-reach-homun", "adaptive-company-intelligence", "voice-meeting-capture",
	"developer-platform", "client-work", "sales-operations", "content-marketing",
	"internal-operations", "customer-support",
]) assert.ok(roadmapHtml.includes(`/roadmap/${slug}/`), `Published roadmap item is not reachable from the main page: ${slug}`);

assert.ok(!/\d+% complete/.test(roadmapText), "Roadmap exposes an arbitrary percentage");
assert.equal((roadmapText.match(/Suggest an idea/g) ?? []).length, 1);
assertNoNestedAnchors(roadmapHtml);
assertNoNestedAnchors(flowHtml);
assertNoNestedAnchors(clientHtml);

for (const required of [
	"Homun Flow", "Why now", "First usable release", "Milestones", "Process foundation",
	"Review handoffs", "Connected execution", "Not included yet", "Strategic role",
]) assert.ok(flowText.includes(required), `Homun Flow detail missing: ${required}`);
assert.ok(!flowText.includes("Intended capabilities"));
assert.ok(!/\d+% complete/.test(flowText));

for (const required of [
	"Client Work", "Evaluation status", "Evaluating", "Target team", "Example process",
	"Likely connected systems", "Expected output", "Request", "Follow-up",
]) assert.ok(clientText.includes(required), `Workflow detail missing: ${required}`);

for (const required of [
	"Company Profile", "Company Knowledge", "Process Learning", "Evaluation", "Specialized SLM",
]) assert.ok(adaptiveText.includes(required), `Adaptive intelligence detail missing: ${required}`);

for (const required of ["Homun Mobile", "Review and approval", "Secure pairing", "Photo and document capture"]) {
	assert.ok(mobileText.includes(required), `Mobile detail missing: ${required}`);
}

// The roadmap issues were deleted on 2026-12-10: the detail pages must not link to them.
for (const [name, html] of [["Homun Flow", flowHtml], ["Client Work", clientHtml], ["Adaptive intelligence", adaptiveHtml], ["Homun Mobile", mobileHtml]]) {
	for (const action of ["vote", "discuss"]) {
		assert.ok(!html.includes(`data-analytics-roadmap-action="${action}"`), `${name} detail still renders the ${action} link`);
	}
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

console.log("Roadmap v3 rendered page contract passed");
