import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";
import type { Loader } from "astro/loaders";
import homunHistory from "./data/changelog/homun.json";
import engrammaHistory from "./data/changelog/engramma.json";
import homunEnglishNotes from "./data/homun-release-notes-en.json";
import { historyEntries } from "./lib/changelog.mjs";
import { renderNotes } from "./lib/changelog-markdown.mjs";

// Marketplace add-ons — one Markdown file per add-on (frontmatter = card, body =
// detail page). The catalog stays static; PocketBase will gate installs later.
const addons = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/addons" }),
	schema: z.object({
		name: z.string(),
		tagline: z.string(),
		category: z.string(),
		icon: z.string(),
		price: z.string().default("Free"),
		badge: z.string().optional(),
		author: z.string().default("Homun"),
		docsHref: z.string().optional(),
		screenshot: z.string().optional(),
		order: z.number().default(0),
	}),
});

// Starlight's documentation collection (migrated from the standalone docs site).
const docs = defineCollection({ loader: docsLoader(), schema: docsSchema() });

// Every version of each product (src/data/changelog/<product>.json, kept by
// `npm run sync:changelogs` from the product's CHANGELOG.md): one entry per
// version, its notes rendered from Markdown like any other content.
const versionSchema = z.object({
	version: z.string(),
	date: z.string(),
	prerelease: z.boolean(),
	summary: z.string(),
	body: z.string(),
	source: z.enum(["changelog", "github-release"]),
	publishedAt: z.string().optional(),
	githubUrl: z.string().url().optional(),
	projectSlugs: z.array(z.string()).optional(),
});

function historyLoader(name: string, snapshot: { items: unknown[] }, overlay = {}): Loader {
	return {
		name,
		async load({ store, parseData }) {
			store.clear();
			for (const entry of historyEntries(snapshot, overlay)) {
				const data = await parseData({ id: entry.version, data: entry });
				// Not Astro's renderMarkdown: that one keeps raw HTML (changelog-markdown.mjs).
				store.set({ id: entry.version, data, body: entry.body, rendered: { html: await renderNotes(entry.body, entry.githubUrl) } });
			}
		},
	};
}

const homunChangelog = defineCollection({
	loader: historyLoader("homun-changelog", homunHistory, homunEnglishNotes),
	schema: versionSchema,
});
const engrammaChangelog = defineCollection({
	loader: historyLoader("engramma-changelog", engrammaHistory),
	schema: versionSchema,
});

export const collections = { addons, docs, homunChangelog, engrammaChangelog };
