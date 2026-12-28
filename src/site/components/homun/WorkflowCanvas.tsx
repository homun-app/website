import { useState } from "react";
import { Cpu, Plug, Plus, ShieldCheck, Zap } from "lucide-react";
import { WORKFLOW_NODES } from "@/data/homun-content";
import { AccountBotMascot, CoordinatorMascot, ProductMascot } from "./Mascots";

export function WorkflowCanvas() {
  const [activeId, setActiveId] = useState<string>("account");
  const activeNode = WORKFLOW_NODES[activeId] ?? WORKFLOW_NODES["account"];

  const subNodes = [
    { id: "model", icon: <Cpu className="size-4 text-muted-foreground" />, ring: "border-border-strong" },
    { id: "engramma", icon: <ProductMascot product="engramma" size={22} />, ring: "border-brand-engramma/50" },
    { id: "apps", icon: <Plug className="size-4 text-muted-foreground" />, ring: "border-border-strong" },
    { id: "multi", icon: <ProductMascot product="homun" size={22} />, ring: "border-brand-homun/50" },
  ] as const;

  return (
    <div className="relative mt-10 sm:mt-12">
      {/* Desktop n8n-style interactive Bezier node graph */}
      <div className="relative hidden px-6 pt-8 pb-6 md:block">
        <div className="relative mx-auto h-[305px] max-w-[1040px]">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            viewBox="0 0 1040 305"
          >
            {/* Main horizontal flow wires */}
            <path d="M 102 96 C 156 96, 162 56, 218 56" fill="none" stroke="var(--border-strong)" strokeWidth="1.75" />
            <path className="wire-animated" d="M 102 96 C 156 96, 162 56, 218 56" fill="none" stroke="var(--primary)" strokeOpacity="0.7" strokeWidth="1.75" />
            <path d="M 288 56 C 344 56, 352 96, 408 96" fill="none" stroke="var(--border-strong)" strokeWidth="1.75" />
            <path className="wire-animated" d="M 288 56 C 344 56, 352 96, 408 96" fill="none" stroke="var(--primary)" strokeOpacity="0.7" strokeWidth="1.75" />
            <path d="M 624 96 L 704 96" fill="none" stroke="var(--border-strong)" strokeWidth="1.75" />
            <path className="wire-animated" d="M 624 96 L 704 96" fill="none" stroke="var(--primary)" strokeOpacity="0.75" strokeWidth="1.75" />
            <path d="M 776 96 L 856 96" fill="none" stroke="var(--border-strong)" strokeWidth="1.75" />
            <path className="wire-animated" d="M 776 96 L 856 96" fill="none" stroke="var(--brand-totum)" strokeOpacity="0.7" strokeWidth="1.75" />
            <path d="M 928 96 L 980 96" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" />

            {/* Sub-node dashed Bezier connections */}
            <path d="M 466 130 C 466 182, 260 170, 260 214" fill="none" stroke="var(--border-strong)" strokeDasharray="4 5" strokeWidth="1.5" />
            <path d="M 500 130 C 500 182, 430 176, 430 214" fill="none" stroke="var(--brand-engramma)" strokeDasharray="4 5" strokeOpacity="0.7" strokeWidth="1.5" />
            <path d="M 534 130 C 534 182, 604 176, 604 214" fill="none" stroke="var(--border-strong)" strokeDasharray="4 5" strokeWidth="1.5" />
            <path d="M 568 130 C 568 190, 774 186, 774 214" fill="none" stroke="var(--brand-homun)" strokeDasharray="4 5" strokeOpacity="0.7" strokeWidth="1.5" />
          </svg>

          {/* Trigger */}
          <button
            className="group absolute top-[62px] left-[18px] flex w-[104px] flex-col items-center text-center focus:outline-none"
            onClick={() => setActiveId("trigger")}
            type="button"
          >
            <span className="node-tile flex size-[68px] items-center justify-center rounded-2xl" data-active={activeId === "trigger"}>
              <Zap className="size-6 text-signal-amber" />
            </span>
            <span className="mt-2.5 whitespace-nowrap text-xs font-medium text-foreground">Gmail / Slack</span>
            <span className="whitespace-nowrap font-mono text-[11px] text-muted-foreground">trigger</span>
          </button>

          {/* Homun Coordinator */}
          <button
            className="group absolute top-[22px] left-[202px] flex w-[104px] flex-col items-center text-center focus:outline-none"
            onClick={() => setActiveId("coordinator")}
            type="button"
          >
            <span className="node-tile flex size-[68px] items-center justify-center rounded-2xl" data-active={activeId === "coordinator"}>
              <CoordinatorMascot size={32} />
            </span>
            <span className="mt-2.5 whitespace-nowrap text-xs font-medium text-foreground">Homun</span>
            <span className="whitespace-nowrap font-mono text-[11px] text-muted-foreground">Coordinator</span>
          </button>

          {/* Account Bot (Focal center node) */}
          <button
            className="node-tile absolute top-[60px] left-[408px] flex h-[72px] w-[216px] items-center gap-3.5 rounded-2xl px-4 text-left focus:outline-none"
            data-active={activeId === "account"}
            onClick={() => setActiveId("account")}
            type="button"
          >
            <AccountBotMascot size={30} />
            <div className="min-w-0">
              <div className="text-sm font-semibold text-foreground">Account Bot</div>
              <div className="font-mono text-[11px] text-muted-foreground">in sandbox computer</div>
            </div>
          </button>

          {/* Approval Gate */}
          <button
            className="group absolute top-[62px] left-[685px] flex w-[112px] flex-col items-center text-center focus:outline-none"
            onClick={() => setActiveId("gate")}
            type="button"
          >
            <span className="node-tile flex size-[68px] items-center justify-center rounded-2xl" data-active={activeId === "gate"}>
              <ShieldCheck className="size-6 text-primary" />
            </span>
            <span className="mt-2.5 whitespace-nowrap text-xs font-medium text-foreground">Approval gate</span>
            <span className="whitespace-nowrap font-mono text-[11px] text-muted-foreground">Allow · Deny</span>
          </button>

          {/* Totum App */}
          <button
            className="group absolute top-[62px] left-[841px] flex w-[104px] flex-col items-center text-center focus:outline-none"
            onClick={() => setActiveId("totum")}
            type="button"
          >
            <span className="node-tile flex size-[68px] items-center justify-center rounded-2xl border-brand-totum/40" data-active={activeId === "totum"}>
              <ProductMascot product="totum" size={30} />
            </span>
            <span className="mt-2.5 whitespace-nowrap text-xs font-medium text-foreground">Approve from</span>
            <span className="whitespace-nowrap font-mono text-[11px] text-muted-foreground">Totum app · soon</span>
          </button>

          {/* Plus node */}
          <div
            aria-hidden="true"
            className="absolute top-[78px] left-[978px] flex size-9 items-center justify-center rounded-lg border border-border-strong bg-surface-2 text-muted-foreground"
          >
            <Plus className="size-4" />
          </div>

          {/* Sub-nodes */}
          {[
            { left: "212px", item: subNodes[0] },
            { left: "382px", item: subNodes[1] },
            { left: "556px", item: subNodes[2] },
            { left: "726px", item: subNodes[3] },
          ].map(({ left, item }) => {
            const meta = WORKFLOW_NODES[item.id];
            if (!meta) return null;
            return (
              <button
                className="group absolute top-[210px] flex w-[96px] flex-col items-center text-center focus:outline-none"
                key={item.id}
                onClick={() => setActiveId(item.id)}
                style={{ left }}
                type="button"
              >
                <span className={`node-tile flex size-12 items-center justify-center rounded-full ${item.ring}`} data-active={activeId === item.id}>
                  {item.icon}
                </span>
                <span className="mt-2 text-xs font-medium text-foreground">{meta.label}</span>
                <span className="font-mono text-[10px] text-muted-foreground">{meta.sublabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile responsive flow cards */}
      <div className="canvas-dots grid grid-cols-2 gap-2.5 p-4 md:hidden">
        {["trigger", "coordinator", "account", "gate", "totum", "engramma"].map((id) => {
          const node = WORKFLOW_NODES[id];
          if (!node) return null;
          return (
            <button
              className="node-tile flex flex-col items-start rounded-xl p-3 text-left"
              data-active={activeId === id}
              key={id}
              onClick={() => setActiveId(id)}
              type="button"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-primary">{node.category}</span>
              <span className="mt-1 text-sm font-medium text-foreground">{node.label}</span>
              <span className="font-mono text-[11px] text-muted-foreground">{node.sublabel}</span>
            </button>
          );
        })}
      </div>

      {/* Live node inspector footer */}
      {activeNode && (
        <div className="mx-auto mt-4 flex max-w-4xl flex-col gap-1.5 rounded-xl border border-border bg-card/95 px-4 py-3 text-left shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-primary/15 px-2 py-0.5 font-mono text-[11px] font-medium text-primary">{activeNode.category}</span>
            <span className="text-sm font-semibold text-foreground">
              {activeNode.label} {activeNode.sublabel}
            </span>
          </div>
          <p className="text-xs text-muted-foreground sm:text-right">{activeNode.detail}</p>
        </div>
      )}
    </div>
  );
}
