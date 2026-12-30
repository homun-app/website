/**
 * The /totum page, 1:1 with the Lovable route, split at its islands (see
 * src/pages/totum.astro). Media live in public/totum/.
 */
import { useEffect, useRef } from "react";
import { BellRing, Check, KeyRound, Laptop, ShieldCheck, Smartphone, Touchpad } from "lucide-react";
import { PageCta, ProductHero, SectionIntro } from "@/components/homun/ProductPage";
import { TotumApprovalDemo } from "@/components/homun/ProductVisuals";
import { HorizontalRoadmap } from "@/components/homun/HorizontalRoadmap";

const MEDIA = {
  connectedAis: "/totum/totum-connected-ais-cut.mp4",
  assembly: "/totum/totum-hardware-assembly.mp4",
  assembled: "/totum/totum-hardware-assembled.png",
  exploded: "/totum/totum-hardware-exploded.png",
  interaction: "/totum/totum-hardware-interaction.png",
} as const;

const FEATURES = [
  { icon: Laptop, eyebrow: "Agent-agnostic", title: "Every AI tool, one inbox", text: "Monitor Claude Code, Codex, Gemini CLI, Cursor, OpenCode, GitHub Copilot, and Homun together—no matter which computer they run on." },
  { icon: ShieldCheck, eyebrow: "Rust daemon", title: "Per-account isolation by design", text: "totum-daemon runs unprivileged per OS user on macOS, Linux, and Windows, with an embedded redb journal, strict ACLs, and out-of-process adapters." },
  { icon: Smartphone, eyebrow: "Android & iOS", title: "Built for Cover, Full, and Flex", text: "The Flutter Android/iOS client adapts from quick cover-screen triage swipes to full multi-pane timelines and file diffs on phones and foldables." },
  { icon: KeyRound, eyebrow: "Zero-trust policy", title: "Never trust an agent’s risk label", text: "The hub enforces effective risk classes locally. High-risk commands always require explicit confirmation and deduplicated receipts." },
] as const;

const STATES = [
  ["▲", "Approval", "Action paused — needs your explicit OK"],
  ["☒", "Error", "Runtime or adapter failure reported"],
  ["○", "Input", "Agent is waiting for a reply"],
  ["●", "Working", "Actively executing a task"],
  ["✓", "Done", "Finished cleanly"],
  ["‖", "Paused", "Suspended by user or policy"],
  ["◌", "Offline", "Host or adapter unreachable"],
] as const;

const IMPLEMENTED = [
  { code: "D1–D3", title: "Per-account OS isolation & autostart", text: "Strict owner/ACL verification across macOS, Linux, and Windows, atomic config store, and exclusive state lock." },
  { code: "D4 & D7", title: "Embedded redb journal & registry", text: "Epoch-tracked event journal, snapshots, retention floors, and deterministic adapter lifecycle reconciliation." },
  { code: "D5 & M3", title: "Local admin & controller channels", text: "Peer-UID verified Unix sockets and SID-protected named pipes with watch, decide, and reply CLI." },
  { code: "D8–D10", title: "Policy authz, cursors & redacted logs", text: "Hierarchical grants, idempotent command dispatch, opaque stream cursors, and prompt-free diagnostic logs." },
  { code: "D11–D13", title: "Hub identity, QR pairing & pinned TLS channel", text: "A software hub key with an explicit reset, SPAKE2+ pairing from a QR code, and a resident mutual TLS 1.3 controller channel with a pinned certificate." },
  { code: "M1–M7", title: "Claude Code adapter & live approvals", text: "Normalized Claude Code sessions, approvals, input replies, and background runs supervised by the resident hub." },
] as const;

const UPCOMING = [
  { phase: "Phase 4", title: "More Product Adapters", text: "Codex, Gemini CLI, Cursor, and Homun on the same hub model, after Claude Code." },
  { phase: "Phase 5–7", title: "Flutter App Distribution & Relay", text: "The Android and iOS client on the pinned TLS channel, then an untrusted E2EE relay fallback." },
] as const;

