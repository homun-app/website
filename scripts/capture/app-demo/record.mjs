#!/usr/bin/env node
// The clips of the app tour (/engramma/#engramma-tour): the released app on
// the demo memory of build.mjs, driven by a script, recorded from Chrome.
//
//   node scripts/capture/app-demo/build.mjs &      the memory, and the app serving it
//   node scripts/capture/app-demo/record.mjs       the clips (one scene: record.mjs map)
//
// The clips go to public/engramma/tour/<scene>.webm, with a still of their
// last frame (<scene>.jpg) for reduced motion and for the poster. The app
// is in English (the browser's language), in the light theme, as the site. A dot shows
// where the pointer is: a video does not draw the cursor.
//
// The scenes act on the memory (Decide accepts a proposal, Permissions limits Cursor): build it again
// before recording again. ffmpeg with libvpx-vp9 has to be on the PATH.
// With APP_DEMO_ROOT and APP_DEMO_BIN, give it the same values as build.mjs.
import { spawnSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

// A way in is good once: `engramma app` mints a fresh one for the server
// build.mjs left running on the demo memory.
const VERSION = process.env.ENGRAMMA_VERSION ?? "0.8.0-beta.9";
const TMP = resolve(process.env.CATTURA_TMP ?? join(tmpdir(), `engramma-site-capture-${VERSION}`));
const BIN = process.env.APP_DEMO_BIN ?? join(TMP, "bin", "bin", "engramma");
const ROOT = resolve(process.env.APP_DEMO_ROOT ?? join(TMP, "app-demo"));
const minted = spawnSync(BIN, ["app", "--no-open"], { encoding: "utf8", env: { ...process.env, HOME: `${ROOT}-home`, ENGRAMMA_ROOT: ROOT, ENGRAMMA_NO_UPDATE_CHECK: "1" } });
const wayIn = /http:\/\/127\.0\.0\.1:\d+\/enter\?token=[0-9a-f]+/.exec(minted.stdout)?.[0];
if (!wayIn) throw new Error(`no way in: is build.mjs running? ${minted.stderr}`);
const origin = new URL(wayIn).origin;
const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const OUT = join(REPO, "public", "engramma", "tour");
const RAW = join(TMP, "raw");
const SIZE = { width: 1280, height: 800 };
mkdirSync(RAW, { recursive: true });

const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--lang=en-US"] });
const common = { viewport: SIZE, deviceScaleFactor: 2, colorScheme: "light", locale: "en-US", bypassCSP: true };

// The way in is good once: one context enters, the others carry its cookie.
const door = await browser.newContext(common);
await (await door.newPage()).goto(wayIn);
const storageState = await door.storageState();
await door.close();

const pointer = () => {
	const dot = document.createElement("div");
	Object.assign(dot.style, { position: "fixed", zIndex: 2147483647, width: "18px", height: "18px", marginLeft: "-9px", marginTop: "-9px", borderRadius: "50%", background: "rgba(20,24,40,.7)", boxShadow: "0 0 0 4px rgba(120,130,255,.35)", pointerEvents: "none", transition: "transform .12s", left: "-40px", top: "-40px" });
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

const ask = async (page, question) => {
	await type(page, page.getByRole("searchbox").first(), question);
	await pause(page, 300);
	await page.keyboard.press("Enter");
	await page.getByRole("heading", { name: /^Results found/ }).waitFor();
	await pause(page, 2200);
};

const SCENES = {
	async map(page) {
		await page.goto(`${origin}/`);
		await page.mouse.move(640, 520);
		await pause(page, 2500);
		await click(page, page.getByRole("link", { name: "orion", exact: true }).last());
		await pause(page, 3200);
		await page.mouse.move(900, 420, { steps: 30 });
		await pause(page, 1500);
		await click(page, page.getByRole("link", { name: "Your memory" }).first());
		await pause(page, 2200);
	},
	async search(page) {
		await page.goto(`${origin}/`);
		await pause(page, 900);
		await ask(page, "anything Marco can't have at dinner?");
		await reach(page, page.getByRole("link", { name: "Marco's allergy" }).first());
		await pause(page, 3000);
	},
	async documents(page) {
		await page.goto(`${origin}/`);
		await pause(page, 900);
		await ask(page, "how do we cancel the Acme agreement?");
		await click(page, page.getByText(/line 7 · Cancellation/).first());
		await pause(page, 4000);
	},
	async time(page) {
		await page.goto(`${origin}/search?q=${encodeURIComponent("where does Claudio live?")}`);
		await pause(page, 2500);
		const range = page.locator('input[type="range"]').first();
		// down to the line of time, under the answers
		await page.mouse.move(640, 400);
		await page.mouse.wheel(0, 72);
		await pause(page, 1200);
		await reach(page, range);
		await range.evaluate((el) => el.focus({ preventScroll: true }));
		// back to May 2026, before the move of 30 August: a day a key
		for (let day = 0; day < 220; day += 1) await range.press("ArrowLeft", { delay: 6 });
		// new answers bring the page back up: down again, by hand as a person would
		for (let turn = 0; turn < 6; turn += 1) { await page.mouse.wheel(0, 12); await pause(page, 40); }
		await pause(page, 5000);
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
		await page.goto(`${origin}/assistants`);
		await pause(page, 2500);
		await click(page, page.getByRole("button", { name: "Edit", exact: true }).nth(2));
		await pause(page, 1200);
		const dialog = page.getByRole("dialog");
		await click(page, dialog.getByText("Collaborative · Read and propose"));
		await pause(page, 800);
		const week = dialog.getByRole("button", { name: "7 days" });
		await week.scrollIntoViewIfNeeded();
		await click(page, week);
		await pause(page, 1000);
		await click(page, dialog.getByRole("button", { name: "Review permissions" }));
		await pause(page, 3000);
		await page.screenshot({ path: join(TMP, "tour-grants-review.png") });
		await click(page, dialog.getByRole("button", { name: /^(Confirm|Apply|Save)/ }));
		await pause(page, 3500);
	},
};

// The frames come from Chrome's screencast, each with its time, and ffmpeg (on the PATH) joins them:
// sharper than Playwright's own recording, whose bitrate is fixed.
for (const [name, scene] of Object.entries(SCENES)) {
	if (process.argv[2] && process.argv[2] !== name) continue;
	const raw = join(RAW, name);
	mkdirSync(raw, { recursive: true });
	const context = await browser.newContext({ ...common, storageState });
	await context.addInitScript(pointer);
	const page = await context.newPage();
	const cast = await context.newCDPSession(page);
	const frames = [];
	cast.on("Page.screencastFrame", ({ data, metadata, sessionId }) => {
		const file = join(raw, `${String(frames.length).padStart(5, "0")}.jpg`);
		writeFileSync(file, Buffer.from(data, "base64"));
		frames.push({ file, at: metadata.timestamp });
		cast.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
	});
	let started = false;
	page.on("load", () => {
		if (started) return;
		started = true;
		void cast.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: SIZE.width * 2, maxHeight: SIZE.height * 2 });
	});
	await scene(page);
	const end = Date.now() / 1000;
	await cast.send("Page.stopScreencast");
	await page.screenshot({ path: join(OUT, `${name}.jpg`), type: "jpeg", quality: 82, scale: "css" });
	await context.close();
	const list = frames.flatMap(({ file, at }, index) => [`file '${file}'`, `duration ${Math.max(0.001, (frames[index + 1]?.at ?? end) - at).toFixed(4)}`]);
	writeFileSync(join(raw, "list.txt"), `${[...list, `file '${frames.at(-1).file}'`].join("\n")}\n`);
	const made = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", join(raw, "list.txt"), "-vf", "fps=25,scale=1600:1000:flags=lanczos,format=yuv420p", "-c:v", "libvpx-vp9", "-crf", "34", "-b:v", "0", "-row-mt", "1", "-cpu-used", "3", "-threads", "2", join(OUT, `${name}.webm`)], { encoding: "utf8" });
	if (made.status !== 0) throw new Error(`ffmpeg: ${made.stderr}`);
	rmSync(raw, { recursive: true, force: true });
	process.stderr.write(`recorded ${name}\n`);
}
await browser.close();
rmSync(RAW, { recursive: true, force: true });
