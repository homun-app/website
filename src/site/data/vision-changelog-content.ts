import homunHistory from "../../data/changelog/homun.json";
import engrammaHistory from "../../data/changelog/engramma.json";
import homunEnglishNotes from "../../data/homun-release-notes-en.json";
import { ENGRAMMA_CHANGELOG, ENGRAMMA_RELEASE, ENGRAMMA_ROADMAP } from "../../data/engramma.mjs";
import { bulletsOf, historyEntries, versionAnchor } from "../../lib/changelog.mjs";
import type { ProductId } from "./homun-content";

export interface VisionSystemRole {
  id: ProductId;
  name: string;
  role: string;
  summary: string;
  to: "/homun/" | "/engramma/" | "/totum/";
  roadmapHref: string;
}

export const VISION_SYSTEM_ROLES: VisionSystemRole[] = [
  {
    id: "homun",
    name: "Homun",
    role: "Company workspace & bot teams",
    summary:
      "Built for small businesses and freelancers to organize company information, coordinate daily actions, and automate work with bots—designed so multiple Homun instances communicate with each other under explicit permissions.",
    to: "/homun/",
    roadmapHref: "/homun/#homun-roadmap",
  },
  {
    id: "engramma",
    name: "Engramma",
    role: "Shared memory & permission transfer",
    summary:
      "Created both as the memory engine that shares verified knowledge across agents and as the trust layer that transfers scoped permissions cleanly between Homun instances.",
    to: "/engramma/",
    roadmapHref: "/engramma/#engramma-roadmap",
  },
  {
    id: "totum",
    name: "Totum",
    role: "Control across every AI & model",
    summary:
      "The supervision layer that brings everything together—letting you manage different AIs, agents, and models from one place without locking into a single assistant.",
    to: "/totum/",
    roadmapHref: "/totum/#totum-roadmap",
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
    id: "totum-daemon-d8-d10",
    product: "totum",
    version: "D8–D10",
    date: "2026",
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
    id: "totum-daemon-d5-m3",
    product: "totum",
    version: "D5 & M3",
    date: "2026",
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
    id: "totum-daemon-d1-d4-d7",
    product: "totum",
    version: "D1–D4 & D7",
    date: "2026",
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

export interface ProductDirectionSpec {
  product: ProductId;
  sectionId: string;
  eyebrow: string;
  title: string;
  description: string;
  now: {
    badge: string;
    title: string;
    description: string;
    highlights: string[];
    steps?: string[];
    href?: string;
    hrefLabel?: string;
  };
  next: Array<{
    tag: string;
    title: string;
    description: string;
    href?: string;
  }>;
  changelogTitle: string;
  changelogDescription: string;
}

export const PRODUCT_DIRECTIONS: Record<ProductId, ProductDirectionSpec> = {
  homun: {
    product: "homun",
    sectionId: "homun-roadmap",
    eyebrow: "What we are building · Homun",
    title: "Now and next for Homun.",
    description:
      "Turning local bot teams into visible company workflows—then connecting multiple Homun instances with explicit permissions and local models.",
    now: {
      badge: "Homun Flow · Active build",
      title: "Recurring work, made visible.",
      description:
        "Durable task, approval, and audit foundations are verified. Next in the workspace: the visible process board and structured human review handoffs.",
      steps: ["Request", "Work", "Review", "Deliver"],
      highlights: [
        "Durable task, approval, and audit foundations verified in the engine.",
        "Visible process board so teams see every recurring job at a glance.",
        "Structured review and handoff gates before deliverables go out.",
      ],
      href: "/roadmap/homun-flow/",
      hrefLabel: "Homun Flow notes",
    },
    next: [
      {
        tag: "Inter-Homun collaboration",
        title: "Team Spaces & Roles",
        description:
          "Let people and multiple Homun instances communicate inside a company with explicit scopes, responsibilities, and permissions.",
        href: "/roadmap/team-spaces-roles/",
      },
      {
        tag: "Reach & channels",
        title: "Mobile & company channels",
        description:
          "Keep projects moving, approve sensitive actions on the go, and reach Homun inside the communication tools your business already uses.",
        href: "/roadmap/more-ways-to-reach-homun/",
      },
      {
        tag: "Local autonomy",
        title: "Company Intelligence & own local models",
        description:
          "Adapt progressively to company knowledge and review criteria, moving over time toward optimized models running completely locally.",
        href: "/roadmap/adaptive-company-intelligence/",
      },
    ],
    changelogTitle: "Latest Homun releases.",
    changelogDescription: "Recent Homun desktop builds, including pre-releases.",
  },
  engramma: {
    product: "engramma",
    sectionId: "engramma-roadmap",
    eyebrow: "What we are building · Engramma",
    title: "Now and next for Engramma.",
    description:
      "From verifiable personal memory to scoped permission transfer across every assistant and Homun instance inside a company.",
    now: {
      badge: "0.7.0 beta · Active build",
      title: "Who may read, write, and transfer permissions.",
      description:
        "Per-tool cryptographic keys, scoped read/write grants with expiration, cross-device revocation, public binaries, and Windows/Intel Mac builds.",
      highlights: [
        "Scoped grants per tool or Homun instance: which space, read or write, and until when.",
        "Instant revocation propagated across every synced device.",
        "Windows inside WSL2 since 0.7.2-beta.1; native Windows and Intel Macs once their tests pass.",
      ],
      href: ENGRAMMA_RELEASE.releaseUrl,
      hrefLabel: "0.7.0-beta.2 release",
    },
    next: [
      {
        tag: "Documents",
        title: "PDF, Office files & web pages",
        description:
          "Turn everyday business documents and web pages into sourced, verifiable notes alongside Markdown vaults.",
      },
      {
        tag: "0.7.1 – 0.7.2",
        title: "Signed Local API & phone passkeys",
        description:
          "A local OpenAPI server signed by each tool's key, plus passkey signatures from your phone when widening or narrowing permissions.",
        href: "https://github.com/homun-app/engramma/blob/main/docs/DESIGN.md",
      },
      {
        tag: "0.8 – 0.9 · Companies",
        title: "Organizations, encrypted rest & optional server",
        description:
          "Role-based shared company memory with leased keys, device revocation, optional SSO control panel, and full read audit.",
        href: "https://github.com/homun-app/engramma/blob/main/docs/DESIGN.md",
      },
    ],
    changelogTitle: "Latest Engramma releases.",
    changelogDescription: "Recent tagged versions shipped in the open-source Engramma repository.",
  },
  totum: {
    product: "totum",
    sectionId: "totum-roadmap",
    eyebrow: "What we are building · Totum",
    title: "Now and next for Totum.",
    description:
      "The local Rust daemon is already built. Next is connecting your real AI tools and putting supervision in your pocket across Android, iOS, and foldables.",
    now: {
      badge: "Phase 2 & 4 · Active build",
      title: "Account-free QR pairing & first real adapters.",
      description:
        "Zero-account PAKE/Noise end-to-end encrypted pairing with hardware-backed keys, paired with out-of-process adapters starting with Claude Code.",
      highlights: [
        "Scan once to pair desktop daemons and phones over PAKE/Noise with no central account.",
        "First real out-of-process adapter for Claude Code, followed by Codex, Gemini CLI, Cursor, and Homun.",
        "Every agent speaks the same compact operational state and approval language.",
      ],
      href: "https://github.com/homun-app/totum-daemon",
      hrefLabel: "Follow totum-daemon",
    },
    next: [
      {
        tag: "Phase 5 · Mobile",
        title: "Flutter app for Android, iOS & foldables",
        description:
          "Cover, Full, and Flex layouts built for rapid triage swipes, multi-pane timelines, and clear file diffs.",
      },
      {
        tag: "Phase 6–7 · Connectivity",
        title: "Direct LAN & untrusted E2EE relay",
        description:
          "Connect directly on your local network or seamlessly fall back to an untrusted end-to-end encrypted relay anywhere.",
      },
      {
        tag: "Concept exploration",
        title: "Desk companion hardware",
        description:
          "Exploring a dedicated tactile object paired with the Totum app for instant glanceable notifications and physical approvals.",
      },
    ],
    changelogTitle: "Latest Totum milestones.",
    changelogDescription: "Implemented foundations already shipped inside the open-source Rust daemon.",
  },
};
