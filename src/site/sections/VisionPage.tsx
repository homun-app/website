import { ArrowRight, ArrowUpRight, Check, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductMascot } from "@/components/homun/Mascots";
import { PageCta, SectionIntro } from "@/components/homun/ProductPage";
import { LINKS, type ProductId } from "@/data/homun-content";
import {
  CHANGELOG_ENTRIES,
  VISION_MODEL_PATH,
  VISION_PILLARS,
  VISION_SYSTEM_ROLES,
} from "@/data/vision-changelog-content";

const PRODUCT_TEXT: Record<ProductId, string> = {
  homun: "text-brand-homun",
  engramma: "text-brand-engramma",
  totum: "text-brand-totum",
};

const PRODUCT_BORDER: Record<ProductId, string> = {
  homun: "bg-brand-homun",
  engramma: "bg-brand-engramma",
  totum: "bg-brand-totum",
};

const ACTIVE_FILTER: Record<"all" | ProductId, string> = {
  all: "aria-pressed:border-primary aria-pressed:bg-primary-soft/75 aria-pressed:text-foreground",
  homun: "aria-pressed:border-brand-homun aria-pressed:bg-primary-soft aria-pressed:text-foreground",
  engramma: "aria-pressed:border-brand-engramma aria-pressed:bg-brand-engramma aria-pressed:text-primary-foreground",
  totum: "aria-pressed:border-brand-totum aria-pressed:bg-brand-totum-bright aria-pressed:text-foreground",
};

export function VisionAndChangelogPage() {
  return (
    <>
      <section className="hero-atmosphere page-top border-b border-border" id="vision">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
            Vision &amp; Changelog · Open source · Local-first
          </p>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.04] tracking-[-0.05em] text-foreground sm:text-6xl">
            Own your AI.
            <span className="mt-1 block text-brand-homun">Keep your company inside.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Homun was born for small businesses and freelancers—to organize company knowledge,
            automate daily work with bots, and stay free from closed AI lock-in. Connect any model
            today; move toward your own local models as open AI grows.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="signal">
              <a href="#changelog">
                Read the changelog <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button asChild variant="surface">
              <a href={LINKS.repo} rel="noreferrer" target="_blank">
                <Github className="size-4" /> Follow on GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-background py-24 sm:py-28" id="ecosystem-vision">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionIntro
            description="Three open-source systems built around one goal: let people and bots work together inside a company without handing control, permissions, or data to an external vendor."
            eyebrow="The vision"
            title="Three systems designed to work as one."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {VISION_SYSTEM_ROLES.map((system) => (
              <article className="panel-surface flex flex-col overflow-hidden rounded-2xl" key={system.id}>
                <div className={`h-[2px] w-full ${PRODUCT_BORDER[system.id]}`} />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2.5">
                    <ProductMascot product={system.id} size={26} />
                    <h3 className="text-xl font-semibold text-foreground">{system.name}</h3>
                  </div>
                  <p className={`mt-3 font-mono text-[11px] uppercase tracking-wider ${PRODUCT_TEXT[system.id]}`}>
                    {system.role}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {system.summary}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-sm">
                    <a className={`inline-flex items-center gap-1 font-medium hover:underline ${PRODUCT_TEXT[system.id]}`} href={system.to}>
                      Explore {system.name} <ArrowRight className="size-3.5" />
                    </a>
                    <a className="font-mono text-[11px] text-muted-foreground hover:text-foreground" href={system.roadmapHref}>
                      Now &amp; Next →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-1/60 py-24 sm:py-28" id="model-freedom">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionIntro
            description="No single model fits every job—and locking your company to one closed provider turns your operations into someone else's leverage. We combine pragmatic freedom today with a clear path to local autonomy."
            eyebrow="Why local-first & open source"
            title="Any model today. Your own local models tomorrow."
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {VISION_MODEL_PATH.map((stage) => (
              <article className="panel-surface rounded-2xl p-6" key={stage.step}>
                <span className="font-mono text-xs uppercase tracking-wider text-primary">{stage.step}</span>
                <h3 className="mt-3 text-xl font-semibold text-foreground">{stage.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{stage.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VISION_PILLARS.map((pillar) => (
              <div className="rounded-2xl border border-border bg-background p-5" key={pillar.title}>
                <h3 className="text-base font-semibold text-foreground">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-background py-24 sm:py-28" id="changelog">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro
              description="Published progress across Homun, Engramma, and Totum—every release and milestone shipped in the open."
              eyebrow="System changelog"
              title="What is being shipped."
            />
            <div aria-label="Filter changelog by system" className="flex shrink-0 flex-wrap gap-2" role="group" data-changelog-filters hidden>
              {(["all", "homun", "engramma", "totum"] as const).map((id) => {
                const label = id === "all" ? "All systems" : id.charAt(0).toUpperCase() + id.slice(1);
                return (
                  <button
                    aria-pressed={id === "all"}
                    data-system-filter={id}
                    className={`rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground ${ACTIVE_FILTER[id]}`}
                    key={id}
                    type="button"
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 space-y-6">
            {CHANGELOG_ENTRIES.map((entry) => (
              <article className="panel-surface grid gap-6 rounded-2xl p-6 sm:p-7 lg:grid-cols-12" key={entry.id} data-changelog-system={entry.product}>
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2.5">
                    <ProductMascot product={entry.product} size={24} />
                    <span className={`font-mono text-xs font-medium uppercase tracking-wider ${PRODUCT_TEXT[entry.product]}`}>
                      {entry.product}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">· {entry.status}</span>
                  </div>
                  <p className="mt-3 font-mono text-lg font-semibold text-foreground">{entry.version}</p>
                  {entry.date && <p className="mt-1 font-mono text-xs text-muted-foreground">{entry.date}</p>}
                  {entry.platforms && (
                    <p className="mt-4 font-mono text-[11px] text-muted-foreground">
                      {entry.platforms.join(" · ")}
                    </p>
                  )}
                </div>

                <div className="border-t border-border pt-5 lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="text-xl font-semibold text-foreground">{entry.title}</h3>
                    <a
                      className="inline-flex items-center gap-1 font-mono text-xs text-primary hover:underline"
                      href={entry.href}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {entry.status === "Milestone" ? "Source" : "Release notes"} <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                  {entry.summary && <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{entry.summary}</p>}
                  {entry.highlights.length > 0 && <ul className="mt-4 space-y-2">
                    {entry.highlights.map((item) => (
                      <li className="flex gap-2.5 text-sm leading-relaxed text-foreground" key={item}>
                        <Check className={`mt-1 size-3.5 shrink-0 ${PRODUCT_TEXT[entry.product]}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <a className="inline-flex items-center gap-1 text-sm text-primary hover:underline" href="/roadmap/archive/">
          Previous roadmap <ArrowRight className="size-3.5" />
        </a>
      </div>

      <PageCta
        description="Everything is built in the open under open-source licenses. Follow releases, inspect the code, or share what your business needs next."
        primaryHref={LINKS.releases}
        primaryLabel="View all GitHub releases"
        secondaryHref={LINKS.coreIssue}
        secondaryLabel="Suggest an idea"
        title="Build independent AI with us."
      />
    </>
  );
}
