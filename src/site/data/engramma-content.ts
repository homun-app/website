/**
 * The Engramma page's content, derived from src/data/engramma.mjs: the single source the
 * contract test checks against the released binary and its capture. A new Engramma release
 * changes VERSION there only. The FAQ is the Lovable copy.
 */
import {
  ENGRAMMA_CLIENTS as CLIENTS,
  ENGRAMMA_CONNECT as CONNECT,
  ENGRAMMA_DIFFERENT,
  ENGRAMMA_NUMBERS,
  ENGRAMMA_PIPELINE,
  ENGRAMMA_ROADMAP,
  ENGRAMMA_RULES,
} from "../../data/engramma.mjs";

type Source = { label: string; url: string };

export const ENGRAMMA_STAGES = (ENGRAMMA_PIPELINE as { name: string; title: string; body: string; items: string[] }[]).map((stage, index) => ({
  number: String(index + 1).padStart(2, "0"),
  title: stage.name,
  heading: stage.title,
  text: stage.body,
  meta: stage.items.join(" · "),
}));

export const ENGRAMMA_TRUTH_RULES = (ENGRAMMA_RULES as { title: string; body: string; source: Source }[]).map((rule) => ({
  title: rule.title,
  text: rule.body,
  sourceLabel: rule.source.label,
  sourceHref: rule.source.url,
}));

export const ENGRAMMA_METRICS = (ENGRAMMA_NUMBERS as { value: string; label: string; source: Source }[]).map((figure) => ({
  value: figure.value,
  label: figure.label.charAt(0).toUpperCase() + figure.label.slice(1),
  sourceLabel: figure.source.label,
  sourceHref: figure.source.url,
}));

export const ENGRAMMA_COMPARISON = (ENGRAMMA_DIFFERENT as { topic: string; usual: string; engramma: string }[]).map((row) => ({
  dimension: row.topic,
  usual: row.usual,
  engramma: row.engramma,
}));

export interface EngrammaClientConfig {
  id: string;
  name: string;
  tested?: boolean;
  local: boolean;
  transport: string;
  target: string;
  /** `$ engramma connect --client <id>` for a local client; none for a remote one. */
  connect?: string;
  /** The configuration by hand: the client's own command, or its file. */
  code: string;
  note: string;
}

export const ENGRAMMA_CLIENTS: EngrammaClientConfig[] = (
  CLIENTS as { id: string; name: string; kind: "local" | "remote"; tested: boolean; file: string; lang: string; code: string; connect?: string; note?: string }[]
).map((client) => ({
  id: client.id,
  name: client.name,
  tested: client.tested,
  local: client.kind === "local",
  transport: client.kind === "local" ? "local, over stdio" : "remote, over HTTPS",
  target: client.file,
  connect: client.connect ? `$ ${client.connect}` : undefined,
  code: client.lang === "sh" ? `$ ${client.code}` : client.code,
  note: client.note ?? "",
}));

/** The one command for every assistant, and its run as the capture holds it. */
export const ENGRAMMA_CONNECT_RUN = CONNECT as { command: string; shown: string; lines: string[]; note: string; clients: string[] };

export interface EngrammaRoadmapGroup {
  heading: string;
  tone: "shipped" | "now" | "next";
  items: Array<{ version: string; title: string; description: string; href?: string }>;
}

type Era = { label: string; releases: { version: string; title: string; body: string; href?: string }[] };
const group = (era: Era, tone: EngrammaRoadmapGroup["tone"]): EngrammaRoadmapGroup => ({
  heading: era.label,
  tone,
  items: era.releases.map(({ version, title, body, href }) => ({ version, title, description: body, href })),
});
const roadmap = ENGRAMMA_ROADMAP as { shipped: Era[]; now: Era; next: Era; vision: { title: string; body: string }[] };

export const ENGRAMMA_ROADMAP_GROUPS: EngrammaRoadmapGroup[] = [
  ...roadmap.shipped.map((era) => group(era, "shipped")),
  group(roadmap.now, "now"),
  group(roadmap.next, "next"),
];

export const ENGRAMMA_HORIZONS = roadmap.vision.map(({ title, body }) => ({ title, text: body }));

export const ENGRAMMA_FAQ = [
  { id: "rag", question: "Does it replace a RAG stack?", answer: "For your notes and conversations, yes: it embeds and searches them by words, meaning and graph in one file, with no vector database and no embedding API, and explains why each result matched. Point it at a Markdown folder or Obsidian vault with engramma import. PDF, Office files and web pages are on the roadmap." },
  { id: "multi-tool", question: "Can several tools use the same memory at once?", answer: "Yes. Each connects with its own name; reads are shared, writes are proposals signed by that tool and handled by the memory space’s policy. Reads are not written to the log: only changes are signed." },
  { id: "gpu", question: "Does it need an API key or a GPU?", answer: "No. The IBM Granite Embedding Multilingual R2 model runs on the CPU inside the engine in pure Rust. A remote embedding endpoint is optional." },
  { id: "data", question: "Where is my data?", answer: "In one plain SQLite file per memory space on your disk. Sync between your devices is end-to-end encrypted; a relay can forward it but never read it." },
  { id: "homun", question: "How does it relate to Homun?", answer: "Engramma is Homun’s memory engine. The same engine ships standalone as a command line and an MCP server for any assistant." },
  { id: "updates", question: "Will my memory survive updates?", answer: "Yes: every later version opens memory written by this one. The compatibility promise and its verification tests live in the repository." },
] as const;
