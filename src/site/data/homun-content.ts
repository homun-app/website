import { docsHref } from "@/lib/docs-links";

export const LINKS = {
  releases: "https://github.com/homun-app/homun-releases/releases",
  repo: "https://github.com/homun-app/homun",
  coreIssue: "https://github.com/homun-app/homun/issues/new",
  homunIssue: "https://github.com/homun-app/homun/issues/new",
  engrammaIssue: "https://github.com/homun-app/engramma/issues/new",
  totumIssue: "https://github.com/homun-app/totum-daemon/issues/new",
} as const;

export type ProductId = "homun" | "engramma" | "totum";

export interface WorkflowNodeDetail {
  id: string;
  label: string;
  sublabel: string;
  category: string;
  detail: string;
}

export const WORKFLOW_NODES: Record<string, WorkflowNodeDetail> = {
  trigger: {
    id: "trigger",
    label: "Gmail / Slack",
    sublabel: "trigger",
    category: "Event Trigger",
    detail: "A new email, or news in an app you connected, starts a routine on your computer.",
  },
  coordinator: {
    id: "coordinator",
    label: "Homun",
    sublabel: "Coordinator",
    category: "Orchestrator",
    detail: "Breaks down the request and routes contract checks to the Account Bot.",
  },
  account: {
    id: "account",
    label: "Account Bot",
    sublabel: "in sandbox computer",
    category: "Isolated Sandbox",
    detail: "Works in the computer the bots share, isolated from yours, with the tools, model and memory you gave it.",
  },
  gate: {
    id: "gate",
    label: "Approval gate",
    sublabel: "Allow · Deny",
    category: "Safety Policy",
    detail: "Pauses before external actions. Allow once, for this turn, always for that bot, or deny. No answer in 30 minutes counts as a no.",
  },
  totum: {
    id: "totum",
    label: "Approve from",
    sublabel: "Totum app · soon",
    category: "Unified Control",
    detail: "On the roadmap: review drafts and approve from your phone. Today you approve in the Homun app.",
  },
  model: {
    id: "model",
    label: "Any model",
    sublabel: "Claude · Ollama",
    category: "Model Routing",
    detail: "Choose a cloud provider key, Ollama or LM Studio on your Mac or network, or Homun's built-in local model.",
  },
  engramma: {
    id: "engramma",
    label: "Engramma",
    sublabel: "shared memory",
    category: "Verifiable Memory",
    detail: "Recalls [[Acme]] annual-only contract terms with temporal validity and hash-chained logs.",
  },
  apps: {
    id: "apps",
    label: "Apps & MCP",
    sublabel: "Gmail · Notion",
    category: "Connected Tools",
    detail: "Reads context from connected Gmail, Notion, Slack, or your own local MCP servers.",
  },
  multi: {
    id: "multi",
    label: "Team Spaces",
    sublabel: "roles & handoffs",
    category: "Team Collaboration",
    detail: "On the roadmap: Team Spaces & Roles give every person and Homun the right context, responsibilities and permissions.",
  },
};

export interface AgentRole {
  id: "coordinator" | "inbox" | "scout" | "account";
  name: string;
  tag: string;
  description: string;
  capabilities: string[];
  activityTitle: string;
  events: Array<{
    time: string;
    actor: string;
    message: string;
    status: "Done" | "Needs OK" | "Engramma";
  }>;
}

export const AGENT_ROLES: AgentRole[] = [
  {
    id: "coordinator",
    name: "Chief of Staff",
    tag: "Orchestrator",
    description:
      "Breaks down requests, delegates to specialist bots, and summarizes what needs your decision.",
    capabilities: ["Team Handoffs", "Engramma Memory", "Activity Log"],
    activityTitle: "Activity · Chief of Staff",
    events: [
      { time: "09:01", actor: "Coordinator", message: "Asked Scout: a venue for Dec 12", status: "Done" },
      { time: "09:02", actor: "Coordinator", message: "Asked Account Mgr: check Acme renewal terms", status: "Done" },
      { time: "09:03", actor: "Coordinator", message: "Summary for you: 2 drafts ready, 1 needs OK", status: "Needs OK" },
    ],
  },
  {
    id: "inbox",
    name: "Inbox Manager",
    tag: "Email & Comms",
    description:
      "Sweeps threads, archives noise, and prepares reply drafts that only leave when you click Send.",
    capabilities: ["Gmail", "Slack", "Drafts Gate"],
    activityTitle: "Activity · Inbox Manager",
    events: [
      { time: "09:02", actor: "Inbox Mgr", message: "Read 41 threads in Gmail", status: "Done" },
      { time: "09:02", actor: "Inbox Mgr", message: "Archived 26 newsletters and receipts", status: "Done" },
      { time: "09:03", actor: "Inbox Mgr", message: "Draft awaiting your click: 20 invites", status: "Needs OK" },
    ],
  },
  {
    id: "scout",
    name: "Scout",
    tag: "Research & Browser",
    description:
      "Uses the bots' isolated computer and browser to research vendors, compare options, and cite sources.",
    capabilities: ["Isolated Browser", "Web Search", "Sandbox Files"],
    activityTitle: "Activity · Scout",
    events: [
      { time: "09:01", actor: "Scout", message: "Opened salanavigli.it in sandbox browser", status: "Done" },
      { time: "09:02", actor: "Scout", message: "Compared 4 venues + availability for Dec 12", status: "Done" },
      { time: "09:03", actor: "Scout", message: "Wants to send the booking request", status: "Needs OK" },
    ],
  },
  {
    id: "account",
    name: "Account Manager",
    tag: "Client Ops",
    description:
      "Checks contract history in Engramma before drafting renewals or pricing proposals.",
    capabilities: ["Engramma Graph", "Notion", "Approval Gate"],
    activityTitle: "Activity · Account Manager",
    events: [
      { time: "09:01", actor: "Account Mgr", message: "Took note: Acme only signs annual contracts", status: "Engramma" },
      { time: "09:02", actor: "Account Mgr", message: "Drafted 12-month renewal with 8% off", status: "Done" },
      { time: "09:03", actor: "Account Mgr", message: "Renewal draft ready for your review", status: "Needs OK" },
    ],
  },
];

