import { ProductMascot } from "./Mascots";

export function EngrammaMemoryDemo() {
  return (
    <div className="panel-surface overflow-hidden rounded-3xl">
      <div className="flex items-center justify-between border-b border-border bg-surface-1 px-5 py-3">
        <span className="font-mono text-xs text-foreground">one memory · one log</span>
        <ProductMascot product="engramma" size={24} />
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap gap-2">
          {["Claude Code", "Cursor", "ChatGPT", "Homun"].map((tool) => (
            <span className="rounded-full border border-border bg-surface-1 px-3 py-1.5 text-xs text-muted-foreground" key={tool}>{tool}</span>
          ))}
        </div>
        <div className="mt-5 rounded-2xl border border-brand-engramma/25 bg-brand-engramma/5 p-4">
          <p className="font-mono text-[10px] uppercase tracking-wide text-brand-engramma">mcp:claude-code · proposes</p>
          <p className="mt-3 text-sm leading-relaxed text-foreground">“Auth moved to JWT; the sessions table was dropped.”</p>
          <div className="mt-4 flex items-center justify-between border-t border-brand-engramma/15 pt-3">
            <span className="font-mono text-[10px] text-muted-foreground">source signed · queued</span>
            <span className="rounded-full bg-card px-3 py-1 text-xs font-medium text-brand-engramma shadow-sm">Review</span>
          </div>
        </div>
        <div className="mt-4 rounded-xl bg-foreground p-4 font-mono text-[11px] leading-relaxed text-background">
          <p>$ engramma verify</p>
          <p className="mt-2 text-primary-soft">✓ log verified: 9 operations</p>
          <p className="opacity-70">hash chain and reconstruction in place</p>
        </div>
      </div>
    </div>
  );
}
