/**
 * The /engramma page, 1:1 with the Lovable route, split at its islands (see
 * src/pages/engramma.astro for which parts hydrate).
 */
import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, FileCheck2, GitBranch, Search, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { docsHref } from "@/lib/docs-links";
import { ENGRAMMA_STAGES, ENGRAMMA_TRUTH_RULES } from "@/data/engramma-content";
import { HeroFilm } from "@/components/homun/HeroFilm";
import { PageCta, ProductHero, SectionIntro } from "@/components/homun/ProductPage";
import { EngrammaEngineVisual } from "@/components/homun/EngrammaEngineStory";
import { ENGRAMMA_INSTALLS, engrammaSystem, EngrammaSystemSwitch, EngrammaWindowsNext, type EngrammaSystem } from "@/components/homun/EngrammaInstallButton";
import { copyText } from "../../scripts/clipboard.mjs";
import {
  ENGRAMMA_CONTROL,
  ENGRAMMA_GRAPH,
  ENGRAMMA_MEANING,
  ENGRAMMA_PLATFORMS_LINE,
  ENGRAMMA_RELEASE,
  ENGRAMMA_TIME,
} from "../../data/engramma.mjs";

// "Beta 0.7": the minor line of the release on offer.
const RELEASE_LINE = ENGRAMMA_RELEASE.version.split(".").slice(0, 2).join(".");
const [MEANING_HIT] = ENGRAMMA_MEANING.hits;
const GRAPH_TARGET = ENGRAMMA_GRAPH.via.match(/\(note ([0-9A-Z]{8})\)$/)?.[1];

const CAPABILITIES = [
  {
    icon: Search,
    eyebrow: "Meaning · optional local embeddings",
    title: "Semantic search with a local embedding model.",
    text: "After you download, activate and index with IBM Granite Embedding Multilingual R2, Engramma can match an English question against Italian notes. The model runs locally on your CPU via tract.",
    bullets: ["Granite R2 · 97M · 384 dims int8", "tract · pure Rust · optional download", "Cross-language semantic retrieval"],
    exampleLabel: "Query (EN) → Note (IT)",
    example: `“${ENGRAMMA_MEANING.question}” → ${MEANING_HIT.body} (cosine: ${MEANING_HIT.cosine} · no word in common)`,
  },
  {
    icon: GitBranch,
    eyebrow: "Graph",
    title: "Names connect what you told it.",
    text: "Every [[name]] becomes an entity. When a question mentions one, Personalized PageRank walks the graph and surfaces related notes that never mention your search words.",
    bullets: ["Entities and aliases", "Personalized PageRank", "Explainable graph paths"],
    exampleLabel: "Graph walk",
    example: `“${ENGRAMMA_GRAPH.query}” → [[${ENGRAMMA_GRAPH.nodes.start}]] → [[${ENGRAMMA_GRAPH.nodes.middle}]] → note: ${ENGRAMMA_GRAPH.nodes.target}${GRAPH_TARGET ? ` (${GRAPH_TARGET})` : ""}`,
  },
  {
    icon: FileCheck2,
    eyebrow: "Time",
    title: "Facts change. History stays.",
    text: "Notes carry valid_from and valid_to dates. A new fact supersedes the old one instead of overwriting it, so you can ask what was true on any date.",
    bullets: ["valid_from / valid_to", "Supersede, never overwrite", "--as-of time travel"],
    exampleLabel: "Time query",
    example: `engramma search "office" → ${ENGRAMMA_TIME.now.title} · --as-of 2026-08-01 → ${ENGRAMMA_TIME.old.title} [superseded]`,
  },
  {
    icon: ShieldCheck,
    eyebrow: "Control",
    title: "You decide what enters.",
    text: "Web content is born in quarantine. Assistant writes are signed proposals, unless you give one permission to write directly. Accept, reject, roll back, purge for real, or replay the full log with engramma verify.",
    bullets: ["Quarantine by default", "Proposals + bulk rollback", "Purge & replay verification"],
    exampleLabel: "Verification",
    example: `$ ${ENGRAMMA_CONTROL.verify.command} → ${ENGRAMMA_CONTROL.verify.result}`,
  },
] as const;

// Why a memory of its own: the scene everyone has lived, then the layers.
// The interface and the assistant change; what you know should not.
const LAYERS = [
  { place: "Where you talk", body: "A chat, an editor, your voice. You pick it, and you will pick another.", fate: "changes" },
  { place: "Who does the work", body: "Claude, Cursor, ChatGPT, Codex, or the one that comes out next month.", fate: "changes" },
  { place: "What you know", body: "Engramma, on your computer: one memory your assistants share, and you decide who reads it and what enters it.", fate: "stays" },
] as const;

