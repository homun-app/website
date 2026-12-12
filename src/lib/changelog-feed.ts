import type { RSSFeedItem } from "@astrojs/rss";
import type { CollectionEntry } from "astro:content";
import { newestFirst, versionAnchor } from "./changelog.mjs";

type Entry = CollectionEntry<"homunChangelog"> | CollectionEntry<"engrammaChangelog">;

// The RSS items of a product's changelog page: every version, newest first.
export function feedItems(entries: Entry[], product: string, page: string): RSSFeedItem[] {
	return [...entries]
		.sort((a, b) => newestFirst(a.data, b.data))
		.map(({ data, rendered }) => ({
			title: `${product} ${data.version}${data.prerelease ? " (pre-release)" : ""}`,
			pubDate: new Date(data.publishedAt ?? `${data.date}T12:00:00Z`),
			description: data.summary || `${product} ${data.version}.`,
			...(rendered?.html ? { content: rendered.html } : {}),
			link: `${page}#${versionAnchor(data.version)}`,
		}));
}
