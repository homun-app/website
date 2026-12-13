import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
	classifyAnalyticsClick,
	initAnalyticsTracking,
	ROADMAP_PROJECT_ALLOWLIST,
} from "../src/scripts/analytics.mjs";
import { initCopyButtons } from "../src/scripts/copy.mjs";
import { initDownloadControls } from "../src/scripts/downloads.mjs";

const roadmap = JSON.parse(
	await readFile(new URL("../src/data/roadmap.json", import.meta.url), "utf8"),
);
const roadmapProjects = roadmap.items.map((item) => item.slug);
if (!roadmapProjects.includes("new")) roadmapProjects.push("new");

assert.deepEqual(
	[...ROADMAP_PROJECT_ALLOWLIST].sort(),
	[...new Set([...roadmap.items.map((item) => item.slug), "new"])].sort(),
	"Roadmap analytics allowlist must exactly match canonical projects plus new",
);

assert.deepEqual(
	classifyAnalyticsClick({
		href: "https://github.com/homun-app/homun-releases/releases/latest",
		currentPath: "/",
		dataset: { analyticsDownloadSource: "hero" },
		detectedPlatform: "macos",
	}),
	{
		name: "download_click",
		data: { platform: "macos", format: "release_page", source: "hero" },
	},
);

const releasePrecedence = classifyAnalyticsClick({
	href: "https://github.com/homun-app/homun-releases/releases/latest",
	currentPath: "/",
	dataset: { analyticsDownloadSource: "navigation" },
});
assert.equal(releasePrecedence?.name, "download_click");

const roadmapPrecedence = classifyAnalyticsClick({
	href: "https://github.com/homun-app/homun/issues/42",
	currentPath: "/roadmap/",
	dataset: {
		analyticsRoadmapAction: "vote",
		analyticsRoadmapProject: "client-work",
		analyticsRoadmapSource: "roadmap_card",
	},
});
assert.equal(roadmapPrecedence?.name, "roadmap_participation");

for (const project of roadmapProjects) {
	const classified = classifyAnalyticsClick({
		href: "https://github.com/homun-app/homun/issues/42",
		currentPath: "/roadmap/",
		dataset: {
			analyticsRoadmapAction: "vote",
			analyticsRoadmapProject: project,
			analyticsRoadmapSource: "roadmap_card",
		},
	});
	assert.equal(
		classified?.data.project,
		project,
		`Roadmap project ${project} must be allowlisted for analytics`,
	);
}

assert.deepEqual(
	classifyAnalyticsClick({
		href: "https://github.com/homun-app/homun-releases/releases/download/v1/Homun.exe",
		currentPath: "/",
		inDownloadList: true,
	}),
	{
		name: "download_click",
		data: { platform: "windows", format: "exe", source: "download_selector" },
	},
);

assert.deepEqual(
	classifyAnalyticsClick({
		href: "https://github.com/homun-app/homun/issues/42",
		currentPath: "/roadmap/client-work/",
		dataset: {
			analyticsRoadmapAction: "discuss",
			analyticsRoadmapProject: "client-work",
			analyticsRoadmapSource: "roadmap_detail",
		},
	}),
	{
		name: "roadmap_participation",
		data: {
			action: "discuss",
			project: "client-work",
			source: "roadmap_detail",
		},
	},
);

assert.deepEqual(
	classifyAnalyticsClick({
		href: "https://github.com/homun-app/homun",
		currentPath: "/guides/security/",
		dataset: {},
	}),
	{
		name: "github_click",
		data: { destination: "core_repository", source: "documentation" },
	},
);

for (const href of [
	"https://github.com/homun-app",
	"https://github.com/homun-app/",
	"https://github.com/homun-app?source=footer#organization",
]) {
	assert.deepEqual(
		classifyAnalyticsClick({ href, currentPath: "/" }),
		{
			name: "github_click",
			data: { destination: "other", source: "homepage" },
		},
		`${href} must classify as the Homun GitHub organization`,
	);
}

