#!/usr/bin/env node
// The middle shot of the video across assistants (VIDEO.md): the app opens
// Review, shows the proposal Claude made and the person accepts it.
//   node scripts/capture/app-demo/video-decide.mjs <out-dir>
// It leaves the frames of Chrome's screencast and frames.json, the time of
// each in seconds and of the click on Accept: video-cut.mjs puts them in the video.
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright-core";

const OUT = process.argv[2] ?? "video";
const ROOT = process.env.APP_DEMO_ROOT;
const env = { ...process.env, ENGRAMMA_NO_UPDATE_CHECK: "1", ...(ROOT ? { ENGRAMMA_ROOT: ROOT, HOME: `${ROOT}-home` } : {}) };
const minted = spawnSync(process.env.APP_DEMO_BIN ?? "engramma", ["app", "--no-open"], { encoding: "utf8", env });
const wayIn = /http:\/\/127\.0\.0\.1:\d+\/enter\?token=[0-9a-f]+/.exec(minted.stdout)?.[0];
if (!wayIn) throw new Error(`no way in: ${minted.stderr}`);
const origin = new URL(wayIn).origin;
const SIZE = { width: 1280, height: 798 };
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--lang=en-US"] });
const context = await browser.newContext({ viewport: SIZE, deviceScaleFactor: 2, colorScheme: "light", locale: "en-US", bypassCSP: true });
await context.addInitScript(() => {
	const dot = document.createElement("div");
	Object.assign(dot.style, { position: "fixed", zIndex: 2147483647, width: "18px", height: "18px", marginLeft: "-9px", marginTop: "-9px", borderRadius: "50%", background: "rgba(20,24,40,.7)", boxShadow: "0 0 0 4px rgba(120,130,255,.35)", pointerEvents: "none", transition: "transform .12s", left: "-40px", top: "-40px" });
	addEventListener("mousemove", (e) => { dot.style.left = `${e.clientX}px`; dot.style.top = `${e.clientY}px`; }, true);
	addEventListener("mousedown", () => { dot.style.transform = "scale(.7)"; }, true);
	addEventListener("mouseup", () => { dot.style.transform = "scale(1)"; }, true);
	addEventListener("DOMContentLoaded", () => document.body.append(dot));
});
const page = await context.newPage();
const pause = (ms) => page.waitForTimeout(ms);
const reach = async (locator) => {
	const box = await locator.boundingBox();
	await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 25 });
	await pause(250);
};
await page.goto(wayIn);
await page.goto(`${origin}/queue`);
await page.mouse.move(640, 400);
await pause(1500);

const cast = await context.newCDPSession(page);
const frames = [];
cast.on("Page.screencastFrame", ({ data, metadata, sessionId }) => {
	const file = `${String(frames.length).padStart(5, "0")}.jpg`;
	writeFileSync(join(OUT, file), Buffer.from(data, "base64"));
	frames.push({ file, at: metadata.timestamp });
	cast.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
});
await cast.send("Page.startScreencast", { format: "jpeg", quality: 95, maxWidth: SIZE.width * 2, maxHeight: SIZE.height * 2 });
await pause(1500);
const proposal = page.getByText("Orion public launch").first();
await reach(proposal);
await proposal.click();
await pause(2600);
const accept = page.getByRole("button", { name: "Accept", exact: true }).first();
await reach(accept);
const accepted = Date.now() / 1000;
await accept.click();
await pause(5500);
await cast.send("Page.stopScreencast");
const start = frames[0].at;
writeFileSync(join(OUT, "frames.json"), JSON.stringify({ accepted: accepted - start, frames: frames.map(({ file, at }) => ({ file, at: at - start })) }));
await browser.close();