/** Static: why the memory lives outside the assistants. */
export function EngrammaWhy() {
  return (
    <section className="border-t border-border bg-background py-24 sm:py-28" id="engramma-why">
      <div className="mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionIntro
            eyebrow="Why a memory of its own"
            title="Every assistant starts from zero."
            description="What you explain to one stays inside it. Open a new chat or switch tools, and you explain it all again."
          />
          <div aria-label="A conversation with an assistant that has forgotten" className="mt-8 space-y-3" role="img">
            <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-surface-1 px-4 py-3 text-sm text-foreground">As I told you yesterday, the client wants the quote by Friday.</p>
            <p className="max-w-[85%] rounded-2xl rounded-bl-md border border-border px-4 py-3 text-sm text-muted-foreground">I have no record of that conversation. Could you explain it again?</p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <h3 className="text-2xl font-semibold text-foreground">Your tools change. Your memory stays.</h3>
          <ol className="mt-6 space-y-4">
            {LAYERS.map((layer) => (
              <li className={`flex gap-5 rounded-2xl border p-5 ${layer.fate === "stays" ? "border-brand-engramma/50 bg-card" : "border-border"}`} key={layer.place}>
                <span className={`w-16 shrink-0 font-mono text-[11px] ${layer.fate === "stays" ? "text-brand-engramma" : "text-muted-foreground"}`}>{layer.fate}</span>
                <div>
                  <p className="font-semibold text-foreground">{layer.place}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{layer.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm leading-relaxed text-foreground">
            In practice: Claude asks <span className="font-mono text-[13px]">“Save this?”</span> and you say yes in the chat. The next morning Cursor already knows.
          </p>
        </div>
      </div>
    </section>
  );
}

const FILM_COPY = {
  label: "Film with music, forty-seven seconds. An illustrator explains the same rule about her quotes to a new assistant in spring, in summer and in autumn. Then she saves it once in Engramma and accepts the note. Her memory is on a small drive: she takes it with her and plugs it into another computer. In winter Claude and then ChatGPT write the rule in her quotes by themselves. It ends with the words: Your memory. Always yours.",
  play: "Play the film",
  pause: "Pause the film",
  unmute: "Turn on the music",
  mute: "Turn off the music",
};

/** Hydrated: the film, and the install button that is the hero's primary action. */
export function EngrammaHero() {
  return (
    <>
      <section aria-label="Engramma in a short film" className="hf-hero hf-engramma relative overflow-hidden" id="engramma-film">
        <div className="hf-frame"><HeroFilm base="/engramma/film" copy={FILM_COPY} glow tall /></div>
      </section>
      <ProductHero
        description="An open-source memory engine in Rust. Engramma searches readable notes by words, meaning, relationships and time on your computer. Claude, Codex, Cursor, ChatGPT and Homun can share the context you choose."
        eyebrow={`Beta ${RELEASE_LINE} · Local memory engine`}
        primaryHref={docsHref("engramma-install")}
        primaryLabel="Install Engramma"
        product="engramma"
        secondaryHref="#engramma-method"
        secondaryLabel="Inside Engramma"
        title={<>Engramma.<span className="block text-brand-engramma">Memory, with a method.</span></>}
      >
        <EngrammaEngineVisual />
      </ProductHero>
    </>
  );
}

export function EngrammaBody() {
  return (
    <>
      <section className="bg-background py-24 sm:py-28" id="engramma-method">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionIntro centered description="One file per memory space on your disk, with five stages that turn what an assistant learns into answers you can check." eyebrow="Inside Engramma" title="From a proposal to searchable memory." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ENGRAMMA_STAGES.map((stage) => (
              <article className="rounded-2xl border border-border bg-card p-5" key={stage.number}>
                <span className="font-mono text-xs text-brand-engramma">{stage.number} · {stage.title}</span>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground">{stage.heading}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{stage.text}</p>
                <p className="mt-5 border-t border-border pt-3 font-mono text-[10px] text-muted-foreground">{stage.meta}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-1/60 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionIntro description="Words, meaning, entities and time work together. Every answer can show its source and why it matched." eyebrow="Memory you can check" title="Built for answers you can trust." />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {CAPABILITIES.map((capability) => (
              <article className="panel-surface flex flex-col rounded-2xl p-6 sm:p-8" key={capability.title}>
                <capability.icon className="size-5 text-brand-engramma" />
                <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-brand-engramma">{capability.eyebrow}</p>
                <h3 className="mt-3 text-2xl font-semibold text-foreground">{capability.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{capability.text}</p>
                <ul className="mt-5 space-y-2 border-t border-border pt-4">{capability.bullets.map((bullet) => <li className="flex items-center gap-2 text-sm text-foreground" key={bullet}><Check className="size-3.5 text-brand-engramma" />{bullet}</li>)}</ul>
                <div className="mt-5 rounded-xl border border-border bg-surface-1 p-3.5 font-mono text-[11px] leading-relaxed text-foreground">
                  <span className="block text-[10px] uppercase tracking-wider text-brand-engramma">{capability.exampleLabel}</span>
                  <span className="mt-1 block">{capability.example}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-background py-24 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionIntro eyebrow="How truth is kept" title="Many tools write. One history decides." description="Engramma answers with explicit rules, not with whoever wrote last." /></div>
          <ol className="space-y-5 lg:col-span-7">
            {ENGRAMMA_TRUTH_RULES.map((rule, index) => (
              <li className="flex gap-4 border-b border-border pb-5" key={rule.title}>
                <span className="font-mono text-xs text-brand-engramma">0{index + 1}</span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-foreground">{rule.title}</h3>
                    <a className="inline-flex items-center gap-0.5 font-mono text-[11px] text-brand-engramma hover:underline" href={rule.sourceHref} rel="noreferrer" target="_blank">
                      {rule.sourceLabel} <ArrowUpRight className="size-3" />
                    </a>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{rule.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

/** Hydrated: the Copy button of the terminal. */
export function EngrammaInstallSection() {
  const [copied, setCopied] = useState(false);
  const [system, setSystem] = useState<EngrammaSystem>("unix");
  useEffect(() => setSystem(engrammaSystem()), []);
  const { command } = ENGRAMMA_INSTALLS[system];
  const copyInstall = async () => {
    if (await copyText(command)) {
      setCopied(true);
      toast.success("Install command copied");
      window.umami?.track("install_copy", { product: "engramma", where: "install_section" });
      window.setTimeout(() => setCopied(false), 1800);
    } else {
      toast.info(`Clipboard unavailable. Select the command and copy it: ${command}`);
    }
  };

  return (
    <section className="border-t border-border bg-background py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <SectionIntro eyebrow="Install" title="Start a memory in a minute." description={`Single Rust binary for ${ENGRAMMA_PLATFORMS_LINE}. `} />
        <div className="panel-surface overflow-hidden rounded-2xl">
          <div className="flex items-center justify-between border-b border-border px-5 py-3"><EngrammaSystemSwitch onChange={(next) => { setSystem(next); setCopied(false); }} system={system} /><Button onClick={copyInstall} size="sm" type="button" variant="ghost">{copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}{copied ? "Copied" : "Copy"}</Button></div>
          <code className="block overflow-x-auto bg-foreground p-5 font-mono text-sm leading-relaxed text-background">{command}</code>
          {system === "windows" && <p className="px-5 pt-5 text-sm text-foreground">In PowerShell, not as administrator. <EngrammaWindowsNext /></p>}
          <p className="p-5 text-xs leading-relaxed text-muted-foreground">
            A beta: {ENGRAMMA_RELEASE.version}. The Apple Silicon program is signed with Developer ID and notarized by Apple: Gatekeeper may need internet access on first launch. The Windows programs are signed too: SmartScreen may still warn about a new version.{" "}
            <a className="text-brand-engramma hover:underline" href={system === "windows" ? ENGRAMMA_RELEASE.windowsInstallerUrl : ENGRAMMA_RELEASE.installerUrl} rel="noreferrer" target="_blank">The installer</a> ·{" "}
            <a className="text-brand-engramma hover:underline" href={ENGRAMMA_RELEASE.releaseUrl} rel="noreferrer" target="_blank">Release notes</a>
          </p>
          <div className="space-y-2 border-t border-border p-5 text-sm leading-relaxed text-muted-foreground">
            <p className="font-semibold text-foreground">Already using Engramma?</p>
            <p>From 0.8: run <code className="font-mono text-foreground">engramma self update</code>. The first time you reach 0.8.0-beta.9, also run <code className="font-mono text-foreground">engramma connect</code> once and restart your assistants. After that, permission changes need no restart.</p>
            <p>From 0.7 or earlier: <a className="text-brand-engramma underline" href="/docs/engramma/install/#upgrading-a-v1-archive">read the upgrade guide</a> first.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Hydrated: its primary action is the Engramma install button. */
export function EngrammaCta() {
  return (
    <PageCta
      product="engramma"
      description="Open source, Apache 2.0, with no API key or GPU required. Start with one local memory space and connect the assistants you already use."
      primaryHref={docsHref("engramma-install")}
      primaryLabel="Start a memory in a minute"
      secondaryHref={docsHref("engramma")}
      secondaryLabel="Read the Engramma docs"
      title="One memory, every tool."
    />
  );
}
