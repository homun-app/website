/**
 * The /roadmap page, 1:1 with the Lovable route, split at its one island: the
 * product filter of the general roadmap (EcosystemRoadmap).
 */
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Github, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROADMAP_TRACKS, type ProductId } from "@/data/homun-content";
import { ProductMascot } from "@/components/homun/Mascots";
import { HorizontalRoadmap } from "@/components/homun/HorizontalRoadmap";
import { PageCta, SectionIntro } from "@/components/homun/ProductPage";
import type { ReleaseItem, RoadmapItem } from "../../lib/product-data";
import { roadmapPresentation } from "../../lib/roadmap-presentation.mjs";

const IDEA_URL = "https://github.com/homun-app/homun/issues/new?template=roadmap-idea.yml";

const PRODUCT_ANCHOR: Record<ProductId, string> = {
  homun: "/homun/#homun-roadmap",
  engramma: "/engramma/#engramma-roadmap",
  totum: "/totum/#totum-roadmap",
};

const PRODUCT_ACCENT: Record<ProductId, string> = {
  homun: "text-brand-homun",
  engramma: "text-brand-engramma",
  totum: "text-brand-totum",
};

/** What /roadmap renders from src/data/roadmap.json and releases.json (see src/pages/roadmap/index.astro). */
export type RoadmapBodyData = {
  operational: RoadmapItem;
  flow: RoadmapItem;
  /** The programs up next: Team & Reach. */
  teamItems: RoadmapItem[];
  workflowIdeas: RoadmapItem[];
  adaptive: RoadmapItem;
  /** Explicit research: voice capture and the developer platform. */
  research: RoadmapItem[];
  /** The latest stable releases, newest first. */
  releases: ReleaseItem[];
};

const roadmapHref = (slug: string) => `/roadmap/${slug}/`;
const releaseId = (version: string) => version.replace(/[^a-zA-Z0-9]+/g, "-").toLowerCase();
const EVALUATION_LABEL = { evaluating: "Evaluating", selected_for_pilot: "Selected for pilot", removed: "Removed" } as const;
// The workflow the roadmap recommends piloting first.
const PILOT_SLUG = "client-work";

/** Vote and Discuss on GitHub, only where the item's issue allows it; each click is an allowlisted Umami event. */
function Participation({ item }: { item: RoadmapItem }) {
  const { canVote, canDiscuss } = roadmapPresentation(item);
  if (!canVote && !canDiscuss) return null;
  const analytics = { "data-analytics-roadmap-project": item.slug, "data-analytics-roadmap-source": "roadmap_card" };
  return (
    <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-4">
      {canVote && (
        <a className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 font-mono text-[11px] text-foreground hover:bg-primary-soft" data-analytics-roadmap-action="vote" {...analytics} href={item.githubUrl} rel="noreferrer" target="_blank">
          <ThumbsUp className="size-3" /> Vote{item.votes > 0 && ` · ${item.votes}`}
        </a>
      )}
      {canDiscuss && (
        <a className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] text-muted-foreground hover:text-foreground" data-analytics-roadmap-action="discuss" {...analytics} href={item.githubUrl} rel="noreferrer" target="_blank">
          Discuss <ArrowUpRight className="size-3" />
        </a>
      )}
    </div>
  );
}

export function RoadmapHero() {
  return (
    <section className="hero-atmosphere page-top border-b border-border text-center">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Ecosystem roadmap · Homun · Engramma · Totum</p>
        <h1 className="mt-6 text-5xl font-semibold leading-[1.04] tracking-[-0.05em] text-foreground sm:text-6xl">AI that keeps your company moving.</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">One general roadmap across the entire stack: Homun for coordinated bot teams, Engramma for verifiable shared memory, and Totum for mobile and foldable supervision.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="ink"><a href={IDEA_URL} rel="noreferrer" target="_blank">Suggest a workflow <ArrowUpRight className="size-4" /></a></Button>
          <Button asChild variant="surface"><a href="https://github.com/homun-app/homun" rel="noreferrer" target="_blank"><Github className="size-4" /> Follow on GitHub</a></Button>
        </div>
      </div>
    </section>
  );
}

