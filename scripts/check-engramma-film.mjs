import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";

// The film opens /engramma/: the cover is there without JavaScript, the film never starts with
// sound, it can always be stopped, and the title and the install button follow it.
const page = readFileSync(new URL("../dist/engramma/index.html", import.meta.url), "utf8");
const start = page.indexOf('id="engramma-film"');
const opening = page.slice(start, page.indexOf("</section>", start));
const film = opening.match(/<video[^>]*>/)?.[0] ?? "";
assert.ok(film.includes('preload="none"') && film.includes("aria-label=") && !/autoplay|\ssrc=/i.test(film), "the film is started by the page, not by the markup");
assert.ok(start > -1 && page.indexOf("<h1") > start, "the title follows the film");
for (const label of ["Turn on the music", "Play the film"]) assert.ok(opening.includes(label), `missing button: ${label}`);
for (const shape of ["wide", "tall"]) {
  assert.ok(opening.includes(`/engramma/film-${shape}.webp`), `missing cover: ${shape}`);
  for (const kind of ["webp", "mp4"]) assert.ok(existsSync(new URL(`../dist/engramma/film-${shape}.${kind}`, import.meta.url)), `${shape}.${kind}`);
  assert.ok(statSync(new URL(`../dist/engramma/film-${shape}.mp4`, import.meta.url)).size < 8e6, `${shape} film is heavy`);
}

console.log("Engramma film contract passed");
