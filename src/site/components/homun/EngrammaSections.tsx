import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { docsHref } from "@/lib/docs-links";
import {
  ENGRAMMA_CLIENTS,
  ENGRAMMA_CONNECT_RUN,
  ENGRAMMA_COMPARISON,
  ENGRAMMA_FAQ,
  ENGRAMMA_HORIZONS,
  ENGRAMMA_METRICS,
} from "@/data/engramma-content";
import { SectionIntro } from "./ProductPage";

export function EngrammaMetricsAndComparison() {
  return (
    <>
      <section className="border-t border-border bg-surface-1/60 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionIntro
            description="Every claim links straight to the design document, source file, or CI run in the Engramma repository."
            eyebrow="Measured in the open"
            title="The numbers, and where each one comes from."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ENGRAMMA_METRICS.map((metric) => (
              <article className="panel-surface flex flex-col rounded-2xl p-5" key={metric.sourceLabel}>
                <p className="font-display text-4xl font-semibold tracking-tight text-brand-engramma">{metric.value}</p>
                <p className="mt-3 flex-1 text-xs leading-relaxed text-muted-foreground">{metric.label}</p>
                <a className="mt-4 inline-flex items-center gap-1 border-t border-border pt-3 font-mono text-[11px] text-foreground hover:text-brand-engramma" href={metric.sourceHref} rel="noreferrer" target="_blank">
                  {metric.sourceLabel} <ArrowUpRight className="size-3" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-background py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionIntro
            description="Most memory layers are a store the assistant writes into and you have to trust. Engramma is built the other way round."
            eyebrow="Why Engramma"
            title="Memory you can check."
          />
          <div className="panel-surface mt-12 overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-border bg-surface-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-3.5 font-medium">Dimension</th>
                  <th className="px-5 py-3.5 font-medium">Usual assistant memory</th>
                  <th className="px-5 py-3.5 font-medium text-brand-engramma">Engramma</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {ENGRAMMA_COMPARISON.map((row) => (
                  <tr key={row.dimension}>
                    <th className="px-5 py-4 font-semibold text-foreground">{row.dimension}</th>
                    <td className="px-5 py-4 text-muted-foreground">{row.usual}</td>
                    <td className="px-5 py-4 font-medium text-foreground">{row.engramma}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}

export function EngrammaConnectSection() {
  const [activeId, setActiveId] = useState(ENGRAMMA_CLIENTS[0]?.id ?? "claude-code");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const active = ENGRAMMA_CLIENTS.find((c) => c.id === activeId) ?? ENGRAMMA_CLIENTS[0];
  const run = ENGRAMMA_CONNECT_RUN;

  const copySnippet = async (id: string, text: string) => {
    const bare = text.replace(/^\$ /, "");
    try {
      await navigator.clipboard.writeText(bare);
      setCopiedId(id);
      toast.success("Copied to clipboard");
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      toast.info(bare);
    }
  };

  const CopyButton = ({ id, text }: { id: string; text: string }) => (
    <Button onClick={() => copySnippet(id, text)} size="sm" type="button" variant="ghost">
      {copiedId === id ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      {copiedId === id ? "Copied" : "Copy"}
    </Button>
  );

  if (!active) return null;

  return (
    <section className="border-t border-border bg-surface-1/60 py-24 sm:py-28" id="engramma-connect">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionIntro
          description="engramma connect finds the assistants on your computer and asks which to connect. Each assistant gets its own identity and reads the memory you expose. Enable proposals in your memory policy to let assistants suggest notes for approval."
          eyebrow="Connect"
          title="One command for every assistant."
        />

        <div className="panel-surface mt-10 overflow-hidden rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="font-semibold text-foreground">All at once</span>
              <span className="text-muted-foreground">· Terminal ·</span>
              <span className="text-brand-engramma">{run.command}</span>
            </div>
            <CopyButton id="connect-all" text={run.command} />
          </div>
          <pre className="overflow-x-auto bg-foreground p-5 font-mono text-xs leading-relaxed text-background sm:text-sm" data-connect-run>
            <code>{[`$ ${run.shown}`, ...run.lines].join("\n")}</code>
          </pre>
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-xs leading-relaxed text-muted-foreground">
            <p className="max-w-3xl">{run.note}</p>
            <a className="inline-flex items-center gap-1 font-mono text-brand-engramma hover:underline" href={docsHref("engramma-connect")}>
              Connect guide <ArrowRight className="size-3" />
            </a>
          </div>
        </div>

        <h3 className="mt-14 text-lg font-semibold text-foreground">One assistant at a time</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Name the client, or write its configuration yourself. ChatGPT and claude.ai reach remote servers only: they connect through an HTTPS tunnel you choose.
        </p>

        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Supported AI assistants">
          {ENGRAMMA_CLIENTS.map((client) => {
            const selected = client.id === active.id;
            return (
              <button
                aria-selected={selected}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                  selected
                    ? "border-brand-engramma bg-brand-engramma text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-brand-engramma/40"
                }`}
                key={client.id}
                onClick={() => setActiveId(client.id)}
                role="tab"
                type="button"
              >
                <span>{client.name}</span>
                {client.tested && (
                  <span className={`font-mono text-[10px] ${selected ? "opacity-85" : "text-brand-homun"}`}>tested</span>
                )}
              </button>
            );
          })}
        </div>

        <div className="panel-surface mt-5 overflow-hidden rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="font-semibold text-foreground">{active.name}</span>
              <span className="text-muted-foreground">· {active.transport} ·</span>
              <span className="text-brand-engramma">{active.connect ? "Terminal" : active.target}</span>
            </div>
            <CopyButton id={active.id} text={active.connect ?? active.code} />
          </div>
          <pre className="overflow-x-auto bg-foreground p-5 font-mono text-xs leading-relaxed text-background sm:text-sm">
            <code>{active.connect ?? active.code}</code>
          </pre>
          {active.connect && (
            <details className="group border-t border-border px-5 py-3.5" key={active.id}>
              <summary className="cursor-pointer select-none font-mono text-xs text-muted-foreground hover:text-foreground">
                Configure by hand · <span className="text-brand-engramma">{active.target}</span>
              </summary>
              <div className="mt-3 flex items-start justify-between gap-3">
                <pre className="flex-1 overflow-x-auto rounded-lg bg-foreground p-4 font-mono text-xs leading-relaxed text-background">
                  <code>{active.code}</code>
                </pre>
                <CopyButton id={`${active.id}-by-hand`} text={active.code} />
              </div>
            </details>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-4 text-xs leading-relaxed text-muted-foreground">
            <p className="max-w-3xl">{active.note}</p>
            <a className="inline-flex items-center gap-1 font-mono text-brand-engramma hover:underline" href={docsHref("engramma-install")}>
              Install guide <ArrowRight className="size-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EngrammaHorizons() {
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-3">
      {ENGRAMMA_HORIZONS.map((horizon, index) => (
        <div className="rounded-2xl border border-border bg-surface-1 p-5" key={horizon.title}>
          <span className="font-mono text-[11px] text-brand-engramma">0{index + 1}</span>
          <h3 className="mt-2 text-lg font-semibold text-foreground">{horizon.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{horizon.text}</p>
        </div>
      ))}
    </div>
  );
}

export function EngrammaRoadmapAndFaq() {
  return (
    <>
      <section className="border-t border-border bg-surface-1/60 py-24 sm:py-28" id="engramma-faq">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-engramma">Questions</p>
            <h2 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl">Asked before you install.</h2>
          </div>
          <div className="lg:col-span-8">
            <Accordion className="divide-y divide-border border-y border-border" collapsible type="single">
              {ENGRAMMA_FAQ.map((item) => (
                <AccordionItem className="border-none" key={item.id} value={item.id}>
                  <AccordionTrigger className="py-5 text-left text-base font-semibold text-foreground hover:text-brand-engramma hover:no-underline sm:text-lg">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
}
