// Keeps the version history of each product: `src/data/changelog/<product>.json`
// from the product's CHANGELOG.md, append-only (scripts/lib/changelog-history.mjs).
//
//   npm run sync:changelogs              # dry run: says what would change
//   npm run sync:changelogs -- --write   # writes the snapshots that changed
//
// Both product repositories are public: the CHANGELOGs are read from
// raw.githubusercontent.com, with no token. Homun's releases are those the
// product sync has just written to src/data/releases.json; Engramma's are read
// from the GitHub API, with GITHUB_TOKEN when there is one (anonymous otherwise).
import { readFile, rename, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { normalizeReleases } from "./lib/github-product-data.mjs";
import {
	HISTORY_SCHEMA_VERSION,
	assertAppendOnly,
	currentEntries,
	mergeHistory,
	parseChangelog,
	validateHistory,
} from "./lib/changelog-history.mjs";
import { fetchReleasePages, GITHUB_REQUEST_TIMEOUT_MS } from "./sync-product-data.mjs";

export const PRODUCTS = {
	homun: {
		repository: "homun-app/homun",
		snapshotPath: "src/data/changelog/homun.json",
		// The download mirror the product sync keeps (homun-app/homun-releases).
		releasesPath: "src/data/releases.json",
	},
	engramma: {
		repository: "homun-app/engramma",
		snapshotPath: "src/data/changelog/engramma.json",
		releasesRepo: "homun-app/engramma",
	},
};

const changelogUrl = (repository) => `https://raw.githubusercontent.com/${repository}/main/CHANGELOG.md`;
const changelogPage = (repository) => `https://github.com/${repository}/blob/main/CHANGELOG.md`;

export async function fetchChangelog(repository, fetchImpl = fetch, timeoutMs = GITHUB_REQUEST_TIMEOUT_MS) {
	const response = await fetchImpl(changelogUrl(repository), {
		signal: AbortSignal.timeout(timeoutMs),
		headers: { "User-Agent": "homun-website-changelog-sync" },
	});
	if (!response.ok) throw new Error(`${repository} CHANGELOG.md: HTTP ${response.status}`);
	return response.text();
}

async function releasesOf(config, { fetchImpl, token, root }) {
	if (config.releasesPath) {
		const snapshot = JSON.parse(await readFile(resolve(root, config.releasesPath), "utf8"));
		return snapshot.items;
	}
	const payload = await fetchReleasePages(config.releasesRepo, token, fetchImpl);
	return normalizeReleases(payload, []).items;
}

// Snapshots compare without the time of the sync.
const semantic = ({ contentUpdatedAt: _time, ...rest }) => JSON.stringify(rest);

export async function syncChangelog(product, {
	fetchImpl = fetch,
	token = process.env.GITHUB_TOKEN ?? process.env.HOMUN_GITHUB_TOKEN ?? null,
	root = process.cwd(),
	clock = () => new Date().toISOString(),
	write = false,
} = {}) {
	const config = PRODUCTS[product];
	if (!config) throw new Error(`Unknown product: ${product}`);
	const path = resolve(root, config.snapshotPath);
	const previous = validateHistory(JSON.parse(await readFile(path, "utf8")), product);

	const parsed = parseChangelog(await fetchChangelog(config.repository, fetchImpl));
	// A CHANGELOG that reads as empty is a fetch or a format gone wrong, not a
	// product with no versions: nothing is written.
	if (parsed.length === 0) throw new Error(`${config.repository} CHANGELOG.md lists no version`);
	const releases = await releasesOf(config, { fetchImpl, token, root });

	const next = {
		schemaVersion: HISTORY_SCHEMA_VERSION,
		product,
		source: changelogPage(config.repository),
		contentUpdatedAt: previous.contentUpdatedAt,
		items: mergeHistory(previous.items, currentEntries(parsed, releases)),
	};
	assertAppendOnly(previous, next);
	validateHistory(next, product);

	if (semantic(previous) === semantic(next)) {
		return { product, status: "NO_CHANGE", count: next.items.length, snapshot: previous };
	}
	next.contentUpdatedAt = clock();
	const added = next.items.filter(({ version }) => !previous.items.some((item) => item.version === version));
	if (write) {
		const temp = `${path}.tmp`;
		await writeFile(temp, `${JSON.stringify(next, null, 2)}\n`);
		await rename(temp, path);
	}
	return {
		product,
		status: write ? "WROTE_CHANGE" : "WOULD_CHANGE",
		count: next.items.length,
		added: added.map(({ version }) => version),
		snapshot: next,
	};
}

export function parseArgs(args = []) {
	for (const arg of args) {
		if (!["--write", "--dry-run"].includes(arg)) throw new Error(`Unknown option: ${arg}`);
	}
	if (args.includes("--write") && args.includes("--dry-run")) throw new Error("Cannot combine --dry-run and --write");
	return { write: args.includes("--write") };
}

const isCli = process.argv[1]
	&& import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (isCli) {
	try {
		const { write } = parseArgs(process.argv.slice(2));
		// Each product on its own: one CHANGELOG that fails to read does not
		// hold back the other, and the run still fails.
		const results = await Promise.allSettled(Object.keys(PRODUCTS).map((product) => syncChangelog(product, { write })));
		for (const result of results) {
			if (result.status === "rejected") {
				console.error(result.reason instanceof Error ? result.reason.message : result.reason);
				process.exitCode = 1;
				continue;
			}
			const { product, status, count, added = [] } = result.value;
			console.log(`${product}: ${status} ${count} versions${added.length ? ` (new: ${added.join(", ")})` : ""}`);
		}
	} catch (error) {
		console.error(error instanceof Error ? error.message : error);
		process.exitCode = 1;
	}
}
