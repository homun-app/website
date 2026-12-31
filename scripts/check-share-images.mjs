import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Every page that can be shared names one picture that exists, in the page's own language.
const pages = {
	"index.html": "og.png",
	"homun/index.html": "og.png",
	"engramma/index.html": "og.png",
	"totum/index.html": "og.png",
	"it/totum/index.html": "share/totum-it.png",
	"it/docs/totum/index.html": "share/totum-it.png",
	"it/docs/totum/install/index.html": "share/totum-it.png",
	"it/docs/engramma/index.html": "share/engramma-it.png",
	"it/docs/index.html": "share/homun-it.png",
	"it/guides/getting-started/index.html": "share/homun-it.png",
	"it/privacy/index.html": "share/homun-it.png",
};
const file = (path) => readFileSync(new URL(`../dist/${path}`, import.meta.url));
for (const [page, image] of Object.entries(pages)) {
	const html = file(page).toString();
	for (const name of ['property="og:image"', 'name="twitter:image"']) {
		const found = [...html.matchAll(new RegExp(`<meta ${name} content="([^"]*)"`, "g"))].map((match) => match[1]);
		assert.deepEqual(found, [`https://homun.app/${image}`], `${page}: ${name}`);
	}
	const png = file(image);
	assert.equal(png.readUInt32BE(16), 1200, `${image}: width`);
	assert.ok([627, 630].includes(png.readUInt32BE(20)), `${image}: height`);
}
console.log("Share images passed");
