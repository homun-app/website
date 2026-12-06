import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, Check, CheckCheck, Clock3, Copy, Cpu, Download, FileText, GitBranch, HardDrive, Languages, Pause, Play, Search, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ENGRAMMA_EMBEDDING_MODEL, ENGRAMMA_ENGINE_STEPS, ENGRAMMA_EXAMPLE_NOTE, getEmbeddingExample, type EngineStepId } from "@/data/engramma-engine-demo";

const BRANCHES = [
  { name: "Words", detail: "BM25", icon: FileText, accent: "text-brand-homun" },
  { name: "Meaning", detail: "Local embeddings", icon: Languages, accent: "text-brand-engramma" },
  { name: "Relations", detail: "Entity graph", icon: GitBranch, accent: "text-brand-account" },
  { name: "Time", detail: "Fact validity", icon: Clock3, accent: "text-signal-amber" },
] as const;

function FlowLine({ horizontal = false }: { horizontal?: boolean }) {
  return (
    <svg aria-hidden="true" className={horizontal ? "engine-flow h-6 w-12 shrink-0 text-brand-engramma" : "engine-flow mx-auto h-8 w-6 text-brand-engramma"} viewBox={horizontal ? "0 0 48 24" : "0 0 24 32"}>
      <path className="engine-flow-track" d={horizontal ? "M0 12H48" : "M12 0V32"} fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path className="engine-flow-packet" d={horizontal ? "M0 12H48" : "M12 0V32"} fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

export function EngrammaEngineVisual() {
  const [paused, setPaused] = useState(false);
  return (
    <figure className="engine-visual overflow-hidden rounded-lg border border-border bg-card" data-motion={paused ? "paused" : "playing"}>
      <figcaption className="flex items-center justify-between gap-3 border-b border-border bg-surface-1 px-5 py-3">
        <span className="flex items-center gap-2 font-mono text-xs text-foreground"><Cpu className="size-4 text-brand-engramma" /> Inside the memory engine</span>
        <Button aria-label={paused ? "Play engine animation" : "Pause engine animation"} title={paused ? "Play animation" : "Pause animation"} size="icon" variant="ghost" className="size-7" onClick={() => setPaused(!paused)}>
          {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
        </Button>
      </figcaption>
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-foreground">Your notes + a question</span>
          <span className="font-mono text-[10px] text-muted-foreground">on your computer</span>
        </div>
        <FlowLine />
        <div className="grid grid-cols-2 gap-3">
          {BRANCHES.map((branch, index) => (
            <div className={`engine-branch engine-branch-${index} flex items-center gap-3 rounded-md border border-border bg-surface-1 p-3`} key={branch.name}>
              <branch.icon className={`size-5 shrink-0 ${branch.accent}`} />
              <div className="min-w-0"><p className="text-sm font-semibold text-foreground">{branch.name}</p><p className="mt-0.5 text-[10px] text-muted-foreground">{branch.detail}</p></div>
            </div>
          ))}
        </div>
        <FlowLine />
        <div className="flex items-center justify-between border-y border-border py-3">
          <span className="font-mono text-xs font-medium text-brand-engramma">Engramma · fused retrieval</span>
          <span className="font-mono text-[10px] text-muted-foreground">Rust / SQLite</span>
        </div>
        <FlowLine />
        <div className="engine-result flex items-start gap-3">
          <CheckCheck className="mt-0.5 size-5 shrink-0 text-brand-homun" />
          <div><p className="text-sm font-semibold text-foreground">Context, with its reasons.</p><p className="mt-1 text-xs leading-relaxed text-muted-foreground">Readable notes · source · match explanation · validity</p></div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border px-5 py-3 font-mono text-[10px] text-muted-foreground">
        <span className="flex items-center gap-1.5"><HardDrive className="size-3" /> Local memory</span><span className="flex items-center gap-1.5"><ShieldCheck className="size-3" /> Replayable log</span>
      </div>
    </figure>
  );
}

function ModelDownloadDiagram() {
  return (
    <div className="flex h-full flex-col justify-center gap-5 px-5 py-7 sm:px-10">
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-3"><Download className="mt-1 size-6 text-brand-engramma" /><div><p className="text-lg font-semibold text-foreground">{ENGRAMMA_EMBEDDING_MODEL.name}</p><p className="mt-1 font-mono text-xs text-muted-foreground">{ENGRAMMA_EMBEDDING_MODEL.parameters} · multilingual · Apache 2.0</p></div></div>
        <span className="shrink-0 font-mono text-xs text-brand-engramma">{ENGRAMMA_EMBEDDING_MODEL.downloadMb} MB</span>
      </div>
      <div className="overflow-hidden rounded-sm bg-surface-3"><div className="engine-download-progress h-1.5 bg-brand-engramma" /></div>
      <div className="flex items-center justify-between gap-3 font-mono text-[10px] text-muted-foreground"><span>huggingface.co → your computer</span><span className="flex items-center gap-1 text-brand-homun"><ShieldCheck className="size-3.5" /> SHA-256 checked</span></div>
      <FlowLine />
      <div className="flex items-center gap-4 border-y border-border py-5"><HardDrive className="size-8 shrink-0 text-brand-engramma" /><div className="min-w-0"><p className="text-sm font-semibold text-foreground">Weights stored locally</p><p className="mt-2 break-all font-mono text-[11px] text-muted-foreground">~/.cache/engramma/models</p></div></div>
      <p className="flex items-center gap-2 text-xs text-muted-foreground"><Check className="size-4 shrink-0 text-brand-homun" /> After setup, embedding needs no network.</p>
    </div>
  );
}

function VectorGrid() {
  return <div aria-hidden="true" className="engine-vector-grid grid grid-cols-12 gap-1.5">{Array.from({ length: 48 }, (_, index) => <span className={`engine-vector-cell engine-vector-tone-${index % 4} aspect-square rounded-sm`} key={index} />)}</div>;
}

function NoteIndexDiagram() {
  return (
    <div className="flex h-full flex-col justify-center px-5 py-7 sm:px-10">
      <div className="border-l-2 border-brand-homun pl-4"><p className="flex items-center gap-2 font-mono text-[10px] text-brand-homun"><FileText className="size-3.5" /> READABLE MARKDOWN</p><p className="mt-3 text-sm leading-relaxed text-foreground">{ENGRAMMA_EXAMPLE_NOTE.body}</p></div>
      <FlowLine />
      <div className="flex items-center justify-center gap-2 font-mono text-xs text-brand-engramma"><Cpu className="size-4" /> Granite R2 · tract · your CPU</div>
      <FlowLine />
      <VectorGrid />
      <div className="mt-4 flex items-center justify-between font-mono text-[10px]"><span className="text-brand-engramma">{ENGRAMMA_EMBEDDING_MODEL.dimensions} dimensions per vector</span><span className="text-muted-foreground">meaning index</span></div>
      <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">Vectors are the search index. Your original note, its source and its dates stay in the memory.</p>
    </div>
  );
}

function MeaningSearchDiagram() {
  const [modelReady, setModelReady] = useState(true);
  const example = getEmbeddingExample(modelReady);
  return (
    <div className="flex h-full flex-col justify-center px-5 py-7 sm:px-10">
      <div className="flex items-center gap-2 border-b border-border pb-4"><Search className="size-4 text-brand-engramma" /><span className="font-mono text-sm text-foreground">“moved house”</span><span className="ml-auto font-mono text-[10px] text-muted-foreground">QUERY · EN</span></div>
      <div className="mt-5 grid grid-cols-2 gap-1 rounded-md border border-border p-1" role="group" aria-label="Semantic search comparison">
        <Button className="h-auto min-h-9 whitespace-normal text-xs" variant={modelReady ? "ghost" : "surface"} aria-pressed={!modelReady} onClick={() => setModelReady(false)}>Without the model</Button>
        <Button className="h-auto min-h-9 whitespace-normal text-xs" variant={modelReady ? "engramma" : "ghost"} aria-pressed={modelReady} onClick={() => setModelReady(true)}>With Granite</Button>
      </div>
      <div className="mt-5 min-h-[178px]" aria-live="polite">
        {example.found && example.note ? <div className="engine-scene-enter border-l-2 border-brand-engramma pl-4">
          <p className="font-mono text-[10px] text-brand-engramma">FOUND BY MEANING · NOTE IN ITALIAN</p>
          <p className="mt-3 text-base font-semibold text-foreground">{example.note.title}</p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{example.note.body}</p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-[10px] text-muted-foreground"><span>source: {example.note.source}</span><span>valid from: {example.note.validFrom}</span></div>
        </div> : <div className="engine-scene-enter border-l-2 border-border-strong pl-4"><p className="text-base font-semibold text-foreground">No match for this example.</p><p className="mt-3 text-sm leading-relaxed text-muted-foreground">The question and note share no words or named entities. Word search, graph and time still work; semantic matching is not active.</p></div>}
      </div>
      <p className="mt-3 border-t border-border pt-4 font-mono text-[10px] text-muted-foreground">Illustrative result · not a live search</p>
    </div>
  );
}

export function EngrammaEmbeddingStory() {
  const [stepId, setStepId] = useState<EngineStepId>("download");
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const step = ENGRAMMA_ENGINE_STEPS.find((item) => item.id === stepId) ?? ENGRAMMA_ENGINE_STEPS[0];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) setPlaying(false);
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), { threshold: 0.25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible || reducedMotion) return;
    const timer = window.setInterval(() => {
      setStepId((current) => {
        const index = ENGRAMMA_ENGINE_STEPS.findIndex((item) => item.id === current);
        return ENGRAMMA_ENGINE_STEPS[(index + 1) % ENGRAMMA_ENGINE_STEPS.length]?.id ?? "download";
      });
    }, 9000);
    return () => window.clearInterval(timer);
  }, [playing, visible, reducedMotion, stepId]);

  async function copyCommands() {
    try {
      await navigator.clipboard.writeText(ENGRAMMA_EMBEDDING_MODEL.commands.join("\n"));
      setCopied(true);
    } catch {
      toast.info("Clipboard unavailable. Select the commands below to copy them.");
    }
  }

  function selectStep(id: EngineStepId) {
    setStepId(id);
    setPlaying(false);
  }

  return (
    <section ref={sectionRef} id="engramma-embedding" className="border-t border-border bg-surface-1/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl"><p className="font-mono text-xs uppercase text-brand-engramma">The local embedding engine</p><h2 className="mt-3 text-3xl font-semibold text-foreground sm:text-5xl">Download the model.<br />Keep the meaning local.</h2><p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">Granite does not chat or generate answers. It turns notes and questions into vectors so Engramma can find meaning, across languages, on your own computer.</p></div>
        <div className="mt-10 flex items-end gap-3 border-b border-border">
          <div className="grid flex-1 grid-cols-3 gap-1 sm:gap-5" role="tablist" aria-label="Embedding engine stages" onKeyDown={(event) => {
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
            event.preventDefault();
            const current = ENGRAMMA_ENGINE_STEPS.findIndex((item) => item.id === stepId);
            const next = event.key === "Home" ? 0 : event.key === "End" ? 2 : (current + (event.key === "ArrowRight" ? 1 : 2)) % 3;
            const item = ENGRAMMA_ENGINE_STEPS[next];
            if (!item) return;
            selectStep(item.id);
            document.getElementById(`engine-tab-${item.id}`)?.focus();
          }}>
            {ENGRAMMA_ENGINE_STEPS.map((item, index) => <Button key={item.id} id={`engine-tab-${item.id}`} role="tab" tabIndex={stepId === item.id ? 0 : -1} aria-selected={stepId === item.id} aria-controls="engine-story-panel" variant="ghost" className={`relative h-auto min-h-16 justify-start rounded-none px-1 py-4 text-left text-xs sm:text-sm ${stepId === item.id ? "text-brand-engramma" : "text-muted-foreground"}`} onClick={() => selectStep(item.id)}>
              <span aria-hidden="true" className="hidden font-mono text-[10px] sm:inline">0{index + 1}</span><span className="whitespace-normal">{item.label}</span>
              {stepId === item.id && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-engramma" />}
            </Button>)}
          </div>
          <Button className="mb-3 size-8 shrink-0" aria-label={playing ? "Pause model walkthrough" : "Play model walkthrough"} title={playing ? "Pause walkthrough" : "Play walkthrough"} size="icon" variant="ghost" disabled={reducedMotion} onClick={() => setPlaying(!playing)}>{playing ? <Pause className="size-4" /> : <Play className="size-4" />}</Button>
        </div>
        <div className="grid gap-8 pt-8 lg:grid-cols-2 lg:gap-16" id="engine-story-panel" role="tabpanel" aria-labelledby={`engine-tab-${stepId}`} data-motion={playing && visible && !reducedMotion ? "playing" : "paused"}>
          <div className="flex flex-col justify-center py-3 lg:py-8">
            <div className="engine-scene-enter" key={stepId}><p className="font-mono text-xs text-brand-engramma">0{ENGRAMMA_ENGINE_STEPS.findIndex((item) => item.id === stepId) + 1} / 03</p><h3 className="mt-4 max-w-md text-2xl font-semibold leading-tight text-foreground sm:text-3xl">{step.title}</h3><p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">{step.description}</p><pre className="mt-6 whitespace-pre-wrap break-all border-l-2 border-brand-engramma bg-card py-4 pl-4 pr-3 font-mono text-[11px] leading-loose text-foreground"><code>{step.command}</code></pre></div>
            <div className="mt-7 flex flex-wrap items-center gap-3"><Button variant="surface" size="sm" onClick={copyCommands} aria-label="Copy model setup commands">{copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}{copied ? "Copied" : "Copy model setup"}</Button><a className="inline-flex items-center gap-1 text-xs font-medium text-brand-engramma hover:underline" href="/docs/engramma/how-it-works/#meaning-granite-r2-inside-the-process">Model details <ArrowRight className="size-3" /></a></div>
          </div>
          <figure className="overflow-hidden rounded-lg border border-border bg-card"><figcaption className="flex items-center justify-between gap-3 border-b border-border bg-surface-1 px-5 py-3 font-mono text-[10px] text-muted-foreground"><span>MODEL → MEMORY → CONTEXT</span><span>ILLUSTRATION</span></figcaption><div className="engine-scene-enter min-h-[380px] sm:min-h-[400px]" key={stepId}>{stepId === "download" ? <ModelDownloadDiagram /> : stepId === "index" ? <NoteIndexDiagram /> : <MeaningSearchDiagram />}</div></figure>
        </div>
        <div className="mt-12 grid gap-5 border-t border-border pt-7 sm:grid-cols-3">
          <p className="text-xs leading-relaxed text-muted-foreground"><Cpu className="mb-2 size-4 text-brand-engramma" /><strong className="text-foreground">No GPU or API key.</strong> The downloaded model runs on your CPU in pure Rust.</p>
          <p className="text-xs leading-relaxed text-muted-foreground"><ArrowDown className="mb-2 size-4 text-brand-engramma" /><strong className="text-foreground">Optional, not automatic.</strong> Without a model, word search, the graph and time still work.</p>
          <p className="text-xs leading-relaxed text-muted-foreground"><ShieldCheck className="mb-2 size-4 text-brand-homun" /><strong className="text-foreground">Local embedding.</strong> A cloud assistant can still receive the context you authorize it to read.</p>
        </div>
      </div>
    </section>
  );
}
