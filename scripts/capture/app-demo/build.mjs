#!/usr/bin/env node
// The memory of the app tour, built by the released binary: the notes of
// memory.mjs, the corrections over time, the vectors of the embedded model,
// three documents, the assistants Claudio connected, and the proposals that
// wait for him. Then the app, on the loopback only.
//
//   node scripts/capture/app-demo/build.mjs      builds <tmp>/app-demo and
//                                                 starts `engramma serve`
//
// For the video across assistants (VIDEO.md): APP_DEMO_ROOT puts the memory
// elsewhere, APP_DEMO_BIN takes the engramma installed on the computer and
// its model cache (no <tmp>), APP_DEMO_PROPOSALS=0 leaves To decide empty,
// APP_DEMO_SERVE=0 builds and stops.
//
// The assistants are connected in a HOME of the demo's own (<root>-home).
// APP_DEMO_CLAUDE and APP_DEMO_CODEX are the real programs of Claude Code and
// Codex: `connect` finds the two only when it can run them.
//
// It runs after `node scripts/capture/sessione.mjs`, which installs the
// released binary and pulls the model into <tmp> (the same folder: nothing
// reaches ~/.engramma, the model cache of the user or the PATH).
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join, resolve } from "node:path";
import { DOCUMENTS, MEMORY, PROPOSALS, TOOLS } from "./memory.mjs";

const VERSION = process.env.ENGRAMMA_VERSION ?? "0.8.0-beta.9";
const MODEL = "granite-embedding-97m-multilingual-r2";
const TMP = resolve(process.env.CATTURA_TMP ?? join(tmpdir(), `engramma-site-capture-${VERSION}`));
const BIN = process.env.APP_DEMO_BIN ?? join(TMP, "bin", "bin", "engramma");
const ROOT = resolve(process.env.APP_DEMO_ROOT ?? join(TMP, "app-demo"));
const BODIES = `${ROOT}-bodies`;
export const PORT = Number(process.env.APP_DEMO_PORT ?? 43190);
// A computer of its own: `connect` writes the files of the assistants under HOME, and the app
// reads them there. The person's own configuration is neither read nor touched.
const HOME = `${ROOT}-home`;
const env = { ...process.env, HOME, PATH: [join(HOME, "bin"), "/usr/bin", "/bin"].join(delimiter), ENGRAMMA_ROOT: ROOT, ENGRAMMA_NO_UPDATE_CHECK: "1" };
for (const name of ["CLAUDE_CONFIG_DIR", "CODEX_HOME"]) delete env[name];
// the released binary of <tmp> takes the model of <tmp>; an installed one its own cache
if (!process.env.APP_DEMO_BIN) env.ENGRAMMA_MODEL_DIR = join(TMP, "models");

if (!existsSync(BIN)) throw new Error(`no released binary at ${BIN}: run node scripts/capture/sessione.mjs first`);

const run = (...args) => {
	const r = spawnSync("nice", ["-n", "19", BIN, ...args], { env, encoding: "utf8" });
	if (r.status !== 0) throw new Error(`engramma ${args.join(" ")}: ${r.stderr || r.stdout}`);
	return r.stdout;
};
const json = (...args) => JSON.parse(run(...args, "--json"));

rmSync(ROOT, { recursive: true, force: true });
rmSync(BODIES, { recursive: true, force: true });
mkdirSync(BODIES, { recursive: true });
rmSync(HOME, { recursive: true, force: true });
for (const folder of ["bin", ".cursor", "Library/Application Support/Claude"]) mkdirSync(join(HOME, folder), { recursive: true });
// the real programs of Claude Code and Codex, when they are on this computer
for (const [name, at] of Object.entries({ claude: process.env.APP_DEMO_CLAUDE, codex: process.env.APP_DEMO_CODEX })) {
	if (at) symlinkSync(at, join(HOME, "bin", name));
}
run("init");
run("model", "use", MODEL);

