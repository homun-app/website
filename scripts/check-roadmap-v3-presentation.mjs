import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { GITHUB_PARTICIPATION_ENABLED, roadmapPresentation, selectFeaturedProject } from "../src/lib/roadmap-presentation.mjs";

const roadmap = JSON.parse(
	await readFile(new URL("./fixtures/roadmap-v3-preview.json", import.meta.url), "utf8"),
);
const programs = roadmap.items.filter(({ itemType }) => itemType === "strategic_program");
const workflows = roadmap.items.filter(({ itemType }) => itemType === "workflow_idea");
const operational = programs.find(({ slug }) => slug === "operational-workspace");
const clientWork = workflows.find(({ slug }) => slug === "client-work");
const voice = programs.find(({ slug }) => slug === "voice-meeting-capture");

assert.equal(programs.length, 7);
assert.equal(workflows.length, 5);
assert.equal(selectFeaturedProject(programs), undefined);
assert.equal(roadmapPresentation(operational).canVote, false);

const linkedClientWork = {
	...clientWork,
	issueNumber: 42,
	githubUrl: "https://github.com/homun-app/homun/issues/42",
};
// The roadmap issues were deleted on 2026-12-10: no Vote or Discuss link while participation is off.
assert.equal(GITHUB_PARTICIPATION_ENABLED, false, "Participation must stay off until the items are linked to new issues");
assert.deepEqual(roadmapPresentation(linkedClientWork), {
	underReview: false,
	hasIssue: true,
	canDiscuss: false,
	canVote: false,
});

const linkedVoice = {
	...voice,
	issueNumber: 43,
	githubUrl: "https://github.com/homun-app/homun/issues/43",
};
assert.equal(roadmapPresentation(linkedVoice).canVote, false);

// The voting rules stay in place for when participation is turned back on.
assert.deepEqual(roadmapPresentation(linkedClientWork, true), {
	underReview: false,
	hasIssue: true,
	canDiscuss: true,
	canVote: true,
});
assert.equal(roadmapPresentation(linkedVoice, true).canVote, true);
assert.equal(roadmapPresentation({ ...linkedVoice, stage: "next" }, true).canVote, false);
assert.equal(roadmapPresentation({ ...linkedClientWork, voting: "closed" }, true).canVote, false);

console.log("Roadmap v3 presentation policy passed");
