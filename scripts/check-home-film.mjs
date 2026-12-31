import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

// The film opens the home: the cover is there without JavaScript, the film never starts with
// sound, it can always be stopped, and title and download follow it in the same opening.
const home = readFileSync(new URL("../dist/index.html", import.meta.url), "utf8");
const hero = home.slice(home.indexOf('id="hero"'), home.indexOf("</section>", home.indexOf('id="hero"')));
const film = hero.match(/<video[^>]*>/)?.[0] ?? "";
assert.ok(film.includes('preload="none"') && film.includes("aria-label=") && !/autoplay|\ssrc=/i.test(film), "the film is started by the page, not by the markup");
const order = ["<video", "<h1", "data-homun-download"].map((part) => hero.indexOf(part));
assert.ok(order.every((at, i) => at > (order[i - 1] ?? -1)), "film, title, download, in this order");
for (const label of ["Turn on the music", "Play the film"]) assert.ok(hero.includes(label), `missing button: ${label}`);
const files = [...hero.matchAll(/\/homun\/opening-(?:wide|tall)\.webp/g)].map(([path]) => path);
assert.ok(files.length > 0, "the cover is a picture in the page");
for (const path of files) for (const file of [path, path.replace(".webp", ".mp4")]) assert.ok(existsSync(new URL(`../dist${file}`, import.meta.url)), file);

console.log("Home film contract passed");
