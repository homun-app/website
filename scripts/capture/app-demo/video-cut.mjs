#!/usr/bin/env node
// Puts a new shot of the app in the video across assistants (VIDEO.md): the
// middle part, "You decide", is laid out again as a web page, a frame at a
// time, over the cut there is. The shots of the two assistants stay as they are.
//   node scripts/capture/app-demo/video-cut.mjs <shot-dir> <cut.mp4> <new-cut.mp4>
// <shot-dir> comes from video-decide.mjs. ffmpeg with libx264 has to be on the PATH.
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const [shotDir, before, after] = process.argv.slice(2).map((path) => resolve(path));
if (!after) throw new Error("usage: video-cut.mjs <shot-dir> <cut.mp4> <new-cut.mp4>");
const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const shot = JSON.parse(readFileSync(join(shotDir, "frames.json"), "utf8"));

// Frames of the cut, at 30 a second. The two fades fall where the note card
// stands still in the cut and the old shot is not on screen: the card drawn
// here covers that one exactly.
const FPS = 30;
const IN = [375, 386];
const OUT = [776, 786];
const APP_FROM = 425;
const ACCEPTED = APP_FROM + Math.round(shot.accepted * FPS);
const CARD = { first: [1003, 478], app: [300, 520], last: [806, 558], arrives: 414, leaves: 750 };

const font = (weight) => pathToFileURL(join(REPO, "node_modules/@fontsource/space-grotesk/files", `space-grotesk-latin-${weight}-normal.woff2`)).href;
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:SG;font-weight:500;src:url(${font(500)})}
@font-face{font-family:SG;font-weight:600;src:url(${font(600)})}
*{box-sizing:border-box}body{margin:0;background:transparent;font-family:SG;width:1280px;height:720px;overflow:hidden}
#scene{position:absolute;inset:0;clip-path:inset(0 0 0 1px);background:#191916}
h1{position:absolute;top:36px;left:0;right:0;margin:0;text-align:center;font:500 23px/29px SG;color:#f7f5f0}
h1 b{font-weight:500;color:#a3b1f7}h1 i{font-style:normal;color:#8b8a84;margin:0 9px}
#window{position:absolute;left:210px;top:98px;width:861px;height:571px;border:1px solid #3a3a36;border-radius:12px;overflow:hidden;background:#1f1f1d;box-shadow:0 24px 60px rgba(0,0,0,.45)}
#bar{height:33px;text-align:center;font:500 13px/33px SG;color:#a3a29c;position:relative}
#bar span{position:absolute;top:11px;width:11px;height:11px;border-radius:50%;background:#454540}
#app{display:block;width:859px;height:536px}
#card{position:absolute;left:0;top:0;width:272px;height:84px;border-radius:10px;background:#5473e8;color:#fff;padding:13px 16px;box-shadow:0 10px 30px rgba(0,0,0,.35);white-space:nowrap}
#card small{display:block;font:500 10.5px/14px SG;letter-spacing:.12em;color:#d5ddff}
#card strong{display:block;font:600 17px/22px SG;margin-top:3px}
#card p{margin:6px 0 0;font:500 13px/17px SG}#card em{font-style:normal;color:#d5ddff}#card s{color:#c3cdfb}
</style><div id="scene"><h1><b>2</b><i>·</i>You decide</h1><div id="window"><div id="bar"><span style="left:14px"></span><span style="left:34px"></span><span style="left:53px"></span>Engramma</div><img id="app"></div></div>
<div id="card"><small>NOTE</small><strong>Orion public launch</strong><p></p></div>`;

// The scene leaves a column of a pixel clear: a frame with no transparency at all
// is saved without its alpha, and ffmpeg loses a frame where the format changes.
const tmp = mkdtempSync(join(tmpdir(), "engramma-cut-"));
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
	const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
	writeFileSync(join(tmp, "cut.html"), html);
	await page.goto(pathToFileURL(join(tmp, "cut.html")).href);
	await page.evaluate(() => Promise.all([document.fonts.load("500 13px SG"), document.fonts.load("600 17px SG")]));

	const part = (n, from, to) => Math.min(1, Math.max(0, (n - from) / (to - from)));
	const ease = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
	const between = (a, b, x) => a.map((value, axis) => value + (b[axis] - value) * x);
	for (let n = IN[0]; n <= OUT[1]; n += 1) {
		const at = Math.max(0, (n - APP_FROM) / FPS);
		const app = shot.frames.findLast((frame) => frame.at <= at) ?? shot.frames[0];
		const [x, y] = n < CARD.leaves
			? between(CARD.first, CARD.app, ease(part(n, IN[1], CARD.arrives)))
			: between(CARD.app, CARD.last, ease(part(n, CARD.leaves, OUT[0])));
		await page.evaluate(async ({ src, x, y, opacity, scale, accepted }) => {
			const image = document.querySelector("#app");
			if (image.src !== src) { image.src = src; await image.decode(); }
			document.querySelector("#scene").style.opacity = opacity;
			document.querySelector("#window").style.transform = `scale(${scale})`;
			document.querySelector("#card").style.transform = `translate(${x}px,${y}px)`;
			document.querySelector("#card p").innerHTML = accepted ? "<s>20 January</s>&ensp;3 February <em>· accepted</em>" : "20 January → 3 February <em>· proposed</em>";
		}, { src: pathToFileURL(join(shotDir, app.file)).href, x, y, opacity: Math.min(part(n, IN[0], IN[1]), 1 - part(n, OUT[0], OUT[1])), scale: 0.985 + 0.05 * part(n, IN[0], OUT[1]), accepted: n >= ACCEPTED });
		await page.screenshot({ path: join(tmp, `${n}.png`), omitBackground: true });
	}
	const made = spawnSync("ffmpeg", ["-v", "error", "-y", "-i", before, "-framerate", String(FPS), "-start_number", String(IN[0]), "-i", join(tmp, "%d.png"), "-filter_complex", `[1]setpts=PTS+${IN[0]}/${FPS}/TB[new];[0][new]overlay=eof_action=pass:format=auto,format=yuv420p[v]`, "-map", "[v]", "-c:v", "libx264", "-preset", "slow", "-crf", "20", "-threads", "2", "-movflags", "+faststart", after], { encoding: "utf8" });
	if (made.status !== 0) throw new Error(`ffmpeg: ${made.stderr}`);
} finally {
	await browser.close();
	rmSync(tmp, { recursive: true, force: true });
}
