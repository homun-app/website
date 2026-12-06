// The "Homun releases & roadmap" columns of /homun, from the release and roadmap
// snapshots through the same adapter the old homepage used (releases-roadmap.mjs).
// Build time only: the page passes the result to its island as a prop, so the two
// snapshots never reach the browser.
import releaseSnapshot from "../data/releases.json";
import roadmapSnapshot from "../data/roadmap.json";
import { homeRoadmap } from "./releases-roadmap.mjs";

export function homunRoadmapGroups() {
	const model = homeRoadmap(releaseSnapshot, roadmapSnapshot);
	const items = (releases) =>
		releases.map(({ version, meta, title, body, href }) => ({
			tag: meta ? `${version} · ${meta}` : version,
			title,
			description: body,
			href,
		}));
	return {
		groups: [
			{ stage: "Shipped", items: items(model.shipped.flatMap(({ releases }) => releases)) },
			{ stage: "Now", items: items(model.now.releases) },
			{ stage: "Next", items: items(model.next.releases) },
			{ stage: "Later", items: items(model.later.releases) },
		],
		progress: model.progress,
	};
}
