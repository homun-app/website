import homunHistory from "../../data/changelog/homun.json";
import engrammaHistory from "../../data/changelog/engramma.json";
import homunEnglishNotes from "../../data/homun-release-notes-en.json";
import { ENGRAMMA_CHANGELOG, ENGRAMMA_ROADMAP } from "../../data/engramma.mjs";
import { bulletsOf, historyEntries, versionAnchor } from "../../lib/changelog.mjs";
import type { ProductId } from "./homun-content";

export interface VisionSystemRole {
  id: ProductId;
  name: string;
  role: string;
  summary: string;
  to: "/homun/" | "/engramma/" | "/totum/";
}

export const VISION_SYSTEM_ROLES: VisionSystemRole[] = [
  {
    id: "homun",
    name: "Homun",
    role: "Company workspace & bot teams",
    summary:
      "Built for small businesses and freelancers to organize company information, coordinate daily actions, and automate work with bots—designed so multiple Homun instances communicate with each other under explicit permissions.",
    to: "/homun/",
  },
  {
    id: "engramma",
    name: "Engramma",
    role: "Shared memory & permission transfer",
    summary:
      "Created both as the memory engine that shares verified knowledge across agents and as the trust layer that transfers scoped permissions cleanly between Homun instances.",
    to: "/engramma/",
  },
  {
    id: "totum",
    name: "Totum",
    role: "Control across every AI & model",
    summary:
      "The supervision layer that brings everything together—letting you manage different AIs, agents, and models from one place without locking into a single assistant.",
    to: "/totum/",
  },
];

export const VISION_MODEL_PATH = [
  {
    step: "01 · Today",
    title: "Pragmatic multi-model freedom",
    description:
      "Frontier cloud models like Anthropic's Claude and OpenAI are stronger today. Homun lets you connect Anthropic, OpenAI, Chinese models (DeepSeek, Qwen, Z.ai), and local models side by side—picking the right engine per task with zero lock-in.",
  },
  {
    step: "02 · As hardware & open models grow",
    title: "Bring more work inside the company",
    description:
      "Open-weight models and consumer hardware improve every quarter. Because your bots, memory, and workflows already live on your machines, shifting tasks from cloud APIs to local execution requires no migration and no vendor permission.",
  },
  {
    step: "03 · Long-term horizon",
    title: "Our own optimized local models",
    description:
      "Over time, we will develop our own specialized, optimized models built specifically for Homun workflows—always running locally so company operations remain completely self-reliant.",
  },
] as const;

export const VISION_PILLARS = [
  {
    title: "Data stays inside",
    description:
      "Your company knowledge, client history, and operating procedures belong on your machines—not trapped inside a third-party model provider.",
  },
  {
    title: "Open source, zero lock-in",
    description:
      "Closed AI platforms bind your company's future to someone else's roadmap and pricing. Open source guarantees freedom to inspect, host, and evolve.",
  },
  {
    title: "Privacy by architecture",
    description:
      "Local-first execution, explicit permissions between bots and people, and verifiable memory keep sensitive information protected by default.",
  },
  {
    title: "Predictable cost control",
    description:
      "Route heavy reasoning to cloud keys only when needed and run routine company automation on local models—keeping AI spend under your control.",
  },
] as const;

export interface ChangelogEntry {
  id: string;
  product: ProductId;
  version: string;
  date: string;
  publishedAt?: string;
  status: "Latest" | "Pre-release" | "Beta" | "Stable" | "Milestone";
  title: string;
  summary: string;
  highlights: string[];
  platforms?: string[];
  href: string;
}