// The notes: the older versions first, then the newer ones close them.
const ids = new Map();
const write = (title, body) => {
	const file = join(BODIES, `${ids.size}.md`);
	writeFileSync(file, `${body}\n`);
	return file;
};
const flags = (title, { type = "fact", tags = [], from } = {}) => [
	"--title", title, "--type", type, ...tags.flatMap((tag) => ["--tag", tag]), ...(from ? ["--valid-from", from] : []),
];
for (const [title, body, options = {}] of MEMORY.filter(([, , o]) => !o?.was)) {
	const out = json("add", "--no-embed", "--source", options.source ?? "user", "--confidence", "stated", ...flags(title, options), write(title, body));
	ids.set(title, out.id);
}
for (const [title, body, options] of MEMORY.filter(([, , o]) => o?.was)) {
	const old = ids.get(options.was);
	if (!old) throw new Error(`${title} supersedes ${options.was}, which is not in the memory`);
	const out = json("supersede", "--source", options.source ?? "user", "--confidence", "stated", ...flags(title, options), old, write(title, body));
	ids.set(title, out.id ?? out.new?.id ?? out.note?.id);
}
run("embed");

// The documents Claudio keeps beside the notes, in a cell of their own.
for (const [name, text] of DOCUMENTS) {
	const file = join(BODIES, name);
	writeFileSync(file, `${text}\n`);
	run("docs", "add", file);
}
run("embed", "--cell", "docs");

// The assistants Claudio connected: they read the notes and the documents, and propose notes.
run("connect", "--client", TOOLS.join(","), "--cells", "default,docs", "--propose", "--yes");

// What the assistants propose: through the MCP server, as each tool would.
// Every proposal waits in To decide (`write=propose`).
run("policy", "set", "write=propose");
const propose = (actor, args) => new Promise((done, fail) => {
	const server = spawn(BIN, ["mcp", "--cells", "default", "--write", "default", "--actor", actor, "--agent-key", run("agent-key", actor).trim()], { env, stdio: ["pipe", "pipe", "ignore"] });
	let buffer = "";
	const send = (message) => server.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`);
	server.stdout.on("data", (chunk) => {
		buffer += chunk;
		for (let at; (at = buffer.indexOf("\n")) >= 0;) {
			const line = buffer.slice(0, at);
			buffer = buffer.slice(at + 1);
			const message = line.trim() ? JSON.parse(line) : null;
			if (message?.id === 1) {
				send({ method: "notifications/initialized" });
				send({ id: 2, method: "tools/call", params: { name: "memory_propose", arguments: args } });
			} else if (message?.id === 2) {
				server.kill();
				return message.result?.isError || message.error ? fail(new Error(JSON.stringify(message))) : done(message.result);
			}
		}
	});
	send({ id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: actor, version: "1" } } });
});
const proposals = process.env.APP_DEMO_PROPOSALS === "0" ? [] : PROPOSALS;
for (const { actor, args: { supersedesTitle, ...args } } of proposals) {
	await propose(actor, supersedesTitle ? { ...args, supersedes: ids.get(supersedesTitle) } : args);
}

process.stderr.write(`app demo: ${MEMORY.length} notes, ${proposals.length} proposals waiting, ${TOOLS.length} tools\n`);
if (process.env.APP_DEMO_SERVE === "0") process.exit(0);

// The app, on the loopback only: the way in is printed on stdout.
const serve = spawn(BIN, ["serve", "--port", String(PORT)], { env, stdio: ["ignore", "pipe", "inherit"] });
serve.stdout.pipe(process.stdout);

// A session of each assistant, started as its entry starts it and left open: the app says what
// a running session can really do.
const sessions = TOOLS.map((actor) => {
	const session = spawn(BIN, ["mcp", "--cells", "default,docs", "--write", "default", "--follow-grants", "--agent-key", run("agent-key", actor).trim(), "--actor", actor], { env, stdio: ["pipe", "ignore", "ignore"] });
	const say = (message) => session.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`);
	say({ id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: actor, version: "1" } } });
	say({ method: "notifications/initialized" });
	return session;
});
process.on("exit", () => { for (const session of sessions) session.kill(); });
for (const signal of ["SIGTERM", "SIGINT"]) process.on(signal, () => { serve.kill(); process.exit(0); });