assert.deepEqual(
	classifyAnalyticsClick({
		href: "https://github.com/homun-app/example-repository?tab=readme#usage",
		currentPath: "/guides/getting-started/",
	}),
	{
		name: "github_click",
		data: { destination: "other", source: "documentation" },
	},
);

for (const href of [
	"https://github.com/homun-application",
	"https://github.com/homun-app-lookalike/repository",
	"https://github.com.example/homun-app/repository",
	"http://github.com/homun-app/repository",
]) {
	assert.equal(
		classifyAnalyticsClick({ href, currentPath: "/" }),
		null,
		`${href} must not classify as a Homun GitHub destination`,
	);
}

assert.deepEqual(
	classifyAnalyticsClick({
		href: "/roadmap/client-work/",
		currentPath: "/roadmap/",
		dataset: {},
	}),
	{
		name: "roadmap_project_open",
		data: { project: "client-work", source: "roadmap_overview" },
	},
);

for (const hostname of ["homun.app", "www.homun.app"]) {
	assert.deepEqual(
		classifyAnalyticsClick({
			href: `https://${hostname}/roadmap/client-work/`,
			currentPath: "/roadmap/",
			dataset: {},
		}),
		{
			name: "roadmap_project_open",
			data: { project: "client-work", source: "roadmap_overview" },
		},
		`HTTPS roadmap links on ${hostname} must be classified as internal`,
	);
}

for (const href of [
	"http://homun.app/roadmap/client-work/",
	"http://www.homun.app/roadmap/client-work/",
	"ftp://homun.app/roadmap/client-work/",
	"https://preview.homun.app/roadmap/client-work/",
	"https://homun.app.example.com/roadmap/client-work/",
]) {
	assert.equal(
		classifyAnalyticsClick({ href, currentPath: "/roadmap/" }),
		null,
		`${href} must not be classified as an internal roadmap link`,
	);
}

assert.equal(
	classifyAnalyticsClick({
		href: "https://example.com/elsewhere",
		currentPath: "/",
	}),
	null,
);

function trackingFixture(track) {
	const listeners = new Map();
	const root = {
		addEventListener: (type, listener) => listeners.set(type, listener),
	};
	const anchor = {
		href: "https://github.com/homun-app/homun",
		dataset: {},
		closest(selector) {
			if (selector === "a[href]") return anchor;
			if (selector === "[data-download-list]") return null;
			return null;
		},
	};
	const browserWindow = {
		location: { pathname: "/" },
		navigator: { platform: "MacIntel" },
		umami: { track },
	};
	initAnalyticsTracking(root, browserWindow);
	return { anchor, click: () => listeners.get("click")({ target: anchor }) };
}

const tracked = [];
trackingFixture((name, data) => tracked.push({ name, data })).click();
assert.deepEqual(tracked, [
	{
		name: "github_click",
		data: { destination: "core_repository", source: "homepage" },
	},
]);

const blocked = trackingFixture(() => {
	throw new Error("blocked");
});
assert.doesNotThrow(() => blocked.click());

let rejectionHandler;
const rejectedThenable = {
	then() {
		return rejectedThenable;
	},
	catch(onRejected) {
		rejectionHandler = onRejected;
		return rejectedThenable;
	},
};
assert.doesNotThrow(() => trackingFixture(() => rejectedThenable).click());
assert.equal(typeof rejectionHandler, "function");
assert.doesNotThrow(() => rejectionHandler(new Error("blocked asynchronously")));

assert.deepEqual(
	classifyAnalyticsClick({
		href: "https://github.com/homun-app/homun/issues/42?email=visitor@example.com#prompt",
		currentPath: "/roadmap/client-work/?email=visitor@example.com#workspace",
		dataset: {
			analyticsRoadmapAction: "vote",
			analyticsRoadmapProject: "client-work",
			analyticsRoadmapSource: "roadmap_detail",
			email: "visitor@example.com",
			prompt: "ignore this",
			workspace: "private",
		},
	}),
	{
		name: "roadmap_participation",
		data: { action: "vote", project: "client-work", source: "roadmap_detail" },
	},
);

