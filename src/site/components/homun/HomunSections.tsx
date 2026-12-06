import { ArrowRight, ArrowUpRight, Check, Cpu, HardDrive, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { docsHref } from "@/lib/docs-links";
import { isExternalHref } from "@/lib/utils";
import {
  HOMUN_LOCAL_DATA,
  HOMUN_MODEL_ASSIGNMENTS,
  HOMUN_OUTBOUND_DATA,
  HOMUN_PROVIDERS,
  type HomunRoadmapGroup,
} from "@/data/homun-product-content";
import { SectionIntro } from "./ProductPage";
import { HorizontalRoadmap } from "./HorizontalRoadmap";

const STAGE_COLOR = {
  Shipped: "text-brand-homun",
  Now: "text-primary",
  Next: "text-brand-engramma",
  Later: "text-muted-foreground",
} as const;

export function HomunModelsSection() {
  return (
    <section className="border-t border-border bg-background py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionIntro
            description="Use Anthropic, OpenAI, Mistral, DeepSeek or anything on OpenRouter. Or run models on your own computer—built-in Qwen3.5 4B, Ollama, or LM Studio—and pick a different model for each bot."
            eyebrow="Any model"
            title="Your choice of model. Even fully local."
          />
          <div className="mt-6 flex flex-wrap gap-2">
            {HOMUN_PROVIDERS.map((provider) => (
              <span className="rounded-full border border-border bg-surface-1 px-3 py-1 font-mono text-[11px] text-muted-foreground" key={provider}>
                {provider}
              </span>
            ))}
          </div>
          <Button asChild className="mt-6" size="sm" variant="surface">
            <a href={docsHref("models")}>
              Models guide <ArrowRight className="size-3.5" />
            </a>
          </Button>
        </div>

        <div className="panel-surface rounded-2xl p-6 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-foreground">
              <Cpu className="size-4 text-brand-homun" /> One model per bot
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Keychain-sealed keys</span>
          </div>
          <div className="mt-4 space-y-3">
            {HOMUN_MODEL_ASSIGNMENTS.map((row) => (
              <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface-1 px-4 py-3" key={row.bot}>
                <div>
                  <p className="text-sm font-semibold text-foreground">{row.bot}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{row.engine}</p>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase ${row.locality === "local" ? "bg-brand-homun/12 text-brand-homun" : "bg-surface-2 text-muted-foreground"}`}>
                  {row.locality}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomunDataSection() {
  return (
    <section className="border-t border-border bg-surface-1/60 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionIntro
          description="Homun, the bots’ computer, the Library and Engramma memory live on your machine. Homun has no servers of its own: what leaves goes only to the services doing the work."
          eyebrow="Where your data stays"
          title="On your computer. This is everything that leaves."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="panel-surface rounded-2xl p-6 sm:p-7">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-brand-homun">
              <HardDrive className="size-4" /> Stays on your computer
            </p>
            <ul className="mt-5 space-y-4">
              {HOMUN_LOCAL_DATA.map((item) => (
                <li className="flex gap-3 border-b border-border pb-4 last:border-b-0 last:pb-0" key={item.title}>
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-homun" />
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-border bg-card p-6 sm:p-7">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <ShieldCheck className="size-4 text-primary" /> What leaves, and why
            </p>
            <ul className="mt-5 space-y-3.5">
              {HOMUN_OUTBOUND_DATA.map((item) => (
                <li className="border-b border-border pb-3.5 last:border-b-0 last:pb-0" key={item.title}>
                  <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.detail}</p>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
              <span>No telemetry, no analytics, no crash reports in the desktop app.</span>
              <a className="inline-flex items-center gap-1 font-mono text-primary hover:underline" href={docsHref("architecture")}>
                Architecture guide <ArrowRight className="size-3" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/**
 * The columns come from the release and roadmap snapshots (src/lib/homun-roadmap-groups.mjs),
 * passed by the page at build time.
 */
export function HomunRoadmapSection({ groups, progress }: { groups: HomunRoadmapGroup[]; progress: { done: number; total: number } }) {
  return (
    <section className="border-t border-border bg-background py-24 sm:py-28" id="homun-roadmap">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            description="What shipped in Homun 0.2 and the 0.3 beta, what is being built now with Homun Flow, and where the desktop workspace is heading next."
            eyebrow="Homun releases & roadmap"
            title="Where Homun is going."
          />
          <Button asChild size="sm" variant="surface">
            <a href="/roadmap/">Ecosystem roadmap <ArrowRight className="size-3.5" /></a>
          </Button>
        </div>

        <HorizontalRoadmap label="Homun">
          {groups.map((group) => (
            <article className="panel-surface rounded-2xl p-6" data-era={group.stage.toLowerCase()} key={group.stage}>
              <div className="flex items-center justify-between gap-2">
                <span className={`font-mono text-xs font-medium uppercase tracking-[0.14em] ${STAGE_COLOR[group.stage]}`}>
                  {group.stage}
                </span>
                {/* Never "0 of N": until a milestone is done the work reads as in progress. */}
                {group.stage === "Now" && progress.total > 0 && (
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {progress.done === 0 ? "In progress" : `${progress.done} of ${progress.total} milestones`}
                  </span>
                )}
              </div>
              <ul className="mt-5 space-y-4">
                {group.items.map((item) => (
                  <li className="border-b border-border pb-4 last:border-b-0 last:pb-0" key={item.title}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-primary">{item.tag}</span>
                      {item.href && (
                        <a
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-foreground"
                          href={item.href}
                          rel={isExternalHref(item.href) ? "noreferrer" : undefined}
                          target={isExternalHref(item.href) ? "_blank" : undefined}
                        >
                          Details <ArrowUpRight className="size-3" />
                        </a>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </li>
                ))}
              </ul>
              {group.stage === "Now" && (
                <div className="mt-6 border-t border-border pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Homun Flow cycle</p>
                  <ol className="mt-3 grid grid-cols-4 gap-2">
                    {["Request", "Work", "Review", "Deliver"].map((step, index) => (
                      <li className="rounded-md border border-border bg-surface-1 px-1 py-2 text-center" key={step}>
                        <span className="font-mono text-[10px] text-primary">0{index + 1}</span>
                        <p className="mt-0.5 text-xs font-semibold text-foreground">{step}</p>
                      </li>
                    ))}
                  </ol>
                  <ul className="mt-4 space-y-2 text-xs text-muted-foreground">
                    {["Durable task, approval and audit foundations verified", "Visible process board for recurring team work", "Structured human review handoffs"].map((point) => (
                      <li className="flex items-center gap-2 text-foreground" key={point}>
                        <Check className="size-3.5 shrink-0 text-brand-homun" /> {point}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </HorizontalRoadmap>
      </div>
    </section>
  );
}
