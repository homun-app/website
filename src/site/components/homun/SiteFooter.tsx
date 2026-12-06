import { ArrowUpRight } from "lucide-react";
import { LINKS } from "@/data/homun-content";
import { ProductMascot } from "./Mascots";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <a className="inline-flex items-center gap-2 text-base font-semibold text-foreground" href="/">
              <ProductMascot product="homun" size={24} /> Homun
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Open-source, local-first AI agents with shared memory and human approvals.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm sm:grid-cols-3">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Products</span>
              <a className="text-muted-foreground hover:text-foreground" href="/homun/">Homun</a>
              <a className="text-muted-foreground hover:text-foreground" href="/engramma/">Engramma</a>
              <a className="text-muted-foreground hover:text-foreground" href="/totum/">Totum</a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Project</span>
              <a className="text-muted-foreground hover:text-foreground" href="/vision/">Vision &amp; Changelog</a>
              <a className="text-muted-foreground hover:text-foreground" href="/docs/">Docs</a>
              <a className="text-muted-foreground hover:text-foreground" href="/changelog/">Homun release archive</a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Open source</span>
              <a className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground" href={LINKS.repo} rel="noreferrer" target="_blank">
                GitHub <ArrowUpRight className="size-3" />
              </a>
              <a className="text-muted-foreground hover:text-foreground" data-analytics-download-source="footer" href={LINKS.releases} rel="noreferrer" target="_blank">All releases</a>
              <a className="text-muted-foreground hover:text-foreground" href={LINKS.coreIssue} rel="noreferrer" target="_blank">Suggest a feature</a>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-5 font-mono text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          {/* Not in the Lovable design: the site uses Umami analytics, so every page
              links its privacy notice, and the Apache-2.0 mention links the license. */}
          <span>
            Open source · <a className="hover:text-foreground" href="/license/">Apache-2.0</a> ·{" "}
            <a className="hover:text-foreground" href="/privacy/">Privacy</a>
          </span>
          <span>Local-first · Human approvals</span>
        </div>
      </div>
    </footer>
  );
}
