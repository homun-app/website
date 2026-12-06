import { ArrowRight, Check } from "lucide-react";
import { ProductMascot } from "./Mascots";
import { ENGRAMMA_RELEASE } from "../../../data/engramma.mjs";

// "0.7": the minor line of the Engramma release on offer.
const ENGRAMMA_LINE = ENGRAMMA_RELEASE.version.split(".").slice(0, 2).join(".");

export function EcosystemSection() {
  return (
    <section className="border-t border-border bg-surface-1/60 py-24 sm:py-28" id="ecosystem">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary">
            Three standalone products · One modular stack
          </p>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-5xl">
            Use one. Or connect all three.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Each product solves a real problem on its own with zero lock-in. Together, they form an
            end-to-end operating layer for personal and company AI agents.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Homun */}
          <article className="panel-surface group relative flex flex-col overflow-hidden rounded-2xl transition-colors hover:border-brand-homun/40">
            <div className="h-[2px] w-full bg-brand-homun" />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <ProductMascot animated product="homun" size={28} />
                  <h3 className="text-xl font-bold text-foreground">Homun</h3>
                </div>
                <span className="rounded-md border border-brand-homun/30 bg-brand-homun/10 px-2.5 py-0.5 font-mono text-[11px] text-brand-homun">
                  Desktop Beta
                </span>
              </div>

              <div className="mt-5 rounded-xl border border-border bg-background/80 p-3.5 font-mono text-xs">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span className="text-foreground">Coordinator</span>
                  <span className="text-brand-homun">→</span>
                  <span className="text-foreground">Account Mgr</span>
                </div>
                <div className="mt-2.5 flex items-center justify-between rounded-lg border border-border bg-surface-2 px-2.5 py-1.5">
                  <span className="text-[11px] text-muted-foreground">Approval Gate</span>
                  <span className="text-[11px] font-semibold text-primary">Allow · Deny</span>
                </div>
              </div>

              <p className="mt-5 text-base font-medium leading-snug text-foreground">
                Your bot team. On your computer.
              </p>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                Give each bot one job, connected apps, and a computer apart from yours. Homun Flow
                turns recurring work into visible processes your team can review and improve.
              </p>

              <div className="mt-6 border-t border-border pt-4">
                <p className="text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">Standalone:</span> Your local AI
                  team workspace.
                </p>
                <a
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-brand-homun transition-transform group-hover:translate-x-0.5"
                  href="/homun/"
                >
                  Explore Homun <ArrowRight className="size-4" />
                </a>
              </div>
            </div>
          </article>

          {/* Engramma */}
          <article className="panel-surface group relative flex flex-col overflow-hidden rounded-2xl transition-colors hover:border-brand-engramma/45">
            <div className="h-[2px] w-full bg-brand-engramma" />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <ProductMascot animated product="engramma" size={28} />
                  <h3 className="text-xl font-bold text-foreground">Engramma</h3>
                </div>
                <span className="rounded-md border border-brand-engramma/35 bg-brand-engramma/10 px-2.5 py-0.5 font-mono text-[11px] text-brand-engramma">
                  Beta {ENGRAMMA_LINE} · Rust
                </span>
              </div>

              <div className="mt-5 rounded-xl border border-border bg-background/80 p-3.5 font-mono text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-muted-foreground">$ engramma verify</span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-brand-homun">
                    <Check className="size-3" /> log valid
                  </span>
                </div>
                <div className="mt-2.5 flex items-center justify-between rounded-lg border border-border bg-surface-2 px-2.5 py-1.5 text-[11px]">
                  <span className="text-brand-engramma">[[Acme]]</span>
                  <span className="text-muted-foreground">── annual-only ──</span>
                  <span className="text-foreground">2026-11</span>
                </div>
              </div>

              <p className="mt-5 text-base font-medium leading-snug text-foreground">
                Shared, verifiable memory across every AI tool and agent.
              </p>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                Embedded Granite R2 model, entity graph, and temporal validity on your disk.
                Web-scraped facts enter quarantine until approved.
              </p>

              <div className="mt-6 border-t border-border pt-4">
                <p className="text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">Standalone:</span> Works with
                  Claude, Codex &amp; Cursor.
                </p>
                <a
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-brand-engramma transition-transform group-hover:translate-x-0.5"
                  href="/engramma/"
                >
                  Meet Engramma <ArrowRight className="size-4" />
                </a>
              </div>
            </div>
          </article>

          {/* Totum */}
          <article className="panel-surface group relative flex flex-col overflow-hidden rounded-2xl transition-colors hover:border-brand-totum/45">
            <div className="h-[2px] w-full bg-brand-totum" />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <ProductMascot animated product="totum" size={28} />
                  <h3 className="text-xl font-bold text-foreground">Totum</h3>
                </div>
                <span className="rounded-md border border-brand-totum/35 bg-brand-totum/10 px-2.5 py-0.5 font-mono text-[11px] text-brand-totum">
                  Daemon + Mobile
                </span>
              </div>

              <div className="mt-5 space-y-2 rounded-xl border border-border bg-background/80 p-3.5 font-mono text-xs">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-primary/30 bg-primary/10 px-2.5 py-1.5">
                  <span className="truncate text-[11px] text-foreground">
                    ▲ Claude Code · Migrate DB?
                  </span>
                  <span className="shrink-0 rounded bg-brand-totum px-1.5 py-0.5 text-[10px] font-semibold text-background">
                    Approve
                  </span>
                </div>
                <div className="flex items-center justify-between px-1 text-[11px] text-muted-foreground">
                  <span>● Gemini CLI · Working…</span>
                  <span>2m</span>
                </div>
              </div>

              <p className="mt-5 text-base font-medium leading-snug text-foreground">
                All your agents. One place.
              </p>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                Monitor and approve Claude Code, Codex, Gemini CLI, Cursor, OpenCode, and Homun from
                one mobile-first &amp; foldable-first app.
              </p>

              <div className="mt-6 border-t border-border pt-4">
                <p className="text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">Standalone:</span> No Homun
                  account required.
                </p>
                <a
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-brand-totum transition-transform group-hover:translate-x-0.5"
                  href="/totum/"
                >
                  Meet Totum <ArrowRight className="size-4" />
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
