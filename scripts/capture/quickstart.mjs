#!/usr/bin/env node
// The session behind /docs/engramma/quickstart/: its commands on a fresh data
// root, with the released binary, written to scripts/fixtures/engramma-quickstart.txt.
// Copy the lines that changed into the page: the contract test checks its ids.
//
//   node scripts/capture/quickstart.mjs [engramma]
//
// It downloads the search model (about 420 MB) into a temporary folder. With
// QUICKSTART_MODELS=<folder> it uses the models of that folder instead.
import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const BIN = process.argv[2] ?? "engramma";
const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "fixtures", "engramma-quickstart.txt");
const TMP = realpathSync(mkdtempSync(join(tmpdir(), "engramma-quickstart-")));
const MODELS = process.env.QUICKSTART_MODELS ?? join(TMP, "models");
mkdirSync(join(TMP, "home"));
writeFileSync(join(TMP, "gaia.md"), "Gaia ha traslocato a [[Milano]] con [[Giulia]] a settembre 2026.\n");
const options = { cwd: TMP, encoding: "utf8", env: { ...process.env, HOME: join(TMP, "home"), ENGRAMMA_ROOT: join(TMP, "root"), ENGRAMMA_MODEL_DIR: MODELS, ENGRAMMA_NO_UPDATE_CHECK: "1" } };
const clean = (text) => text.replaceAll(MODELS, "<tmp>/models").replaceAll(TMP, "<tmp>").replace(/token=\w+/g, "token=...").trimEnd();
const quote = (arg) => (/^[\w./:-]+$/.test(arg) ? arg : `"${arg}"`);

try {
	const lines = [];
	for (const args of [
		["--version"],
		["init"],
		["add", "gaia.md", "--source", "user", "--confidence", "stated", "--title", "Gaia abita a Milano", "--tag", "casa/milano", "--valid-from", "2026-09-01"],
		["search", "trasloco di Gaia"],
		["model", "pull", "granite-embedding-97m-multilingual-r2"],
		["model", "use", "granite-embedding-97m-multilingual-r2"],
		["embed"],
		["search", "where does Gaia live now?"],
		["verify"],
	]) {
		const { status, stdout, stderr } = spawnSync(BIN, args, options);
		if (status !== 0) throw new Error(`engramma ${args.join(" ")}: ${stderr}`);
		lines.push(`$ engramma ${args.map(quote).join(" ")}`, clean(stdout), "");
	}
	const app = spawn(BIN, ["app", "--no-open"], options);
	const said = await new Promise((done, fail) => {
		let out = "";
		app.stdout.on("data", (chunk) => { out += chunk; if (out.includes("\n")) done(out); });
		setTimeout(() => fail(new Error("engramma app says nothing")), 15000).unref();
	}).finally(() => app.kill("SIGINT"));
	lines.push("$ engramma app --no-open", clean(said));
	writeFileSync(OUT, `The capture behind /docs/engramma/quickstart/, by scripts/capture/quickstart.mjs.\nVerbatim, but the paths (<tmp>) and the token of the app.\n\n${lines.join("\n")}\n`);
} finally {
	rmSync(TMP, { recursive: true, force: true });
}