const TOTUM_MILESTONES: ChangelogEntry[] = [
  {
    id: "totum-phone-and-mac",
    product: "totum",
    version: "December",
    date: "Dec 30, 2026",
    publishedAt: "2026-12-30T12:00:00Z",
    status: "Milestone",
    title: "Nine agents, on the Mac and on the phone",
    summary:
      "The Mac app and the Android app now work together: you read conversations, approve or refuse permissions and answer questions from the phone.",
    highlights: [
      "Codex, OpenCode, ZCode, Gemini CLI, Goose and Qoder CLI join Claude Code; Droid and Hermes can be followed.",
      "Voice dictation, reminders, search, and an outside-screen view for flip phones.",
      "Fewer updates while you aren't looking at the phone; permissions and questions still arrive at once.",
    ],
    platforms: ["macOS", "Android"],
    href: "/totum/",
  },
  {
    id: "totum-daemon-d11-d13",
    product: "totum",
    version: "D11–D13",
    date: "Dec 13, 2026",
    publishedAt: "2026-12-13T12:00:00Z",
    status: "Milestone",
    title: "Hub identity, QR pairing & pinned TLS 1.3 channel",
    summary:
      "The daemon now owns a software hub key with an explicit reset, pairs a controller through a PAKE ceremony from a QR code, and serves the controller channel over mutual TLS 1.3 on a resident listener.",
    highlights: [
      "SPAKE2+ pairing from a QR code, with the short code verified on the computer and an explicit identity reset.",
      "Mutual TLS 1.3 with a pinned hub certificate, per-controller recognition, and revoked controllers closed with no retry.",
    ],
    platforms: ["Rust daemon"],
    href: "https://github.com/homun-app/totum-daemon",
  },
  {
    id: "totum-m1-m7",
    product: "totum",
    version: "M1–M7",
    date: "Dec 10, 2026",
    publishedAt: "2026-12-10T12:00:00Z",
    status: "Milestone",
    title: "Claude Code adapter: live sessions, approvals & background runs",
    summary:
      "The first real product adapter supervises Claude Code end to end: normalized sessions and requests stream into the hub, approvals and input replies follow the same policy, and background runs stay observable.",
    highlights: [
      "Claude Code states, requests, and discovery hints normalized into the shared hub model.",
      "Approvals and input replies dispatched through the same policy and receipt path, including background PTY runs.",
    ],
    platforms: ["Rust daemon", "Claude Code"],
    href: "https://github.com/homun-app/totum-daemon",
  },
  {
    id: "totum-daemon-d5-m3",
    product: "totum",
    version: "D5 & M3",
    date: "Dec 5, 2026",
    publishedAt: "2026-12-05T12:00:00Z",
    status: "Milestone",
    title: "Local admin sockets, controller channels & CLI",
    summary:
      "Peer-UID verified Unix sockets and SID-protected named pipes paired with a local CLI to watch, decide, and reply to running agents.",
    highlights: [
      "OS-verified local control channels across macOS, Linux, and Windows.",
      "Local watch, decide, and reply commands exercising the unified agent state model.",
    ],
    platforms: ["Rust daemon", "CLI"],
    href: "https://github.com/homun-app/totum-daemon",
  },
  {
    id: "totum-daemon-d8-d10",
    product: "totum",
    version: "D8–D10",
    date: "Dec 3, 2026",
    publishedAt: "2026-12-03T12:00:00Z",
    status: "Milestone",
    title: "Policy authz, opaque stream cursors & redacted logs",
    summary:
      "Hierarchical grants, idempotent command dispatch, and prompt-free diagnostics built into totum-daemon so every agent action follows strict local policy.",
    highlights: [
      "Hierarchical operator grants with deduplicated receipts and idempotent command execution.",
      "Opaque stream cursors for reliable mobile and CLI resynchronization.",
      "Prompt-free diagnostic logging so sensitive conversations never leak into logs.",
    ],
    platforms: ["Rust daemon"],
    href: "https://github.com/homun-app/totum-daemon",
  },
  {
    id: "totum-daemon-d1-d4-d7",
    product: "totum",
    version: "D1–D4 & D7",
    date: "Dec 3, 2026",
    publishedAt: "2026-12-03T11:00:00Z",
    status: "Milestone",
    title: "Per-account OS isolation, redb journal & adapter registry",
    summary:
      "Unprivileged per-user isolation with strict ACL verification, atomic config storage, and an epoch-tracked embedded redb event journal.",
    highlights: [
      "Strict owner and ACL verification with exclusive state locking across OSes.",
      "Embedded redb journal with snapshots, retention floors, and deterministic adapter lifecycle reconciliation.",
    ],
    platforms: ["macOS", "Linux", "Windows"],
    href: "https://github.com/homun-app/totum-daemon",
  },
];

const releaseDate = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

// The cards show the latest versions of each product; every version is on the
// product's changelog page.
const RECENT_VERSIONS = 6;

/** The changelog page of each product that has one. */
export const CHANGELOG_PAGES: Partial<Record<ProductId, string>> = {
  homun: "/changelog/",
  engramma: ENGRAMMA_CHANGELOG,
};

type HistoryEntry = ReturnType<typeof historyEntries>[number];

function versionEntries(
  product: "homun" | "engramma",
  name: string,
  history: HistoryEntry[],
  prereleaseStatus: ChangelogEntry["status"],
): ChangelogEntry[] {
  const latestStable = history.find(({ prerelease }) => !prerelease);
  return history.slice(0, RECENT_VERSIONS).map((entry): ChangelogEntry => {
    const notes = bulletsOf(entry.body);
    return {
      id: `${product}-${entry.version}`,
      product,
      version: entry.version,
      date: releaseDate.format(new Date(`${entry.date}T12:00:00Z`)),
      publishedAt: entry.publishedAt ?? `${entry.date}T12:00:00Z`,
      status: entry.prerelease ? prereleaseStatus : entry === latestStable ? "Latest" : "Stable",
      title: `${name} ${entry.version.replace(/^v/, "")}`,
      summary: entry.summary || notes.shift() || "No notes were published for this version.",
      highlights: notes,
      href: entry.githubUrl ?? `${CHANGELOG_PAGES[product]}#${versionAnchor(entry.version)}`,
    };
  });
}

const entries: ChangelogEntry[] = [
  ...versionEntries("homun", "Homun", historyEntries(homunHistory, homunEnglishNotes), "Pre-release"),
  ...versionEntries("engramma", "Engramma", historyEntries(engrammaHistory), "Beta"),
  ...ENGRAMMA_ROADMAP.shipped.flatMap(({ releases }) => releases).reverse().map((release): ChangelogEntry => ({
    id: `engramma-${release.version}`,
    product: "engramma",
    version: `v${release.version}`,
    date: "",
    status: "Milestone",
    title: release.title,
    summary: release.body,
    highlights: [],
    href: release.href,
  })),
  ...TOTUM_MILESTONES,
];

// Entries without an exact publication timestamp follow the dated releases.
export const CHANGELOG_ENTRIES = entries.sort((a, b) =>
  (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""),
);

export interface ProductChangelogSpec {
  changelogTitle: string;
  changelogDescription: string;
}

export const PRODUCT_CHANGELOGS: Record<ProductId, ProductChangelogSpec> = {
  homun: {
    changelogTitle: "Latest Homun releases.",
    changelogDescription: "Recent Homun desktop builds, including pre-releases.",
  },
  engramma: {
    changelogTitle: "Latest Engramma releases.",
    changelogDescription: "Recent tagged versions shipped in the open-source Engramma repository.",
  },
  totum: {
    changelogTitle: "Latest Totum milestones.",
    changelogDescription: "What Totum can do so far, newest first.",
  },
};
