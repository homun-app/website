import { useState } from "react";
import { ChevronDown, Copy, Download, Star } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LINKS } from "@/data/homun-content";
import { HeroFilm } from "@/components/homun/HeroFilm";
import { WorkflowCanvas } from "@/components/homun/WorkflowCanvas";
import {
  RELEASES_PAGE_URL,
  SITE_URL,
  platformChips,
  shareSiteLink,
  useDownloadClick,
  useDownloadOffer,
  type DownloadOffer,
} from "@/lib/downloads";

const FILM_COPY = {
  label: "Film with music, forty seconds. A baker, a woodworker, an insurance broker and a shopkeeper go on with their work while their bots compare suppliers, draft a quote, put three offers side by side and prepare an order, which leaves only after a click on Send. It ends with the words: Your bots. Your data. Your call.",
  play: "Play the film",
  pause: "Pause the film",
  unmute: "Turn on the music",
  mute: "Turn off the music",
};

/**
 * The home hero: the film first, then title and download. An island: the film, the download
 * menu and the canvas. The download follows the release on offer (see @/lib/downloads): the button
 * fetches the installer that fits this computer, the menu opens when none does.
 */
export function HomeHero({ offer: buildOffer }: { offer: DownloadOffer }) {
  const { offer, label } = useDownloadOffer(buildOffer);
  const [chooserOpen, setChooserOpen] = useState(false);
  const { busy, start } = useDownloadClick(buildOffer, () => setChooserOpen(true));
  const chips = platformChips(offer);

  const shareLink = async () => {
    const result = await shareSiteLink();
    if (result === "copied") toast.success("Link copied: open it on your computer");
    else if (result === "failed") toast.info(SITE_URL);
  };

  return (
    <section className="hero-atmosphere hf-hero relative overflow-hidden" id="hero">
      <div className="hf-frame"><HeroFilm base="/homun/monitor" copy={FILM_COPY} glow tall /></div>
      <div className="hf-words mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-brand-homun">
            Open source · Apache-2.0 · Local-first
          </p>
          <h1 className="text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.05em] text-foreground sm:text-6xl lg:text-[4.5rem]">
            Your bot team.
            <span className="mt-1 block text-brand-homun">On your computer.</span>
          </h1>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center">
              <Button asChild className="rounded-r-none" size="lg" variant="signal">
                <a
                  aria-busy={busy || undefined}
                  data-analytics-download-source="hero"
                  data-homun-download
                  href={RELEASES_PAGE_URL}
                  onClick={(event) => start(event)}
                >
                  <Download className="size-4" /> {busy ? "Finding the latest installer…" : label}
                </a>
              </Button>
              <DropdownMenu onOpenChange={setChooserOpen} open={chooserOpen}>
                <DropdownMenuTrigger asChild>
                  <Button
                    aria-label="Other platforms"
                    className="rounded-l-none border-l border-foreground/10 px-2.5"
                    data-download-chooser
                    size="lg"
                    variant="signal"
                  >
                    <ChevronDown className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-60 rounded-xl bg-popover p-1.5 shadow-[var(--shadow-panel)]" data-download-list>
                  {chips.map((chip) =>
                    chip.available ? (
                      <DropdownMenuItem asChild className="rounded-lg" key={chip.platform}>
                        <a
                          className="flex items-center justify-between"
                          data-analytics-download-source="download_selector"
                          data-download-platform={chip.platform}
                          href={RELEASES_PAGE_URL}
                          onClick={(event) => start(event, chip.platform)}
                        >
                          <span>{chip.label}{chip.requirement && ` · ${chip.requirement}`}</span>
                          {chip.badge && <span className="font-mono text-[11px] text-brand-homun">{chip.badge}</span>}
                        </a>
                      </DropdownMenuItem>
                    ) : (
                      <DropdownMenuItem className="rounded-lg" disabled key={chip.platform}>
                        <span className="flex w-full items-center justify-between"><span>{chip.label}</span><span className="font-mono text-[11px] text-muted-foreground">not yet</span></span>
                      </DropdownMenuItem>
                    ),
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild className="rounded-lg">
                    <a href={RELEASES_PAGE_URL} rel="noreferrer" target="_blank">All releases on GitHub</a>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="rounded-lg" onClick={shareLink}>
                    <Copy className="mr-2 size-3.5" /> Share or copy the link
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <Button asChild size="lg" variant="surface">
              <a
                href={LINKS.repo}
                onClick={() => window.umami?.track("github-star", { repo: LINKS.repo.replace("https://github.com/", ""), location: "hero" })}
                rel="noreferrer"
                target="_blank"
              >
                <Star className="size-4 text-signal-amber" /> Star on GitHub
              </a>
            </Button>
          </div>

          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground" data-hero-platforms>
            {chips.map((chip, index) => (
              <span className="contents" key={chip.platform}>
                {index > 0 && <span aria-hidden="true">·</span>}
                <span className="whitespace-nowrap">
                  {chip.label}
                  {chip.badge === "beta" && <> <span className="text-brand-homun">beta</span></>}
                  {chip.badge === "not yet" && " not yet"}
                  {chip.requirement && ` (${chip.requirement})`}
                </span>
              </span>
            ))}
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Give each bot one job. It works with your apps and in a computer apart from yours,
            remembers what matters, and asks before anything goes out. Any model, even fully local.
          </p>
        </div>

        <WorkflowCanvas />
      </div>
    </section>
  );
}
