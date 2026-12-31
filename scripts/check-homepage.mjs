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

// One page for Homun: what it does first, then the family, the releases and the questions.
const order = ["hero", "homun-method", "team", "ecosystem", "vision-changelog", "faq", "download"];
const positions = order.map((id) => html.search(new RegExp(`<section\\b[^>]*\\bid="${id}"`)));
for (const id of order) assert.ok(positions[order.indexOf(id)] >= 0, `homepage is missing section#${id}`);
for (let index = 1; index < order.length; index += 1) {
	assert.ok(positions[index] > positions[index - 1], `${order[index]} must follow ${order[index - 1]}`);
}

// Hero checks: the mascots of the workflow, download link, GitHub star, graph nodes
const hero = section("hero");
assert.match(hero, /<svg\b[^>]*\bdata-mascot(?=[\s>=])[^>]*\bdata-product="homun"/, "hero must show Homun's mascot");
assert.match(hero, /<a\b[^>]*\bdata-homun-download(?=[\s>=])/, "hero needs a download link");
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

const vision = section("vision-changelog");
assert.ok(vision.includes('href="/vision/"'), "homepage must link to Vision & Changelog");
for (const system of ["homun", "engramma", "totum"]) {
	assert.ok(vision.includes(`href="/vision/?system=${system}#changelog"`), `homepage must link to the ${system} changelog`);
}

for (const title of ["Built to do real work, not just chat.", "It remembers. And says where from.", "Your choice of model. Even fully local.", "On your computer. This is everything that leaves.", "One job each. Here are a few."]) {
	assert.equal(html.split(title).length - 1, 1, `homepage must say once: ${title}`);
}
// The second page about Homun is gone: its address leads here, and nothing links to it.
const old = await readFile(new URL("../dist/homun/index.html", import.meta.url), "utf8");
assert.match(old, /http-equiv="refresh" content="0;url=\/"/, "/homun/ leads to the home");
for (const page of [html, totumHtml]) assert.ok(!page.includes('href="/homun/"'), "no link to the old page");

// Totum page checks
assert.ok(existsSync(new URL("../dist/totum/index.html", import.meta.url)), "dist/totum/index.html must exist");
assert.ok(totumHtml.includes("All your agents."), "totum page must include its tagline");
assert.match(totumHtml, /no Homun account required/i, "totum page must state standalone independence");
assert.ok(totumHtml.includes("Claude Code"), "totum page must list supported agents");

console.log("Homepage and 3-product ecosystem checks passed");
