import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
const totumHtml = await readFile(new URL("../dist/totum/index.html", import.meta.url), "utf8");

function section(id) {
	const match = html.match(new RegExp(`<section\\b(?=[^>]*\\bid="${id}")[^>]*>`));
	assert.ok(match, `homepage is missing section#${id}`);
	const tags = /<\/?section\b[^>]*>/g;
	tags.lastIndex = match.index + match[0].length;
	let depth = 1;
	for (let tag; (tag = tags.exec(html));) {
		depth += tag[0].startsWith("</") ? -1 : 1;
		if (depth === 0) return html.slice(match.index, tags.lastIndex);
	}
	assert.fail(`section#${id} is not closed`);
}

// Verify streamlined 5-section alternating order
const order = ["hero", "ecosystem", "team", "community-roadmap", "faq", "download"];
const positions = order.map((id) => html.search(new RegExp(`<section\\b[^>]*\\bid="${id}"`)));
for (const id of order) assert.ok(positions[order.indexOf(id)] >= 0, `homepage is missing section#${id}`);
for (let index = 1; index < order.length; index += 1) {
	assert.ok(positions[index] > positions[index - 1], `${order[index]} must follow ${order[index - 1]}`);
}

// Hero checks: waking mascot, download link, GitHub star, unboxed graph nodes
const hero = section("hero");
assert.match(hero, /<svg\b[^>]*\bclass="[^"]*\bis-waking\b[^>]*\bdata-mascot(?=[\s>])|<svg\b[^>]*\bdata-mascot(?=[\s>])[^>]*\bclass="[^"]*\bis-waking\b/, "hero must show the waking mascot");
assert.match(hero, /<a\b[^>]*\bdata-homun-download(?=[\s>])/, "hero needs a download link");
assert.ok(hero.includes("Star on GitHub"), "hero needs a GitHub Star CTA");
assert.ok(hero.includes("Account Bot"), "hero graph must show Homun Account Bot");
assert.ok(hero.includes("Engramma"), "hero graph must show Engramma");
assert.ok(hero.includes("Totum"), "hero graph must show Totum");

// Ecosystem Grid checks: all three products linked & described
const ecosystem = section("ecosystem");
for (const product of ["Homun", "Engramma", "Totum"]) {
	assert.ok(ecosystem.includes(product), `ecosystem section must present ${product}`);
}
assert.ok(ecosystem.includes('href="/engramma/"'), "ecosystem must link to /engramma/");
assert.ok(ecosystem.includes('href="/totum/"'), "ecosystem must link to /totum/");

// Community & Horizontal Roadmap checks
const roadmap = section("community-roadmap");
assert.ok(roadmap.includes("Shipped"), "roadmap must show Shipped state");
assert.ok(roadmap.includes("Building"), "roadmap must show Building state");
assert.ok(roadmap.includes('href="/roadmap/"'), "roadmap must link to /roadmap/");

// Totum page checks
assert.ok(existsSync(new URL("../dist/totum/index.html", import.meta.url)), "dist/totum/index.html must exist");
assert.ok(totumHtml.includes("All your agents."), "totum page must include its tagline");
assert.ok(totumHtml.includes("no Homun account required"), "totum page must state standalone independence");
assert.ok(totumHtml.includes("Claude Code"), "totum page must list supported agents");

console.log("Homepage and 3-product ecosystem checks passed");
