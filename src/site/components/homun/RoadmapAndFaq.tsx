import type { ChangelogEntry, VisionSystemRole } from "@/data/vision-changelog-content";
import { ArrowRight, Check, Copy, Download, Star } from "lucide-react";
import { toast } from "sonner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { FAQ_ITEMS, LINKS } from "@/data/homun-content";
import { ProductMascot } from "./Mascots";
import {
  RELEASES_PAGE_URL,
  SITE_URL,
  platformChips,
  shareSiteLink,
  useDownloadClick,
  useDownloadOffer,
  type DownloadOffer,
} from "@/lib/downloads";

const TRACK_ACCENT = {
  homun: "text-brand-homun",
  engramma: "text-brand-engramma",
  totum: "text-brand-totum",
} as const;

export function RoadmapAndFaq({
  offer: buildOffer,
  systems,
}: {
  offer: DownloadOffer;
  systems: Array<VisionSystemRole & { entries: ChangelogEntry[] }>;
}) {
  const { offer, label } = useDownloadOffer(buildOffer);
  // No chooser here: the platform cards below are always in view.
  const { busy, start } = useDownloadClick(buildOffer);
  const chips = platformChips(offer);

  const handleCopyLink = async () => {
    const result = await shareSiteLink();
    if (result === "copied") toast.success("Link copied: open it on your computer");
    else if (result === "failed") toast.info(SITE_URL);
  };

  return (
    <>
      <section className="border-t border-border bg-surface-1/60 py-24 sm:py-28" id="vision-changelog">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary">Vision &amp; Changelog</p>
              <h2 className="mt-3 text-3xl font-semibold text-foreground sm:text-5xl">Own your AI. Follow every release.</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Built open source for small businesses and freelancers: connect any model today, move toward local models over time, and keep company data, permissions, and costs inside.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <Button asChild size="sm" variant="surface">
                <a href="/vision/">Vision &amp; Changelog <ArrowRight className="size-3.5" /></a>
              </Button>
            </div>
          </div>

          <div className="mt-12 space-y-8">
            {systems.map((system) => (
              <article className="min-w-0 border-t border-border pt-6" key={system.id}>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ProductMascot product={system.id} size={22} />
                    <h3 className="text-xl font-semibold text-foreground">{system.name}</h3>
                    <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">· {system.role}</span>
                  </div>
                  <a className={`font-mono text-[11px] hover:underline ${TRACK_ACCENT[system.id]}`} href={`/vision/?system=${system.id}#changelog`}>
                    System changelog →
                  </a>
                </div>
                <ul className="roadmap-rail mt-5">
                  {system.entries.map((entry) => (
                    <li className="text-sm" key={entry.id}>
                      <span className={`font-mono text-[10px] uppercase tracking-wider ${TRACK_ACCENT[system.id]}`}>
                        {entry.version}{entry.date && ` · ${entry.date}`}
                      </span>
                      <p className="mt-1 font-medium text-foreground">{entry.title}</p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-background py-24 sm:py-28" id="faq">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary">Questions</p>
            <h2 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl">Asked before you download.</h2>
          </div>
          <div className="lg:col-span-8">
            <Accordion className="divide-y divide-border border-y border-border" collapsible type="single">
              {FAQ_ITEMS.map((item) => (
                <AccordionItem className="border-none" key={item.id} value={item.id}>
                  <AccordionTrigger className="py-5 text-left text-base font-semibold text-foreground hover:text-primary hover:no-underline sm:text-lg">{item.question}</AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    <p>{item.answer}</p>
                    <a className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-medium text-primary hover:underline" href={item.linkHref}>{item.linkLabel}<ArrowRight className="size-3" /></a>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-1/60 py-24 sm:py-28" id="download">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="panel-surface closing-atmosphere relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-20">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary">Open source · Local-first · Apache-2.0</p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold text-foreground sm:text-5xl">Meet your first bot.</h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">Give it one job, connect your apps, and choose any model. It remembers what matters and asks before anything goes out.</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" variant="signal">
                <a aria-busy={busy || undefined} data-analytics-download-source="download_section" data-homun-download href={RELEASES_PAGE_URL} onClick={(event) => start(event)}>
                  <Download className="size-4" /> {busy ? "Finding the latest installer…" : label}
                </a>
              </Button>
              <Button asChild size="lg" variant="surface"><a href={LINKS.repo} onClick={() => window.umami?.track("github-star", { repo: LINKS.repo.replace("https://github.com/", ""), location: "download_section" })} rel="noreferrer" target="_blank"><Star className="size-4 text-signal-amber" /> Star on GitHub</a></Button>
              <Button onClick={handleCopyLink} size="lg" type="button" variant="surface"><Copy className="size-4" /> Copy link</Button>
            </div>
            <div className="mx-auto mt-8 grid max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-3" data-download-list>
              {chips.map((chip) => {
                const note = [chip.badge, chip.requirement].filter(Boolean).join(" · ");
                return chip.available ? (
                  <a className="flex items-center justify-between rounded-xl border border-brand-homun/35 bg-background/70 px-4 py-2.5 text-left transition-colors hover:border-brand-homun" data-analytics-download-source="download_selector" data-download-platform={chip.platform} href={RELEASES_PAGE_URL} key={chip.platform} onClick={(event) => start(event, chip.platform)}>
                    <div><div className="text-sm font-semibold text-foreground">{chip.label}</div>{note && <div className="font-mono text-[11px] text-brand-homun">{note}</div>}</div>
                    <Check className="size-4 text-brand-homun" />
                  </a>
                ) : (
                  <div className="flex items-center justify-between rounded-xl border border-border bg-background/50 px-4 py-2.5 text-left" key={chip.platform}>
                    <div><div className="text-sm font-semibold text-foreground">{chip.label}</div><div className="font-mono text-[11px] text-muted-foreground">not yet</div></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