function useAmbientVideoRef() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!video || !reduceMotion) return;
    const apply = () => {
      if (reduceMotion.matches) {
        video.pause();
        return;
      }
      try {
        const started = video.play();
        if (started && typeof started.catch === "function") started.catch(() => undefined);
      } catch {
        // Autoplay is unavailable in this environment.
      }
    };
    apply();
    reduceMotion.addEventListener("change", apply);
    return () => reduceMotion.removeEventListener("change", apply);
  }, []);

  return videoRef;
}

export function TotumHero() {
  return (
    <ProductHero
      description="Monitor and approve Claude Code, Codex, Gemini CLI, Cursor, OpenCode, GitHub Copilot, and Homun from one Android and iOS app designed for phones and foldables. No Homun account required."
      eyebrow="Android · iOS · Foldables"
      primaryHref="#totum-waitlist"
      primaryLabel="Join the waitlist"
      product="totum"
      secondaryHref="/totum/download/"
      secondaryLabel="Download for Mac"
      title={<>Every AI tool,<span className="block text-brand-totum">one inbox.</span></>}
    >
      <TotumApprovalDemo />
    </ProductHero>
  );
}

/** Hydrated: pauses the ambient video under prefers-reduced-motion. */
export function TotumVideoBand() {
  const videoRef = useAmbientVideoRef();

  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-surface-1" id="totum-video">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:min-h-[82svh] lg:grid-cols-12 lg:items-stretch lg:gap-16 lg:py-0">
        <div className="flex flex-col justify-center lg:col-span-6">
          <SectionIntro
            eyebrow="Totum in motion"
            title="All your AI. Right here."
            description="Claude, ChatGPT, Cursor, ZCode, Codex, Gemini CLI and Homun. Follow their work, review a request and approve it from your phone."
          />
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-brand-totum">Android · iOS · Foldables</p>
          <p className="mt-10 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Totum app · Companion concept</p>
        </div>
        <div className="flex justify-center lg:col-span-5 lg:col-start-8 lg:items-stretch">
          <video
            aria-hidden="true"
            autoPlay
            className="h-[68svh] w-auto max-w-full rounded-[2rem] object-cover lg:h-full"
            disablePictureInPicture
            loop
            muted
            playsInline
            preload="auto"
            ref={videoRef}
            src={MEDIA.connectedAis}
            tabIndex={-1}
          />
        </div>
      </div>
    </section>
  );
}