assert.deepEqual(
	classifyAnalyticsClick({
		href: "https://github.com/homun-app/homun-releases/releases/latest",
		currentPath: "/marketplace/?email=visitor@example.com",
		dataset: {
			analyticsDownloadSource: "visitor@example.com",
			analyticsDownloadPlatform: "visitor@example.com",
		},
	}),
	{
		name: "download_click",
		data: {
			platform: "unknown",
			format: "release_page",
			source: "marketplace",
		},
	},
);

assert.deepEqual(
	classifyAnalyticsClick({
		href: "https://github.com/homun-app/homun/issues/42",
		currentPath: "/roadmap/client-work/?prompt=private",
		dataset: {
			analyticsRoadmapAction: "vote",
			analyticsRoadmapProject: "visitor@example.com",
			analyticsRoadmapSource: "workspace=private",
		},
	}),
	{
		name: "roadmap_participation",
		data: { action: "vote", project: "unknown", source: "roadmap" },
	},
);

assert.deepEqual(
	classifyAnalyticsClick({
		href: "/roadmap/visitor-email/",
		currentPath: "/roadmap/",
	}),
	{
		name: "roadmap_project_open",
		data: { project: "unknown", source: "roadmap_overview" },
	},
);

// Task 4: the chosen hero template rides the download event, allowlisted.
assert.deepEqual(
	classifyAnalyticsClick({
		href: "https://github.com/homun-app/homun-releases/releases/latest",
		currentPath: "/",
		dataset: { analyticsDownloadSource: "hero", analyticsTemplate: "meeting-prep" },
		detectedPlatform: "macos",
	}),
	{
		name: "download_click",
		data: {
			platform: "macos",
			format: "release_page",
			source: "hero",
			template: "meeting-prep",
		},
	},
);

const offListTemplate = classifyAnalyticsClick({
	href: "https://github.com/homun-app/homun-releases/releases/latest",
	currentPath: "/",
	dataset: { analyticsDownloadSource: "hero", analyticsTemplate: "not-a-template" },
	detectedPlatform: "macos",
});
assert.equal(offListTemplate?.name, "download_click");
assert.equal(
	"template" in offListTemplate.data,
	false,
	"off-list template values must not reach analytics",
);

// The copy and share events. Every call goes through window.umami?.track, and a
// copy or a share is tracked only when it worked: these fixtures prove the event
// and the branch it sits in.
const umamiCalls = [];
globalThis.window = {
	umami: {
		track: (name, data) =>
			umamiCalls.push(data === undefined ? { name } : { name, data }),
	},
};
let clipboardWorks = true;
Object.defineProperty(globalThis, "navigator", {
	value: {
		clipboard: {
			writeText: async () => {
				if (!clipboardWorks) throw new DOMException("denied", "NotAllowedError");
			},
		},
	},
	configurable: true,
});

function copyFixture(dataset) {
	const button = {
		textContent: "Copy",
		dataset: {},
		handler: null,
		addEventListener: (_, listener) => (button.handler = listener),
	};
	const code = {
		cloneNode: () => ({
			querySelectorAll: () => [],
			textContent: "curl -LsSf https://homun.app/engramma/install.sh | sh",
		}),
	};
	const block = {
		dataset,
		querySelector: (selector) => (selector === "[data-copy]" ? button : code),
	};
	globalThis.document = { querySelectorAll: () => [block] };
	initCopyButtons();
	return button;
}

// install_copy: the command of InstallCommand.astro, copied.
umamiCalls.length = 0;
await copyFixture({
	copyEvent: "install_copy",
	copyEventProduct: "engramma",
	copyEventWhere: "install_command",
}).handler();
assert.deepEqual(umamiCalls, [
	{ name: "install_copy", data: { product: "engramma", where: "install_command" } },
]);

// config_copy: the configuration of a client of ConnectClients.astro, copied.
umamiCalls.length = 0;
await copyFixture({ copyEvent: "config_copy", copyEventClient: "Claude Desktop" }).handler();
assert.deepEqual(umamiCalls, [{ name: "config_copy", data: { client: "Claude Desktop" } }]);

