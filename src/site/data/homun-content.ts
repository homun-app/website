import { docsHref } from "@/lib/docs-links";

export const LINKS = {
  releases: "https://github.com/homun-app/homun-releases/releases",
  repo: "https://github.com/homun-app/homun-core",
  coreIssue: "https://github.com/homun-app/homun-core/issues/new",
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
    detail: "Inbound client thread or Slack mention starts the run locally with zero cloud relay.",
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
    detail: "Runs inside an isolated container with scoped tools, local or cloud models, and shared memory.",
  },
  gate: {
    id: "gate",
    label: "Approval gate",
    sublabel: "Allow · Deny",
    category: "Safety Policy",
    detail: "Pauses before external actions—allow once, for this turn, always for that bot, or deny.",
  },
  totum: {
    id: "totum",
    label: "Approve from",
    sublabel: "Totum app",
    category: "Unified Control",
    detail: "Review the diff or draft and approve from desktop, phone, or foldable in one tap.",
  },
  model: {
    id: "model",
    label: "Any model",
    sublabel: "Claude · Ollama",
    category: "Model Routing",
    detail: "Choose a cloud provider key, network Ollama/LM Studio, or Homun's built-in local model.",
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
      { time: "09:03", actor: "Account Mgr", message: "Allowed for this turn · pushed to Totum", status: "Needs OK" },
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
      { stage: "Shipped", title: "Desktop Beta 0.3 & 0.2.1004", description: "Isolated bots’ computer, apps, local/cloud models, approvals, and Linux AppImage auto-update." },
      { stage: "Building", title: "Homun Flow", description: "Durable task, approval and audit foundations with visible process boards and review handoffs." },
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
      { stage: "Shipped", title: "Rust Daemon (D1–D10, M3)", description: "Per-account OS isolation, redb journal, authz, local CLI." },
      { stage: "Building", title: "QR Pairing & Claude Adapter", description: "Account-free PAKE/Noise E2EE + first real agent adapter." },
      { stage: "Next", title: "Flutter Mobile App", description: "Android/iOS Cover, Full & Flex UI for all your agents." },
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
      "Not by default. Before an action that changes something, a bot shows an approval card with what it wants to do and why: allow it once, for this turn, always for that bot, or deny it. Messages to other people become drafts that leave only when you press Send. You can switch to Automatic, where a model reviews each action and asks only when it clearly goes beyond your request, or to Never ask.",
    linkLabel: "Approvals and safety",
    linkHref: docsHref("security"),
  },
  {
    id: "api-key",
    question: "Does it need an API key?",
    answer:
      "Only for a cloud model. Each bot uses the model you choose: a cloud provider with your API key, a model on your network (Ollama and LM Studio are found automatically), or the built-in model, which runs inside Homun on your computer at no cost.",
    linkLabel: "Models",
    linkHref: docsHref("models"),
  },
  {
    id: "data",
    question: "Where does my data stay?",
    answer:
      "Bots, chats, memory, routines and the Library live on your computer, and the app has no servers of its own. With the built-in model or one on your network, conversations stay on your machine. Web searches, the pages a bot opens and the apps it uses do go out to their services.",
    linkLabel: "Your data and architecture",
    linkHref: docsHref("architecture"),
  },
  {
    id: "systems",
    question: "Which systems does it run on?",
    answer:
      "macOS first, on Apple Silicon: the download offers the 0.3 beta, signed and notarized. Intel Macs, Windows and Linux are on the way.",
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
