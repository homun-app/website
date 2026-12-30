import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { TOTUM_MAC } from "../src/data/totum-mac.mjs";
import { TOTUM_RELEASE, totumReleaseDay } from "../src/data/totum-release.mjs";

// What the Totum pages promise must be true of the version people get.
const read = (path) => readFileSync(new URL(`../dist/${path}`, import.meta.url), "utf8");
const docs = (root) => readdirSync(new URL(`../dist/${root}docs/totum/`, import.meta.url), { recursive: true })
	.filter((file) => file.endsWith(".html")).map((file) => `${root}docs/totum/${file}`);
const main = (html) => html.slice(html.indexOf("<main"), html.indexOf("</main>"));

assert.match(TOTUM_RELEASE.date, /^\d{4}-\d{2}-\d{2}$/);

for (const [lang, root] of [["en", ""], ["it", "it/"]]) {
	const home = read(`${root}totum/index.html`);
	const download = read(`${root}totum/download/index.html`);
	assert.ok(home.includes(totumReleaseDay(lang)), `${root}totum: the release date is written in the page`);
	assert.ok(home.includes('id="totum-beta"') && home.includes('id="totum-waitlist"'), `${root}totum: the form and its old anchor`);

	// The film opens the page: the cover is there without JavaScript, the film never starts with
	// sound, and it can always be stopped.
	const hero = home.slice(home.indexOf('class="tf-hero"'), home.indexOf('id="totum-what"'));
	const film = hero.match(/<video[^>]*>/)?.[0] ?? "";
	assert.ok(film.includes('preload="none"') && film.includes("aria-label=") && !/autoplay|\ssrc=/i.test(film), `${root}totum: the film is started by the page, not by the markup`);
	assert.ok(hero.includes("<h1") && hero.includes('href="#totum-beta"') && hero.includes('id="totum-countdown"'), `${root}totum: title, beta and countdown are in the opening`);
	assert.equal(hero.match(/<button/g)?.length, 2, `${root}totum: music and pause buttons`);
	for (const file of ["film-wide.mp4", "film-tall.mp4", "film-wide.webp", "film-tall.webp"]) assert.ok(existsSync(new URL(`../dist/totum/app/${file}`, import.meta.url)), file);

	// Without JavaScript the form must not put the answers in the address.
	const form = home.slice(home.indexOf("<form"), home.indexOf("</form>"));
	assert.match(form, /<form[^>]*method="post"/, `${root}totum: the form never uses GET`);
	assert.match(form, /<button[^>]*\sdisabled/, `${root}totum: the button waits for the page to be live`);

	for (const [name, html] of [["totum", home], ["totum/download", download]]) {
		assert.ok(html.includes(`<html lang="${lang}">`), `${root}${name}: language`);
		for (const other of ["en", "it"]) assert.ok(html.includes(`hreflang="${other}"`), `${root}${name}: link to ${other}`);
		assert.ok(!html.includes("Google Play"), `${root}${name}: no store is promised`);
		assert.ok(!/youtube|youtu\.be/i.test(html), `${root}${name}: the video contacts nobody`);
	}
	// Agents that Totum does not connect.
	for (const path of [`${root}totum/index.html`, `${root}totum/download/index.html`, ...docs(root)]) {
		assert.doesNotMatch(main(read(path)), /Cursor|Copilot/, `${path}: names an agent that Totum does not connect`);
	}
	assert.equal(download.includes(TOTUM_MAC.url), TOTUM_MAC.published, `${root}totum/download: the link follows "published"`);
	assert.equal(download.includes(TOTUM_MAC.sha256), TOTUM_MAC.published, `${root}totum/download: the checksum follows "published"`);
	for (const shot of ["home", "permission", "question", "result", "flip", "poster"]) {
		assert.ok(existsSync(new URL(`../dist/totum/app/${shot}-${lang}.webp`, import.meta.url)), `${shot}-${lang}`);
	}

	// Every link and anchor to a page of this site leads somewhere.
	for (const path of [`${root}totum/index.html`, `${root}totum/download/index.html`, ...docs(root)]) {
		for (const [, href] of read(path).matchAll(/<a\b[^>]*\shref="(\/[^"]*|#[^"]*)"/g)) {
			const [page, anchor] = href.split("#");
			const target = page === "" ? path : page.endsWith("/") ? `${page.slice(1)}index.html` : page.slice(1);
			assert.ok(existsSync(new URL(`../dist/${decodeURI(target)}`, import.meta.url)), `${path}: ${href} does not exist`);
			if (anchor && target.endsWith(".html")) assert.ok(read(decodeURI(target)).includes(`id="${decodeURIComponent(anchor)}"`), `${path}: ${href} has no such anchor`);
		}
	}
}
// The form, nginx and PocketBase must agree on one address, and nobody may read the list.
const hook = readFileSync(new URL("../server/pocketbase/totum-beta.pb.js", import.meta.url), "utf8");
const nginx = readFileSync(new URL("../nginx/default.conf", import.meta.url), "utf8");
const form = readFileSync(new URL("../src/site/lib/totum-beta.ts", import.meta.url), "utf8");
assert.ok(form.includes('fetch("/api/totum/beta"') && nginx.includes("location = /api/totum/beta {") && hook.includes('routerAdd("POST", "/api/totum/beta"'), "beta form: one address");
for (const rule of ["listRule", "viewRule", "createRule", "updateRule", "deleteRule"]) assert.ok(hook.includes(`${rule}: null`), `beta list: ${rule}`);
assert.ok(form.includes('trackEvent("totum_beta_signup");'), "beta form: the Umami event carries no answer");
assert.equal(docs("").length, docs("it/").length, "Totum docs exist in both languages");
console.log("Totum pages, docs and promises passed");
