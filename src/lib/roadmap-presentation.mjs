/**
 * The GitHub issues behind the roadmap items were deleted on 2026-12-10: until the items are
 * linked to new issues, the public pages render no Vote or Discuss link.
 */
export const GITHUB_PARTICIPATION_ENABLED = false;

/**
 * Derive public presentation flags from an approved roadmap item.
 *
 * @param {{
 *   stage?: string,
 *   itemType?: string,
 *   voting?: string,
 *   issueNumber?: number | null,
 *   githubUrl?: string,
 *   underReview?: boolean,
 * }} item
 * @param {boolean} [participationEnabled] Whether the item's issue can still be voted on and discussed.
 * @returns {{ underReview: boolean, hasIssue: boolean, canDiscuss: boolean, canVote: boolean }}
 */
export function roadmapPresentation(item, participationEnabled = GITHUB_PARTICIPATION_ENABLED) {
	const issueNumber = item?.issueNumber;
	let issueUrlMatches = false;

	if (Number.isInteger(issueNumber) && issueNumber > 0) {
		try {
			const url = new URL(item.githubUrl);
			const match = url.pathname.match(/^\/[^/]+\/[^/]+\/issues\/(\d+)\/?$/);
			issueUrlMatches = url.protocol === "https:"
				&& url.hostname === "github.com"
				&& Number(match?.[1]) === issueNumber;
		} catch {
			issueUrlMatches = false;
		}
	}

	return {
		underReview: item?.underReview === true,
		hasIssue: issueUrlMatches,
		canDiscuss: participationEnabled && issueUrlMatches,
		canVote: participationEnabled
			&& issueUrlMatches
			&& (item?.itemType === "workflow_idea" || item?.stage === "exploring")
			&& item?.voting === "open"
	};
}

/**
 * Select the one initiative that can truthfully be presented as currently building.
 *
 * @template {{ itemType?: string, stage?: string, featured?: boolean }} T
 * @param {T[]} items
 * @returns {T | undefined}
 */
export function selectFeaturedProject(items = []) {
	return items.find(
		(item) => item.itemType === "strategic_program" && item.stage === "building" && item.featured,
	) ?? items.find(
		(item) => item.itemType === "strategic_program" && item.stage === "building",
	);
}
