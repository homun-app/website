import { useState } from "react";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { AGENT_ROLES, type AgentRole } from "@/data/homun-content";
import { AccountBotMascot, CoordinatorMascot, ProductMascot } from "./Mascots";

export function TeamSection() {
  const [selectedId, setSelectedId] = useState<AgentRole["id"]>("coordinator");
  const [approvedKeys, setApprovedKeys] = useState<Record<string, boolean>>({});

  const role = AGENT_ROLES.find((r) => r.id === selectedId) ?? AGENT_ROLES[0];
  if (!role) return null;

  const toggleApproval = (key: string) => {
    setApprovedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="border-t border-border bg-background py-24 sm:py-28" id="team">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary">
            A team, not a chatbot
          </p>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-5xl">
            Your bots work together. You approve what matters.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Switch between agents to see how each role works with your apps, the isolated sandbox,
            and Engramma&apos;s shared memory—while external actions wait for your OK by default.
          </p>
        </div>

        {/* Segmented agent switcher */}
        <div
          aria-label="Agent roles"
          className="mt-10 flex flex-wrap gap-2 rounded-xl border border-border bg-background/80 p-1.5"
          role="tablist"
        >
          {AGENT_ROLES.map((item) => {
            const active = item.id === role.id;
            return (
              <button
                aria-selected={active}
                className={`flex flex-1 min-w-[140px] items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-surface-3 text-foreground shadow-sm ring-1 ring-primary/40"
                    : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"
                }`}
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                role="tab"
                type="button"
              >
                <span
                  className={`size-2 rounded-full ${
                    active ? "bg-primary shadow-[0_0_8px_var(--primary)]" : "bg-muted-foreground/40"
                  }`}
                />
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Unified Kestra-style split inspector panel */}
        <div className="panel-surface mt-5 grid grid-cols-1 overflow-hidden rounded-2xl lg:grid-cols-12">
          {/* Left: Role spec & capabilities */}
          <div className="flex flex-col justify-between border-b border-border p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
            <div>
              <div className="flex items-center gap-3">
                {role.id === "coordinator" ? (
                  <CoordinatorMascot size={32} />
                ) : role.id === "account" ? (
                  <AccountBotMascot size={30} />
                ) : (
                  <ProductMascot product={role.id === "scout" ? "engramma" : "homun"} size={30} />
                )}
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{role.name}</h3>
                  <span className="font-mono text-xs text-primary">{role.tag}</span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {role.description}
              </p>

              <div className="mt-7">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Capabilities
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {role.capabilities.map((cap) => (
                    <span
                      className="rounded-md border border-border-strong bg-surface-2 px-3 py-1 font-mono text-xs text-foreground"
                      key={cap}
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-border bg-background/70 px-4 py-3 font-mono text-xs text-muted-foreground">
              By default, outbound messages &amp; changes in your apps pause at the approval gate until you click
              Allow.
            </div>
          </div>

          {/* Right: Live activity stream */}
          <div className="bg-background/50 p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-border pb-3.5">
              <span className="font-mono text-xs font-medium text-foreground">
                {role.activityTitle}
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">
                sandbox · local log
              </span>
            </div>

            <div className="mt-4 divide-y divide-border">
              {role.events.map((ev, idx) => {
                const key = `${role.id}-${idx}`;
                const isApproved = Boolean(approvedKeys[key]);
                return (
                  <div
                    className="flex flex-col gap-2 py-4 first:pt-2 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    key={key}
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="mt-0.5 shrink-0 font-mono text-xs text-muted-foreground">
                        {ev.time}
                      </span>
                      <div className="min-w-0">
                        <span className="mr-2 rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                          {ev.actor}
                        </span>
                        <span className="text-sm text-foreground">{ev.message}</span>
                      </div>
                    </div>

                    <div className="shrink-0 pl-12 sm:pl-0">
                      {ev.status === "Done" && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-brand-homun/30 bg-brand-homun/10 px-2.5 py-0.5 font-mono text-[11px] text-brand-homun">
                          <CheckCircle2 className="size-3" /> Done
                        </span>
                      )}
                      {ev.status === "Engramma" && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-brand-engramma/35 bg-brand-engramma/15 px-2.5 py-0.5 font-mono text-[11px] text-brand-engramma">
                          Engramma
                        </span>
                      )}
                      {ev.status === "Needs OK" && (
                        <button
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                            isApproved
                              ? "border-brand-totum/40 bg-brand-totum/15 text-brand-totum"
                              : "border-primary/45 bg-primary/15 text-primary hover:bg-primary/25"
                          }`}
                          onClick={() => toggleApproval(key)}
                          type="button"
                        >
                          {isApproved ? (
                            <>
                              <CheckCircle2 className="size-3" /> Allowed
                            </>
                          ) : (
                            <>
                              <ShieldAlert className="size-3" /> Needs OK · Allow
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
