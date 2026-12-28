/**
 * The /homun page, 1:1 with the Lovable route, split at its islands: the page in
 * src/pages/homun.astro puts TeamSection and HomunRoadmapSection between these parts.
 */
import { ArrowRight, Check, FileText, Globe2, LockKeyhole, Mail, Plug, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { docsHref } from "@/lib/docs-links";
import { LINKS } from "@/data/homun-content";
import { HOMUN_METHOD_STEPS, HOMUN_USE_CASES } from "@/data/homun-product-content";
import { HomunDataSection, HomunModelsSection } from "@/components/homun/HomunSections";
import { PageCta, ProductHero, SectionIntro } from "@/components/homun/ProductPage";
import { HomunAppDemo } from "@/components/homun/ProductVisuals";
import { DownloadLink } from "@/components/homun/DownloadLink";
import type { DownloadOffer } from "@/lib/downloads";

/** The Homun download as the page's primary action, with the label Lovable gave it. */
function HomunDownload({ offer, source }: { offer: DownloadOffer; source: "hero" | "download_section" }) {
  return (
    <Button asChild size="lg" variant="signal">
      <DownloadLink label="Get Homun for your computer" offer={offer} source={source} />
    </Button>
  );
}

const FEATURES = [
  { icon: Mail, title: "It does the work. You press Send.", text: "Replies wait in the chat as drafts: edit them, send them, or discard them. By default nothing leaves without your confirmation.", tag: "Drafts · two accounts, named" },
  { icon: Plug, title: "Connect your apps once.", text: "Notion, Linear or Stripe directly, Gmail, Slack and more than a thousand others through Composio, or any MCP server you add.", tag: "Composio · direct MCP" },
  { icon: Sparkles, title: "Teach it once. It keeps the recipe.", text: "Save how you like something done as a skill, add Claude Code plugins, or import the skills you use in Claude Code, Cursor and Codex.", tag: "Catalog · plugins · imports" },
  { icon: Globe2, title: "No connector? It opens the browser.", text: "The bots’ computer has a browser, files and a terminal. Watch it work, or take control when you want.", tag: "Screen · terminal · files" },
  { icon: LockKeyhole, title: "It asks before it goes too far.", text: "Sending, writing to a service, paying, deleting and acting on your Mac show an approval card first. Reading does not ask, and neither does work inside the bots’ computer.", tag: "Allow · deny · your rules" },
  { icon: FileText, title: "It notices what you repeat.", text: "Homun can suggest a routine, but nothing runs until you say yes. It can start at a set time, or when an email arrives, a file changes or a price moves.", tag: "Routines · your chosen model" },
] as const;

/** Hydrated: its primary action is the Homun download. */
export function HomunHero({ offer }: { offer: DownloadOffer }) {
  return (
      <ProductHero
        description="Give each bot one job. It works with your apps and in a computer apart from yours, remembers what matters, and asks before anything goes out. Any model, even fully local."
        eyebrow="Open source · Apache-2.0"
        primaryAction={<HomunDownload offer={offer} source="hero" />}
        primaryHref={LINKS.releases}
        primaryLabel="Get Homun for your computer"
        product="homun"
        secondaryHref="#homun-method"
        secondaryLabel="See how it works"
        title={<>Your bot team.<span className="block text-brand-homun">On your computer.</span></>}
      >
        <HomunAppDemo />
      </ProductHero>
  );
}

export function HomunMethod() {
  return (
    <>
      <section className="bg-background py-24 sm:py-28" id="homun-method">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionIntro centered description="Every bot follows the same method, whether it sweeps an inbox or plans an offsite." eyebrow="How a bot works" title="One job, five steps, nothing hidden." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {HOMUN_METHOD_STEPS.map((step) => (
              <article className="rounded-2xl border border-border bg-card p-5" key={step.number}>
                <span className="font-mono text-xs text-primary">{step.number} · {step.title}</span>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground">{step.heading}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                <p className="mt-5 border-t border-border pt-3 font-mono text-[10px] leading-relaxed text-muted-foreground">{step.tags}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function HomunMiddle() {
  return (
    <>
      <section className="border-t border-border bg-surface-1/60 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionIntro description="Your apps, your models, your rules. Every bot uses the same local-first foundation." eyebrow="A complete workspace" title="Built to do real work, not just chat." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <article className="panel-surface rounded-2xl p-6" key={feature.title}>
                <feature.icon className="size-5 text-primary" />
                <h3 className="mt-5 text-xl font-semibold leading-snug text-foreground">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
                <p className="mt-5 border-t border-border pt-4 font-mono text-[11px] text-primary">{feature.tag}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-background py-24 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <SectionIntro eyebrow="Memory by Engramma" title="It remembers. And says where from." description="Each bot keeps its own notes, and some can be shared with all of them. Every memory is a note on your computer, with its source and its dates. What a bot writes after reading the web waits for your confirmation." />
            <Button asChild className="mt-6" variant="surface"><a href="/engramma/">Meet Engramma <ArrowRight className="size-4" /></a></Button>
          </div>
          <div className="panel-surface rounded-2xl p-6">
            <p className="text-sm text-muted-foreground">Draft the Acme renewal. 24 months, 8% off.</p>
            <p className="mt-4 rounded-xl bg-primary-soft/35 p-4 text-sm leading-relaxed text-foreground">Careful: Acme only signs annual contracts. You told me on Tuesday, after the call with their CFO. I drafted 12 months with 8% off.</p>
            <ul className="mt-5 space-y-3">
              <li className="flex gap-2 text-sm text-foreground"><Check className="mt-0.5 size-4 shrink-0 text-brand-homun" />Acme only signs annual contracts. <span className="text-muted-foreground">from you · Tue 11 Nov · stated</span></li>
              <li className="flex gap-2 text-sm text-foreground"><Check className="mt-0.5 size-4 shrink-0 text-brand-homun" />The office moved to Milano. <span className="text-muted-foreground">valid since Sep 2026 · replaces “Torino”</span></li>
              <li className="flex gap-2 text-sm text-foreground"><Check className="mt-0.5 size-4 shrink-0 text-signal-amber" />Acme’s CFO is leaving in March. <span className="text-muted-foreground">from a website · waiting for confirmation</span></li>
            </ul>
          </div>
        </div>
      </section>

      <HomunModelsSection />
      <HomunDataSection />

      <section className="border-t border-border bg-surface-1/60 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionIntro centered description="Each one is a sentence you can type into a new bot today." eyebrow="What people use it for" title="One job each. Here are a few." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {HOMUN_USE_CASES.map((item) => (
              <article className="flex flex-col rounded-2xl border border-border bg-card p-6" key={item.label}>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary">{item.label}</p>
                  <span className="font-mono text-[10px] text-muted-foreground">{item.template}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold leading-relaxed text-foreground">“{item.text}”</h3>
                <p className="mt-auto border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">{item.meta}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** Hydrated: its primary action is the Homun download. */
export function HomunCta({ offer }: { offer: DownloadOffer }) {
  return (
    <PageCta
      primaryAction={<HomunDownload offer={offer} source="download_section" />}
      description="Download Homun for macOS on Apple Silicon, signed and notarized. Your bots, chats, routines, Library and memory stay on your computer, and you can save them all to a folder whenever you want."
      primaryHref={LINKS.releases}
      primaryLabel="Get Homun for your computer"
      secondaryHref={docsHref("getting-started")}
      secondaryLabel="Read the getting started guide"
      title="Meet your first bot."
    />
  );
}
