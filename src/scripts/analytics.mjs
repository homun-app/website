import { detectPlatform } from "./downloads.mjs";

const DOWNLOAD_FORMATS = [
	[".appimage", "appimage", "linux"],
	[".dmg", "dmg", "macos"],
	[".exe", "exe", "windows"],
	[".deb", "deb", "linux"],
];

const ROADMAP_ACTIONS = new Set(["vote", "discuss", "suggest"]);
const PLATFORMS = new Set(["macos", "windows", "linux", "unknown"]);
// The bot template chosen in the hero rides download clicks, allowlisted.
export const TEMPLATE_ALLOWLIST = new Set([
	"inbox-manager",
	"meeting-prep",
	"daily-briefing",
	"chief-of-staff",
	"mention-monitor",
	"executive-assistant",
]);
const DOWNLOAD_SOURCES = new Set([
	"hero",
	"navigation",
	"download_section",
	"footer",
	"download_selector",
]);
const ROADMAP_SOURCES = new Set([
	"roadmap_overview",
	"roadmap_card",
	"roadmap_detail",
]);
const PRODUCTION_HOSTNAMES = new Set(["homun.app", "www.homun.app"]);
export const ROADMAP_PROJECT_ALLOWLIST = new Set([
	"operational-workspace",
	"team-spaces-roles",
	"homun-flow",
	"homun-mobile",
	"more-ways-to-reach-homun",
	"adaptive-company-intelligence",
	"voice-meeting-capture",
	"developer-platform",
	"client-work",
	"sales-operations",
	"content-marketing",
	"internal-operations",
	"customer-support",
	"new",
]);
function normalizedUrl(href) {
	try {
		return new URL(href, "https://homun.app");
	} catch {
		return null;
	}
}

function installerDetails(pathname) {
	const lower = pathname.toLowerCase();
	for (const [suffix, format, platform] of DOWNLOAD_FORMATS) {
		if (lower.endsWith(suffix)) return { format, platform };
	}
	return { format: "release_page", platform: "unknown" };
}


function sourceFromPath(pathname) {
	if (pathname === "/") return "homepage";
	if (pathname === "/roadmap" || pathname === "/roadmap/") return "roadmap_overview";
	if (pathname.startsWith("/roadmap/")) return "roadmap";
	if (pathname.startsWith("/changelog")) return "changelog";
	if (pathname.startsWith("/marketplace")) return "marketplace";
	return "documentation";
}

function normalizedPlatform(value) {
	return PLATFORMS.has(value) ? value : "unknown";
}

export function classifyAnalyticsClick({
	href,
	currentPath = "/",
	dataset = {},
	detectedPlatform = "unknown",
	inDownloadList = false,
}) {
	const url = normalizedUrl(href);
	if (!url) return null;

	const isHomunGithub =
		url.protocol === "https:" &&
		url.hostname === "github.com" &&
		(url.pathname === "/homun-app" ||
			url.pathname.startsWith("/homun-app/"));
	const isRelease =
		isHomunGithub &&
		url.pathname.startsWith("/homun-app/homun-releases/releases");
	const downloadSource = DOWNLOAD_SOURCES.has(dataset.analyticsDownloadSource)
		? dataset.analyticsDownloadSource
		: inDownloadList
			? "download_selector"
			: "";

	if (downloadSource || isRelease) {
		const details = installerDetails(url.pathname);
		const explicitPlatform = normalizedPlatform(
			dataset.downloadPlatform ?? dataset.analyticsDownloadPlatform,
		);
		const platform =
			explicitPlatform !== "unknown"
				? explicitPlatform
				: details.platform !== "unknown"
					? details.platform
					: normalizedPlatform(detectedPlatform);
		const data = {
			platform,
			format: details.format,
			source: downloadSource || sourceFromPath(currentPath),
		};
		if (TEMPLATE_ALLOWLIST.has(dataset.analyticsTemplate)) {
			data.template = dataset.analyticsTemplate;
		}
		return { name: "download_click", data };
	}

	const action = dataset.analyticsRoadmapAction;
	if (ROADMAP_ACTIONS.has(action)) {
		const project = ROADMAP_PROJECT_ALLOWLIST.has(dataset.analyticsRoadmapProject)
			? dataset.analyticsRoadmapProject
			: "unknown";
		return {
			name: "roadmap_participation",
			data: {
				action,
				project,
				source: ROADMAP_SOURCES.has(dataset.analyticsRoadmapSource)
					? dataset.analyticsRoadmapSource
					: sourceFromPath(currentPath),
			},
		};
	}

	if (isHomunGithub) {
		let destination = "other";
		// homun-app/homun is the source repository since 6/12/2026 (homun-core
		// was renamed and still redirects); homun-releases shares its prefix.
		const isCoreRepository = url.pathname === "/homun-app/homun"
			|| url.pathname.startsWith("/homun-app/homun/")
			|| url.pathname.startsWith("/homun-app/homun-core");
		if (url.pathname.startsWith("/homun-app/homun-releases")) {
			destination = "releases";
		} else if (url.pathname.includes("/issues/")) {
			destination = "issue";
		} else if (isCoreRepository) {
			destination = "core_repository";
		}
		return {
			name: "github_click",
			data: { destination, source: sourceFromPath(currentPath) },
		};
	}

	if (
		url.protocol === "https:" &&
		PRODUCTION_HOSTNAMES.has(url.hostname)
	) {
		const match = url.pathname.match(
			/^\/roadmap\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/,
		);
		if (match) {
			return {
				name: "roadmap_project_open",
				data: {
					project: ROADMAP_PROJECT_ALLOWLIST.has(match[1]) ? match[1] : "unknown",
					source: sourceFromPath(currentPath),
				},
			};
		}
	}

	return null;
}

/** Sends one event to Umami, if it is there: analytics must never interfere with the page. */
export function trackEvent(name, data, browserWindow = window) {
	try {
		const trackingResult = browserWindow.umami?.track(name, data);
		if (trackingResult && typeof trackingResult.then === "function") {
			if (typeof trackingResult.catch === "function") {
				trackingResult.catch(() => {});
			} else {
				Promise.resolve(trackingResult).catch(() => {});
			}
		}
	} catch {
		// Nothing to do: the page goes on without it.
	}
}

export function initAnalyticsTracking(root = document, browserWindow = window) {
	root.addEventListener("click", (event) => {
		const anchor = event.target?.closest?.("a[href]");
		if (!anchor) return;

		const classified = classifyAnalyticsClick({
			href: anchor.href,
			currentPath: browserWindow.location?.pathname ?? "/",
			dataset: anchor.dataset ?? {},
			detectedPlatform: detectPlatform(browserWindow.navigator),
			inDownloadList: Boolean(
				anchor.closest?.("[data-download-list]"),
			),
		});
		if (!classified) return;

		trackEvent(classified.name, classified.data, browserWindow);
	});
}
