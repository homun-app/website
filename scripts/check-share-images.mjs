import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Every page that can be shared names one picture that exists, in the page's own language.
const pages = {
	"index.html": "homun-en",
	"homun/index.html": "homun-en",
	"vision/index.html": "homun-en",
	"changelog/index.html": "homun-en",
	"docs/index.html": "homun-en",
	"guides/getting-started/index.html": "homun-en",
	"engramma/index.html": "engramma-en",
	"engramma/changelog/index.html": "engramma-en",
	"docs/engramma/index.html": "engramma-en",
	"totum/index.html": "totum-en",
	"totum/privacy/index.html": "totum-en",
	"docs/totum/index.html": "totum-en",
	"docs/totum/install/index.html": "totum-en",
	"it/totum/index.html": "totum-it",
	"it/docs/totum/index.html": "totum-it",
	"it/docs/totum/install/index.html": "totum-it",
	"it/docs/engramma/index.html": "engramma-it",
	"it/docs/index.html": "homun-it",
	"it/guides/getting-started/index.html": "homun-it",
	"it/privacy/index.html": "homun-it",
};
const file = (path) => readFileSync(new URL(`../dist/${path}`, import.meta.url));
for (const [page, name] of Object.entries(pages)) {
	const image = `share/${name}.png`;
	const html = file(page).toString();
	for (const tag of ['property="og:image"', 'name="twitter:image"']) {
		const found = [...html.matchAll(new RegExp(`<meta ${tag} content="([^"]*)"`, "g"))].map((match) => match[1]);
		assert.deepEqual(found, [`https://homun.app/${image}`], `${page}: ${tag}`);
	}
	const png = file(image);
	assert.equal(png.readUInt32BE(16), 1200, `${image}: width`);
	assert.equal(png.readUInt32BE(20), 627, `${image}: height`);
}
console.log("Share images passed");
