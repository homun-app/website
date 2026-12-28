/**
 * The Engramma page's content, derived from src/data/engramma.mjs: the single source the
 * contract test checks against the released binary and its capture. A new Engramma release
 * changes VERSION there only.
 */
import {
  ENGRAMMA_CLIENTS as CLIENTS,
  ENGRAMMA_CONNECT as CONNECT,
  ENGRAMMA_DIFFERENT,
  ENGRAMMA_FAQ as FAQ,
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

// The answers carry HTML of our own (<code>, links): they are written in engramma.mjs only.
export const ENGRAMMA_FAQ = (FAQ as { question: string; answer: string }[]).map((item, index) => ({ id: `faq-${index + 1}`, ...item }));
