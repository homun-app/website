#!/usr/bin/env node
// The memory of the app tour, built by the released binary: the notes of
// memory.mjs, the corrections over time, the vectors of the embedded model,
// the tools Claudio connected with what each may do, and the proposals that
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
// It runs after `node scripts/capture/sessione.mjs`, which installs the
// released binary and pulls the model into <tmp> (the same folder: nothing
// reaches ~/.engramma, the model cache of the user or the PATH).
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { MEMORY, PROPOSALS, TOOLS } from "./memory.mjs";

const VERSION = process.env.ENGRAMMA_VERSION ?? "0.7.1-beta.1";
const MODEL = "granite-embedding-97m-multilingual-r2";
const TMP = resolve(process.env.CATTURA_TMP ?? join(tmpdir(), `engramma-site-capture-${VERSION}`));
const BIN = process.env.APP_DEMO_BIN ?? join(TMP, "bin", "bin", "engramma");
const ROOT = resolve(process.env.APP_DEMO_ROOT ?? join(TMP, "app-demo"));
const BODIES = `${ROOT}-bodies`;
export const PORT = Number(process.env.APP_DEMO_PORT ?? 43190);
const env = { ...process.env, ENGRAMMA_ROOT: ROOT, ENGRAMMA_NO_UPDATE_CHECK: "1" };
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

// The tools Claudio connected, and what each may do.
for (const { label, actions, until, note } of TOOLS) {
	run("grants", "tool", "add", label);
	run("grants", "concede", "--tool", label, "--actions", actions, ...(until ? ["--until", until] : []), "--note", note);
}

// What the assistants propose: through the MCP server, as each tool would.
// Every proposal waits in To decide (`write=propose`).
run("policy", "set", "write=propose");
const propose = (actor, args) => new Promise((done, fail) => {
	const server = spawn(BIN, ["mcp", "--cells", "default", "--write", "default", "--actor", actor], { env, stdio: ["pipe", "pipe", "ignore"] });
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
process.on("SIGTERM", () => serve.kill());
process.on("SIGINT", () => serve.kill());
