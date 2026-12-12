import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { feedItems } from "../../lib/changelog-feed";

export async function GET(context: APIContext) {
	return rss({
		title: "Homun — Changelog",
		description: "Every Homun desktop version, with its release notes.",
		site: context.site ?? "https://homun.app",
		// The links end in an anchor: a trailing slash would break it.
		trailingSlash: false,
		items: feedItems(await getCollection("homunChangelog"), "Homun", "/changelog/"),
	});
}