/** Hydrated: the product filter and the roadmap arrows. */
export function EcosystemRoadmap() {
  const [selectedProduct, setSelectedProduct] = useState<"all" | ProductId>("all");
  const visibleTracks = selectedProduct === "all" ? ROADMAP_TRACKS : ROADMAP_TRACKS.filter((track) => track.id === selectedProduct);

  return (
    <section className="bg-background py-24 sm:py-28" id="ecosystem-roadmap">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionIntro
            description="Compare what shipped, what is being built now, and what comes next across all three standalone products—or open each product’s full release timeline."
            eyebrow="General roadmap"
            title="All three products at a glance."
          />
          <div className="flex shrink-0 flex-wrap gap-2" role="tablist" aria-label="Filter roadmap by product">
            {(["all", "homun", "engramma", "totum"] as const).map((id) => {
              const active = selectedProduct === id;
              const label = id === "all" ? "All products" : id.charAt(0).toUpperCase() + id.slice(1);
              return (
                <button
                  aria-selected={active}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                    active ? "border-primary bg-primary-soft/70 text-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"
                  }`}
                  key={id}
                  onClick={() => setSelectedProduct(id)}
                  role="tab"
                  type="button"
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 space-y-12">
          {visibleTracks.map((track) => (
            <article className="min-w-0" key={track.id}>
              <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                <div className="flex items-center gap-2.5">
                  <ProductMascot product={track.id} size={26} />
                  <h3 className="text-xl font-semibold text-foreground">{track.name}</h3>
                </div>
                <a className={`inline-flex items-center gap-1 font-mono text-[11px] hover:underline ${PRODUCT_ACCENT[track.id]}`} href={PRODUCT_ANCHOR[track.id]}>
                  Full timeline <ArrowRight className="size-3" />
                </a>
              </div>
              <HorizontalRoadmap label={track.name}>
                {track.milestones.map((milestone) => (
                  <article className="rounded-lg border border-border bg-card p-5" key={milestone.title}>
                    <span className={`font-mono text-[10px] uppercase tracking-wider ${PRODUCT_ACCENT[track.id]}`}>{milestone.stage}</span>
                    <h4 className="mt-1 text-base font-semibold text-foreground">{milestone.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{milestone.description}</p>
                  </article>
                ))}
              </HorizontalRoadmap>
              <a className="mt-5 inline-flex items-center gap-1.5 border-t border-border pt-4 font-mono text-xs text-muted-foreground hover:text-foreground" href={track.suggestUrl} rel="noreferrer" target="_blank">
                Suggest a {track.name} idea <ArrowUpRight className="size-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RoadmapBody({ operational, flow, teamItems, workflowIdeas, adaptive, research, releases }: RoadmapBodyData) {
  const directions = [
    { layer: "Adoption layer", title: "Team & Reach", stage: "Up next", text: "Bring Homun into the daily work of the people responsible for moving a process forward.", links: teamItems.map((item) => ({ label: item.title, href: roadmapHref(item.slug) })) },
    { layer: "Commercial layer", title: "Workflow Products", stage: "Evaluate → Pilot", text: "Package Homun Flow as official, ready-to-use outcomes for recurring business work.", links: workflowIdeas.slice(0, 3).map((item) => ({ label: item.title, href: roadmapHref(item.slug) })) },
    { layer: "Intelligence layer", title: "Company Intelligence", stage: "Research · Long term", text: "Adapt Homun to company knowledge, verified examples and review criteria, with specialized training only when evidence justifies it.", links: adaptive.milestones.filter(({ title }) => ["Company Profile", "Process Learning", "Evaluation"].includes(title)).map(({ title }) => ({ label: title, href: roadmapHref(adaptive.slug) })) },
  ];
  const [latest, ...previous] = releases;

  return (
    <>
      <section className="border-t border-border bg-surface-1/60 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionIntro description="Homun already performs useful work. Homun Flow turns those capabilities into processes a team can see, review and improve." eyebrow="Where Homun is today" title="From capable workspace to coordinated work." />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="panel-surface rounded-3xl p-7 sm:p-8">
              <span className="font-mono text-xs uppercase tracking-wider text-brand-homun">Available · {operational.area}</span>
              <h3 className="mt-4 text-2xl font-semibold text-foreground"><a className="hover:underline" href={roadmapHref(operational.slug)}>{operational.title}</a></h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{operational.outcome}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">{["Project memory and continuity", "Controlled browser and local computer", "Documents and presentations", "Local and cloud model routing", "Connected services and automations", "Approvals for sensitive actions"].map((item) => <li className="flex gap-2 text-sm text-foreground" key={item}><Check className="mt-0.5 size-4 shrink-0 text-brand-homun" />{item}</li>)}</ul>
            </article>
            <article className="panel-surface rounded-3xl bg-primary-soft/20 p-7 sm:p-8">
              <span className="font-mono text-xs uppercase tracking-wider text-primary">Building now · {flow.title}</span>
              <h3 className="mt-4 text-2xl font-semibold text-foreground">Recurring work, made visible.</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">A process that people and Homun can complete, review and hand over together.</p>
              <ol className="mt-8 grid grid-cols-4 gap-2">{["Request", "Work", "Review", "Deliver"].map((step, index) => <li className="rounded-xl border border-border bg-card p-3 text-center" key={step}><span className="font-mono text-[10px] text-primary">0{index + 1}</span><p className="mt-1 text-xs font-semibold text-foreground">{step}</p></li>)}</ol>
              <a className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary" href={roadmapHref(flow.slug)}>See the milestones <ArrowRight className="size-4" /></a>
            </article>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-background py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionIntro description="Homun Flow grows through team adoption, official workflow products and company-specific intelligence." eyebrow="How the system expands" title="One core. Three directions." />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {directions.map((direction) => (
              <article className="panel-surface flex flex-col rounded-2xl p-6" key={direction.title}>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{direction.layer}</p>
                <h3 className="mt-3 text-2xl font-semibold text-foreground">{direction.title}</h3>
                <span className="mt-2 font-mono text-xs text-primary">{direction.stage}</span>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{direction.text}</p>
                <ul className="mt-6 space-y-2 border-t border-border pt-4">{direction.links.map((link) => <li key={link.label}><a className="flex items-center gap-2 text-sm text-foreground hover:text-primary" href={link.href}><ArrowRight className="size-3.5 text-primary" />{link.label}</a></li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-1/60 py-24 sm:py-28" id="workflow-products">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionIntro description="Each official workflow combines a visible process, connected tools, permissions, review rules, templates and measurable outcomes." eyebrow="Official workflow products" title="Where should Homun work first?" />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {workflowIdeas.map((workflow) => (
              <article className="flex flex-col rounded-2xl border border-border bg-card p-6" key={workflow.slug}>
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary">{workflow.slug === PILOT_SLUG ? "First pilot candidate" : workflow.area}</p>
                  <span className="font-mono text-[10px] text-muted-foreground">{EVALUATION_LABEL[workflow.evaluationState ?? "evaluating"]}</span>
                </div>
                <h3 className="mt-3 text-xl font-semibold text-foreground"><a className="hover:underline" href={roadmapHref(workflow.slug)}>{workflow.title}</a></h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{workflow.outcome}</p>
                <Participation item={workflow} />
              </article>
            ))}
            <article className="flex flex-col justify-center rounded-2xl border border-dashed border-border-strong bg-surface-1 p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-primary">Help shape Homun</p>
              <h3 className="mt-3 text-xl font-semibold text-foreground">A workflow we should evaluate?</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Describe the team, recurring process and outcome that matters.</p>
              <a className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary" data-analytics-roadmap-action="suggest" data-analytics-roadmap-project="new" data-analytics-roadmap-source="roadmap_overview" href={IDEA_URL} rel="noreferrer" target="_blank">Suggest an idea <ArrowUpRight className="size-4" /></a>
            </article>
          </div>
        </div>
      </section>

      {/* Not in the Lovable design: the research programs and the release history the
          roadmap stands on, so every published item and the latest versions stay in reach. */}
      <section className="border-t border-border bg-background py-24 sm:py-28" id="roadmap-evidence">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionIntro description="Research is labelled as research. Shipped versions are on the changelog." eyebrow="Evidence and future directions" title="Research stays explicit. Releases prove momentum." />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {research.map((item) => (
              <article className="panel-surface flex flex-col rounded-2xl p-6" key={item.slug}>
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{item.slug === "developer-platform" ? "Future ecosystem" : "Research"}</p>
                <h3 className="mt-3 text-xl font-semibold text-foreground"><a className="hover:underline" href={roadmapHref(item.slug)}>{item.title}</a></h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{item.outcome}</p>
                <Participation item={item} />
              </article>
            ))}
            {latest && (
              <article className="flex flex-col rounded-2xl border border-border bg-card p-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-brand-homun">Product evidence · Latest stable</p>
                <h3 className="mt-3 font-mono text-2xl font-semibold text-foreground">{latest.version}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{latest.highlights[0] ?? "Desktop release"}</p>
                <ul className="mt-5 divide-y divide-border border-t border-border">
                  {previous.map((release) => (
                    <li key={release.version}>
                      <a className="flex justify-between gap-3 py-2.5 font-mono text-[11px] text-muted-foreground hover:text-foreground" href={`/changelog/#${releaseId(release.version)}`}>
                        <span>{release.version}</span>
                        <time dateTime={release.publishedAt}>{new Date(release.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })}</time>
                      </a>
                    </li>
                  ))}
                </ul>
                <a className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-primary" href="/changelog/">All versions <ArrowRight className="size-4" /></a>
              </article>
            )}
          </div>
        </div>
      </section>

      <PageCta description="Follow releases, vote for the workflows your team needs, and discuss the future operational platform in the open." primaryHref={IDEA_URL} primaryLabel="Suggest a roadmap idea" secondaryHref="/changelog/" secondaryLabel="Read the changelog" title="Build the next workflow with us." />
    </>
  );
}