/** Hydrated: pauses the assembly video under prefers-reduced-motion. */
export function TotumHardware() {
  const assemblyVideoRef = useAmbientVideoRef();

  return (
    <section className="border-b border-border bg-background py-24 sm:py-28" id="totum-hardware">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionIntro eyebrow="Hardware concept" title="A physical window into your agents." description="The Totum companion concept connects with the app to surface notifications and make interactions immediate, even when your phone is across the room." />
          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3"><BellRing className="mt-0.5 size-5 shrink-0 text-brand-totum" /><div><h3 className="text-sm font-semibold text-foreground">Ambient notifications</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">See when an agent needs attention without opening another dashboard.</p></div></div>
            <div className="flex items-start gap-3"><Touchpad className="mt-0.5 size-5 shrink-0 text-brand-totum" /><div><h3 className="text-sm font-semibold text-foreground">Direct interaction</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">A tactile companion for quick actions alongside the mobile app.</p></div></div>
          </div>
        </div>
        <figure className="overflow-hidden rounded-3xl border border-border bg-surface-1 shadow-sm lg:col-span-7">
          <video
            aria-label="Illustrated assembly animation of the Totum hardware companion concept"
            autoPlay
            className="aspect-video w-full object-cover"
            disablePictureInPicture
            loop
            muted
            playsInline
            poster={MEDIA.assembled}
            preload="auto"
            ref={assemblyVideoRef}
            src={MEDIA.assembly}
          />
          <figcaption className="border-t border-border bg-card px-5 py-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Totum companion · illustrated assembly concept</figcaption>
        </figure>
      </div>

      <div className="mx-auto mt-10 grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2">
        <figure className="overflow-hidden rounded-3xl border border-border bg-surface-1 shadow-sm">
          <img alt="Illustrated exploded view of the Totum companion showing aluminum bezel, e-ink display, LED halo ring, PCB with wireless coil, and stealth base" className="aspect-video w-full object-cover" loading="lazy" src={MEDIA.exploded} />
          <figcaption className="border-t border-border bg-card px-5 py-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Exploded layers · bezel, e-ink, LED halo, PCB &amp; base</figcaption>
        </figure>
        <figure className="overflow-hidden rounded-3xl border border-border bg-surface-1 shadow-sm">
          <img alt="Illustrated hand tapping the Totum companion beside a smartphone showing the Totum mobile app" className="aspect-video w-full object-cover" loading="lazy" src={MEDIA.interaction} />
          <figcaption className="border-t border-border bg-card px-5 py-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Touch interaction · paired with the Totum mobile app</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function TotumFeaturesAndStates() {
  return (
    <>
      <section className="bg-background py-24 sm:py-28" id="totum-features">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionIntro centered description="A local control layer for agents running across different tools and computers, with explicit policy at the hub." eyebrow="Unified control" title="All your agents. One place." />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {FEATURES.map((feature) => (
              <article className="panel-surface rounded-2xl p-6 sm:p-8" key={feature.title}>
                <feature.icon className="size-5 text-brand-totum" />
                <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-brand-totum">{feature.eyebrow}</p>
                <h3 className="mt-3 text-2xl font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-1/60 py-24 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionIntro eyebrow="One operational language" title="Know what every agent needs." description="A compact set of states makes approvals, errors, input requests, and progress readable at a glance—even on a cover screen." /></div>
          <div className="panel-surface overflow-hidden rounded-2xl lg:col-span-7">
            {STATES.map(([symbol, title, text]) => (
              <div className="flex items-center gap-4 border-b border-border p-4 last:border-b-0" key={title}>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-2 font-mono text-sm text-brand-totum">{symbol}</span>
                <div><h3 className="text-sm font-semibold text-foreground">{title}</h3><p className="mt-0.5 text-xs text-muted-foreground">{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** Hydrated: the arrow buttons of the two horizontal roadmaps. */
export function TotumRoadmaps() {
  return (
    <>
      <section className="border-t border-border bg-background py-24 sm:py-28" id="totum-roadmap">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionIntro eyebrow="Implemented in totum-daemon" title="The local foundation is already real." />
          <HorizontalRoadmap label="Totum">
            {IMPLEMENTED.map((item) => (
              <article className="rounded-2xl border border-border bg-card p-6" key={item.code}>
                <span className="font-mono text-xs text-brand-homun">{item.code}</span>
                <h3 className="mt-3 text-xl font-semibold text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </HorizontalRoadmap>
        </div>
      </section>

      <section className="border-t border-border bg-surface-1/60 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionIntro eyebrow="Upcoming roadmap" title="From local daemon to control anywhere." />
          <HorizontalRoadmap label="Totum">
            {UPCOMING.map((item) => (
              <article className="panel-surface rounded-2xl p-6" key={item.phase}>
                <span className="font-mono text-xs text-brand-totum">{item.phase}</span>
                <h3 className="mt-3 text-xl font-semibold text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                <Check className="mt-6 size-4 text-brand-totum" />
              </article>
            ))}
          </HorizontalRoadmap>
        </div>
      </section>
    </>
  );
}

export function TotumCta() {
  return (
    <PageCta
      product="totum"
      description="Join the mobile waitlist, explore the open-source Rust daemon, or suggest what you want to control next."
      primaryHref="#totum-waitlist"
      primaryLabel="Join the Totum waitlist"
      secondaryHref="https://github.com/homun-app/totum-daemon"
      secondaryLabel="Open Totum on GitHub"
      title="Your agents, under your control."
    />
  );
}
