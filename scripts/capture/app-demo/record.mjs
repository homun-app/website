#!/usr/bin/env node
// The clips of the app tour (/engramma/#engramma-tour): the released app on
// the demo memory of build.mjs, driven by a script, recorded by Chrome.
//
//   node scripts/capture/app-demo/build.mjs &      the memory, and the app serving it
//   node scripts/capture/app-demo/record.mjs       the clips (one scene: record.mjs map)
//
// The clips go to public/engramma/tour/<scene>.webm, with a still of their
// last frame (<scene>.jpg) for reduced motion and for the poster. The app
// is in English (the browser's language), in the dark theme. A dot shows
// where the pointer is: a video does not draw the cursor.
//
// The scenes act on the memory (Decide accepts a proposal): build it again
// before recording again.
import { spawnSync } from "node:child_process";
import { mkdirSync, renameSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

// A way in is good once: `engramma app` mints a fresh one for the server
// build.mjs left running on the demo memory.
const VERSION = process.env.ENGRAMMA_VERSION ?? "0.7.1-beta.1";
const TMP = resolve(process.env.CATTURA_TMP ?? join(tmpdir(), `engramma-site-capture-${VERSION}`));
const minted = spawnSync(join(TMP, "bin", "bin", "engramma"), ["app", "--no-open"], { encoding: "utf8", env: { ...process.env, ENGRAMMA_ROOT: join(TMP, "app-demo"), ENGRAMMA_NO_UPDATE_CHECK: "1" } });
const wayIn = /http:\/\/127\.0\.0\.1:\d+\/enter\?token=[0-9a-f]+/.exec(minted.stdout)?.[0];
if (!wayIn) throw new Error(`no way in: is build.mjs running? ${minted.stderr}`);
const origin = new URL(wayIn).origin;
const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const OUT = join(REPO, "public", "engramma", "tour");
const RAW = join(OUT, ".raw");
const SIZE = { width: 1280, height: 800 };
mkdirSync(RAW, { recursive: true });

const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--lang=en-US"] });
const common = { viewport: SIZE, deviceScaleFactor: 1, colorScheme: "dark", locale: "en-US", bypassCSP: true };

// The way in is good once: one context enters, the others carry its cookie.
const door = await browser.newContext(common);
await (await door.newPage()).goto(wayIn);
const storageState = await door.storageState();
await door.close();

const pointer = () => {
	const dot = document.createElement("div");
	Object.assign(dot.style, { position: "fixed", zIndex: 2147483647, width: "18px", height: "18px", marginLeft: "-9px", marginTop: "-9px", borderRadius: "50%", background: "rgba(255,255,255,.85)", boxShadow: "0 0 0 4px rgba(120,130,255,.35)", pointerEvents: "none", transition: "transform .12s", left: "-40px", top: "-40px" });
	addEventListener("mousemove", (e) => { dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`; }, true);
	addEventListener("mousedown", () => { dot.style.transform = "scale(.7)"; }, true);
	addEventListener("mouseup", () => { dot.style.transform = "scale(1)"; }, true);
	addEventListener("DOMContentLoaded", () => document.body.append(dot));
};

const pause = (page, ms) => page.waitForTimeout(ms);
// Moves the pointer to an element in steps, so the dot travels on screen.
const reach = async (page, locator) => {
	const box = await locator.boundingBox();
	await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 25 });
	return box;
};
const click = async (page, locator) => { await reach(page, locator); await pause(page, 250); await locator.click(); };
const type = async (page, locator, text) => { await click(page, locator); await locator.pressSequentially(text, { delay: 55 }); };

const SCENES = {
	async map(page) {
		await page.goto(`${origin}/`);
		await page.mouse.move(640, 420);
		await pause(page, 2500);
		const zoom = page.getByRole("button", { name: "Zoom in" }).first();
		await click(page, zoom);
		await pause(page, 900);
		await click(page, zoom);
		await pause(page, 1200);
		await page.mouse.move(560, 470, { steps: 30 });
		await pause(page, 1500);
		await click(page, page.getByRole("button", { name: "See it all" }).first()).catch(() => {});
		await pause(page, 1500);
	},
	async search(page) {
		await page.goto(`${origin}/search`);
		await pause(page, 1000);
		await type(page, page.getByRole("searchbox").or(page.getByPlaceholder(/Search the memory/)).first(), "anything Marco can't have at dinner?");
		await pause(page, 300);
		await page.keyboard.press("Enter");
		await pause(page, 2500);
		await reach(page, page.locator(".list li").first());
		await pause(page, 3000);
	},
	async time(page) {
		await page.goto(`${origin}/search?q=${encodeURIComponent("where does Claudio live?")}`);
		await pause(page, 3000);
		const range = page.locator('input[type="range"]').first();
		await reach(page, range);
		await range.focus();
		// back to May 2026, before the move of 30 August: a day a key
		for (let day = 0; day < 220; day += 1) await range.press("ArrowLeft", { delay: 6 });
		// the focus scrolled the range into view: the answers come back up
		await page.evaluate(() => { for (const el of [document.scrollingElement, ...document.querySelectorAll("main, .list")]) el.scrollTo({ top: 0, behavior: "smooth" }); });
		await pause(page, 1800);
		await page.screenshot({ path: join(TMP, "tour-time-past.png") });
		await pause(page, 3500);
		await click(page, page.getByRole("button", { name: "Back to today" }));
		await pause(page, 2500);
	},
	async decide(page) {
		await page.goto(`${origin}/queue`);
		await pause(page, 1500);
		await click(page, page.getByText("API rate limit").first());
		await pause(page, 3000);
		await click(page, page.getByRole("button", { name: "Accept", exact: true }).first());
		await pause(page, 2500);
	},
	async grants(page) {
		await page.goto(`${origin}/grants`);
		await page.mouse.move(640, 300);
		await pause(page, 2500);
		await page.mouse.wheel(0, 360);
		await pause(page, 2500);
	},
};

for (const [name, scene] of Object.entries(SCENES)) {
	if (process.argv[2] && process.argv[2] !== name) continue;
	const context = await browser.newContext({ ...common, storageState, recordVideo: { dir: RAW, size: SIZE } });
	await context.addInitScript(pointer);
	const page = await context.newPage();
	await scene(page);
	await page.screenshot({ path: join(OUT, `${name}.jpg`), type: "jpeg", quality: 82 });
	const video = page.video();
	await context.close();
	renameSync(await video.path(), join(OUT, `${name}.webm`));
	process.stderr.write(`recorded ${name}\n`);
}
await browser.close();
rmSync(RAW, { recursive: true, force: true });