// A refused copy is not tracked, and the button says what to do instead.
umamiCalls.length = 0;
clipboardWorks = false;
const refusedCopy = copyFixture({
	copyEvent: "install_copy",
	copyEventProduct: "engramma",
	copyEventWhere: "install_command",
});
await refusedCopy.handler();
assert.deepEqual(umamiCalls, [], "a refused copy must not be tracked");
assert.equal(refusedCopy.textContent, "Select and copy");

// A block without an event copies as before, untracked.
umamiCalls.length = 0;
clipboardWorks = true;
await copyFixture({}).handler();
assert.deepEqual(umamiCalls, []);

// The components declare the events the fixtures above stand for.
const installCommand = await readFile(
	new URL("../src/components/engramma/InstallCommand.astro", import.meta.url),
	"utf8",
);
assert.ok(installCommand.includes('data-copy-event="install_copy"'));
assert.ok(installCommand.includes('data-copy-event-product="engramma"'));
const connectClients = await readFile(
	new URL("../src/components/engramma/ConnectClients.astro", import.meta.url),
	"utf8",
);
assert.ok(connectClients.includes('copyEvent="config_copy"'));
assert.ok(connectClients.includes("copyClient={name}"));

for (const [path, where] of [
	["../src/site/components/homun/EngrammaSections.tsx", "connect_section"],
	["../src/site/components/homun/EngrammaEngineStory.tsx", "embedding_story"],
	["../src/site/sections/EngrammaPage.tsx", "install_section"],
	["../src/site/components/homun/EngrammaInstallButton.tsx", "install_button"],
]) {
	const source = await readFile(new URL(path, import.meta.url), "utf8");
	assert.ok(
		source.includes(
			`window.umami?.track("install_copy", { product: "engramma", where: "${where}" })`,
		),
		`${path} must track install_copy for ${where}`,
	);
	assert.equal(
		source.includes("engramma-install-copy"),
		false,
		`${path} must not keep the old event name`,
	);
}

// share_link: the share control of DownloadButton.astro, through its own handler.
function shareFixture(navigatorLike) {
	const listeners = new Map();
	const label = { textContent: "Share or copy the link" };
	const shareButton = {
		addEventListener: (type, listener) => listeners.set(type, listener),
		querySelector: (selector) => (selector === "[data-share-label]" ? label : null),
	};
	const root = {
		querySelectorAll: (selector) =>
			selector === "[data-download-options] [data-share-link]" ? [shareButton] : [],
	};
	initDownloadControls(root, navigatorLike, {
		loadOffer: () => Promise.reject(new Error("offline")),
	});
	return { label, click: () => listeners.get("click")() };
}

umamiCalls.length = 0;
const shared = shareFixture({ share: async () => {} });
await shared.click();
assert.deepEqual(umamiCalls, [{ name: "share_link" }]);
assert.equal(shared.label.textContent, "Link copied");

umamiCalls.length = 0;
await shareFixture({ clipboard: { writeText: async () => {} } }).click();
assert.deepEqual(umamiCalls, [{ name: "share_link" }]);

umamiCalls.length = 0;
const cancelled = shareFixture({
	share: async () => {
		throw new DOMException("cancelled", "AbortError");
	},
});
await cancelled.click();
assert.deepEqual(umamiCalls, [], "a cancelled share must not be tracked");
assert.equal(cancelled.label.textContent, "Share or copy the link");

umamiCalls.length = 0;
await shareFixture({}).click();
assert.deepEqual(
	umamiCalls,
	[],
	"a browser without share and clipboard must not be tracked",
);

// The share link is tracked on success, so the button carries no click event.
const downloadButton = await readFile(
	new URL("../src/components/home/DownloadButton.astro", import.meta.url),
	"utf8",
);
assert.equal(
	/data-umami-event="share/.test(downloadButton),
	false,
	"the share link must not be tracked on click as well",
);

console.log("Analytics event contract passed");
