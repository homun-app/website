import { ArrowUp, Check, Mail, ShieldCheck } from "lucide-react";
import { AccountBotMascot, CoordinatorMascot, ProductMascot } from "./Mascots";

export function HomunAppDemo() {
  return (
    <div className="panel-surface grid min-h-[440px] grid-cols-[112px_1fr] overflow-hidden rounded-3xl sm:grid-cols-[150px_1fr]">
      <div className="border-r border-border bg-surface-1 p-3 sm:p-4">
        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Bots</p>
        <div className="mt-4 space-y-2">
          {[
            { name: "Inbox manager", icon: <ProductMascot product="homun" size={20} /> },
            { name: "Scout", icon: <CoordinatorMascot size={20} /> },
            { name: "Account manager", icon: <AccountBotMascot size={20} /> },
          ].map((bot, index) => (
            <div className={`flex items-center gap-2 rounded-xl p-2 ${index === 0 ? "bg-card shadow-sm" : ""}`} key={bot.name}>
              {bot.icon}
              <span className="truncate text-xs font-medium text-foreground">{bot.name}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-col bg-card p-4 sm:p-5">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <span className="text-sm font-semibold text-foreground">Inbox manager</span>
          <span className="hidden font-mono text-[10px] text-muted-foreground sm:inline">Claude Sonnet · cloud</span>
        </div>
        <div className="ml-auto mt-5 max-w-[260px] rounded-2xl rounded-br-sm bg-foreground px-4 py-3 text-xs leading-relaxed text-background">
          Sweep my inbox since Friday. Archive the noise, draft replies, don&apos;t send anything.
        </div>
        <div className="mt-5 space-y-2 text-[11px] text-muted-foreground">
          <p className="flex items-center gap-2"><Check className="size-3.5 text-brand-homun" /> Read 41 threads in Gmail</p>
          <p className="flex items-center gap-2"><Check className="size-3.5 text-brand-homun" /> Archived 26 newsletters</p>
        </div>
        <div className="mt-5 rounded-2xl border border-border bg-surface-1 p-3.5">
          <div className="flex items-center gap-2">
            <Mail className="size-4 text-primary" />
            <span className="text-xs font-semibold text-foreground">Draft for Nora Fields</span>
          </div>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-wide text-muted-foreground">Sent only if you confirm</p>
          <p className="mt-3 rounded-xl bg-card p-3 text-[11px] leading-relaxed text-foreground">
            Hi Nora, yes: the renewal covers the new seats from March 1st. Happy to send the updated order form.
          </p>
          <div className="mt-3 flex gap-2">
            <span className="rounded-full bg-foreground px-3 py-1.5 font-mono text-[10px] uppercase text-background">Send</span>
            <span className="rounded-full bg-card px-3 py-1.5 font-mono text-[10px] uppercase text-foreground">Edit</span>
          </div>
        </div>
        <div className="mt-auto flex items-center justify-between rounded-full border border-border px-4 py-2.5 text-xs text-muted-foreground">
          Message Inbox manager <ArrowUp className="size-3.5" />
        </div>
      </div>
    </div>
  );
}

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

export function TotumApprovalDemo() {
  return (
    <div className="panel-surface mx-auto max-w-md overflow-hidden rounded-[2rem] p-3">
      <div className="rounded-[1.5rem] bg-surface-1 p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-foreground"><ProductMascot product="totum" size={26} /> Totum</div>
          <span className="font-mono text-[10px] uppercase tracking-wide text-brand-homun">2 agents online</span>
        </div>
        <div className="mt-6 rounded-2xl border border-brand-totum/30 bg-card p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-5 text-brand-totum" />
            <span className="text-sm font-semibold text-foreground">Approval required</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Claude Code wants to run a database migration.</p>
          <div className="mt-3 rounded-xl bg-surface-2 p-3 font-mono text-[11px] text-foreground">pnpm db:migrate --production</div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <span className="rounded-full bg-brand-totum-bright py-2 text-center font-mono text-[11px] font-semibold uppercase text-foreground">Approve</span>
            <span className="rounded-full border border-border bg-card py-2 text-center font-mono text-[11px] uppercase text-foreground">Deny</span>
          </div>
        </div>
        <div className="mt-4 space-y-3 rounded-2xl bg-card p-4">
          <div className="flex items-center justify-between text-xs"><span className="text-foreground">Gemini CLI</span><span className="text-brand-homun">Working · 2m</span></div>
          <div className="flex items-center justify-between text-xs"><span className="text-foreground">Codex</span><span className="text-muted-foreground">Waiting for input</span></div>
          <div className="flex items-center justify-between text-xs"><span className="text-foreground">Homun</span><span className="text-brand-homun">Done</span></div>
        </div>
      </div>
    </div>
  );
}
