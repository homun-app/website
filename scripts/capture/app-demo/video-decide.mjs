#!/usr/bin/env node
// The middle shot of the video across assistants (VIDEO.md): the app opens
// To decide, shows the proposal Claude made and the person accepts it.
//   node scripts/capture/app-demo/video-decide.mjs <out-dir>
import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { chromium } from "playwright-core";

const OUT = process.argv[2] ?? "video";
const minted = spawnSync(process.env.APP_DEMO_BIN ?? "engramma", ["app", "--no-open"], { encoding: "utf8", env: { ...process.env, ENGRAMMA_NO_UPDATE_CHECK: "1" } });
const wayIn = /http:\/\/127\.0\.0\.1:\d+\/enter\?token=[0-9a-f]+/.exec(minted.stdout)?.[0];
if (!wayIn) throw new Error(`no way in: ${minted.stderr}`);
const origin = new URL(wayIn).origin;
const SIZE = { width: 1280, height: 800 };
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--lang=en-US"] });
const common = { viewport: SIZE, deviceScaleFactor: 1, colorScheme: "dark", locale: "en-US" };
const door = await browser.newContext(common);
await (await door.newPage()).goto(wayIn);
const storageState = await door.storageState();
await door.close();

const context = await browser.newContext({ ...common, storageState, recordVideo: { dir: OUT, size: SIZE } });
await context.addInitScript(() => {
	const dot = document.createElement("div");
	Object.assign(dot.style, { position: "fixed", zIndex: 2147483647, width: "18px", height: "18px", marginLeft: "-9px", marginTop: "-9px", borderRadius: "50%", background: "rgba(255,255,255,.85)", boxShadow: "0 0 0 4px rgba(120,130,255,.35)", pointerEvents: "none", transition: "transform .12s", left: "-40px", top: "-40px" });
	addEventListener("mousemove", (e) => { dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`; }, true);
	addEventListener("mousedown", () => { dot.style.transform = "scale(.7)"; }, true);
	addEventListener("mouseup", () => { dot.style.transform = "scale(1)"; }, true);
	addEventListener("DOMContentLoaded", () => document.body.append(dot));
});
const page = await context.newPage();
const pause = (ms) => page.waitForTimeout(ms);
const click = async (locator) => {
	const box = await locator.boundingBox();
	await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 25 });
	await pause(250);
	await locator.click();
};
await page.goto(`${origin}/queue`);
await page.mouse.move(640, 400);
await pause(1800);
await click(page.getByText("Orion public launch").first());
await pause(3500);
await click(page.getByRole("button", { name: "Accept", exact: true }).first());
await pause(2500);
await page.screenshot({ path: `${OUT}/after.png` });
await context.close();
await browser.close();