export interface RoadmapTrack {
  id: ProductId;
  name: string;
  suggestUrl: string;
  milestones: Array<{
    stage: "Shipped" | "Building" | "Next" | "Vision";
    title: string;
    description: string;
  }>;
}

export const ROADMAP_TRACKS: RoadmapTrack[] = [
  {
    id: "homun",
    name: "Homun",
    suggestUrl: LINKS.homunIssue,
    milestones: [
      { stage: "Shipped", title: "Desktop Beta 0.3 & 0.2.1004", description: "Isolated bots’ computer, apps, local/cloud models, and approvals. On macOS with an Apple chip." },
      { stage: "Next", title: "Team Spaces, Mobile & Channels", description: "Team Spaces & Roles, Homun Mobile, and more channels to reach Homun." },
      { stage: "Vision", title: "Company Intelligence & Workflows", description: "Adaptive Company Intelligence, Voice & Meeting Capture, and a Developer Platform." },
    ],
  },
  {
    id: "engramma",
    name: "Engramma",
    suggestUrl: LINKS.engrammaIssue,
    milestones: [
      { stage: "Shipped", title: "Foundations & Sync (0.1–0.6)", description: "Hash-chained log, Granite R2 97M, PageRank graph, proposals/rollback, and E2EE device sync." },
      { stage: "Building", title: "Per-Tool Keys & Grants (0.7 beta)", description: "Scoped read/write keys, revocation from any device, public binaries, and Windows/Intel Mac builds." },
      { stage: "Next", title: "Documents, Local API & Passkeys", description: "PDF/Office/web ingestion, signed HTTP OpenAPI (0.7.1), passkey approvals (0.7.2), and Organizations." },
      { stage: "Vision", title: "Engramma Server & Cluster (0.8–0.9)", description: "Optional multi-space server with SSO, read audit, replicas, and object-storage backups." },
    ],
  },
  {
    id: "totum",
    name: "Totum",
    suggestUrl: LINKS.totumIssue,
    milestones: [
      { stage: "Shipped", title: "Rust Daemon (D1–D13, M1–M7)", description: "Per-account OS isolation, redb journal, authz, QR pairing, a pinned TLS 1.3 channel, and the Claude Code adapter." },
      { stage: "Building", title: "Flutter Mobile App", description: "Android/iOS Cover, Full & Flex UI connected over the pinned TLS channel." },
      { stage: "Next", title: "More Product Adapters", description: "Codex, Gemini CLI, Cursor, and Homun on the same hub model." },
      { stage: "Vision", title: "Direct + E2EE Relay", description: "Approve & reply to every agent anywhere—no Homun account." },
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  linkLabel: string;
  linkHref: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "approvals",
    question: "Can a bot act without asking?",
    answer:
      "Not by default. Before an action that changes something, a bot shows an approval card with what it wants to do and why: allow it once, for this turn, always for that bot, or deny it. If you do not answer in 30 minutes, it counts as a no. Messages to other people become drafts that leave when you press Send. You can switch to Approve for me, where a model checks each action against your request and asks you when in doubt, or to Full access.",
    linkLabel: "Approvals and safety",
    linkHref: docsHref("security"),
  },
  {
    id: "api-key",
    question: "Does it need an API key?",
    answer:
      "Only for a cloud model. Each bot uses the model you choose: a cloud provider with your API key, a model on your Mac or network (Ollama and LM Studio on your Mac are found automatically), or the built-in model, which runs inside Homun at no cost. The built-in model suits simple tasks. For real work, with several steps or precise numbers, use a cloud model.",
    linkLabel: "Models",
    linkHref: docsHref("models"),
  },
  {
    id: "data",
    question: "Where does my data stay?",
    answer:
      "Bots, chats, memory, routines and the Library live on your computer, and the app has no servers of its own. With the built-in model or one on your network, conversations stay on your machine. Web searches, the pages a bot opens and the apps it uses do go out to their services. You can save everything to a folder and open it on another Mac.",
    linkLabel: "Your data and architecture",
    linkHref: docsHref("architecture"),
  },
  {
    id: "systems",
    question: "Which systems does it run on?",
    answer:
      "Only macOS, on Macs with an Apple chip. The app is signed and notarized. There is no version for Intel Macs, Windows or Linux yet.",
    linkLabel: "Download",
    linkHref: docsHref("download"),
  },
  {
    id: "docker",
    question: "Does it need Docker?",
    answer:
      "Only where Apple container is not available: on macOS 26 or later with an Apple chip, the bots’ computer runs without Docker. Otherwise it needs Docker Desktop, installed and open.",
    linkLabel: "The bot’s computer",
    linkHref: docsHref("local-computer"),
  },
];
