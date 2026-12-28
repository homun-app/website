import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { CLIPS_VERSION, clip } from "../../data/engramma-clips";

// The tour of the app: clips of the released app on a memory of 133 notes,
// recorded by scripts/capture/app-demo/record.mjs. One clip plays at a time;
// at its end the next tab starts, so the tour runs through on its own.
export const ENGRAMMA_TOUR = [
  { id: "map", tab: "Memory", title: "Your memory, from the first look", text: "Start from a search or from a topic. The graph shows your notes and documents, and how a topic links to the others." },
  { id: "search", tab: "Search", title: "The right note, out of all of them", text: "Ask in your own words. “Anything Marco can’t have at dinner?” finds his allergy, though the note never says “can’t have”, and tells you why it matched." },
  { id: "documents", tab: "Documents", title: "The clause, not just the file", text: "The same search reads your PDFs, Office files, web pages and text. Open a citation and you are on the passage it comes from." },
  { id: "time", tab: "Time", title: "What was true, and when", text: "Today Claudio lives in Milan. Move the date back to May and the answers are the ones of May, when it was Turin. Old facts are closed, not lost." },
  { id: "decide", tab: "Decide", title: "Assistants propose, you decide", text: "What Claude, Cursor or ChatGPT want to remember waits for you, with the reason and, for a correction, what it replaces." },
  { id: "grants", tab: "Permissions", title: "Each assistant does only what you allow", text: "Read, propose or write, memory by memory: for 24 hours, 7 days or until you revoke it. A connected assistant follows the change from its next call, with no restart." },
] as const;

/** Hydrated: the tabs and the clips. */
export function EngrammaTour() {
  const [active, setActive] = useState(0);
  const [still, setStill] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const video = useRef<HTMLVideoElement>(null);
  const retries = useRef(0);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(query.matches);
    const changed = () => setStill(query.matches);
    query.addEventListener("change", changed);
    return () => query.removeEventListener("change", changed);
  }, []);

  // A new tab plays its clip from the start; with reduced motion nothing plays by itself.
  // No autoplay in the markup: it would start before the page knows the preference.
  useEffect(() => {
    const clip = video.current;
    if (!clip) return;
    retries.current = 0;
    clip.currentTime = 0;
    if (still) clip.pause();
    else void clip.play().catch(() => {});
  }, [active, still]);

  // A busy hardware decoder can fail on a sound file: load it again, a few times.
  const retry = () => {
    const clip = video.current;
    if (!clip || retries.current >= 5) return;
    retries.current += 1;
    clip.load();
    if (!still) void clip.play().catch(() => {});
  };
  const choose = (index: number, focus = false) => {
    const next = (index + ENGRAMMA_TOUR.length) % ENGRAMMA_TOUR.length;
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  };
  const keys = (event: KeyboardEvent<HTMLButtonElement>) => {
    const moves: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: ENGRAMMA_TOUR.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    choose(moves[event.key], true);
  };
  const scene = ENGRAMMA_TOUR[active];

  return (
    <section className="border-t border-border bg-surface-1/60 py-20 sm:py-24" id="engramma-tour">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary">The app</p>
          <h2 className="mt-3 text-3xl font-semibold text-foreground sm:text-5xl">See what it remembers, and why.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Run <code className="font-mono text-foreground">engramma app</code> and your memory opens in the browser, on this computer only. The clips below are {CLIPS_VERSION}, on a made-up memory of 133 notes and 3 documents.
          </p>
        </div>

        <div aria-label="The Engramma app" className="mt-10 flex gap-1 overflow-x-auto border-b border-border" role="tablist">
          {ENGRAMMA_TOUR.map((item, index) => (
            <button
              aria-controls="engramma-tour-panel"
              aria-selected={index === active}
              className={`-mb-px shrink-0 border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${index === active ? "border-brand-engramma text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
              id={`engramma-tour-${item.id}`}
              key={item.id}
              onClick={() => choose(index)}
              onKeyDown={keys}
              ref={(element) => { tabs.current[index] = element; }}
              role="tab"
              tabIndex={index === active ? 0 : -1}
              type="button"
            >
              {item.tab}
            </button>
          ))}
        </div>

        <div aria-labelledby={`engramma-tour-${scene.id}`} className="mt-6 grid items-start gap-8 lg:grid-cols-12" id="engramma-tour-panel" role="tabpanel">
          <div className="lg:col-span-4">
            <h3 className="text-2xl font-semibold text-foreground">{scene.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{scene.text}</p>
          </div>
          <figure className="overflow-hidden rounded-2xl border border-border bg-card lg:col-span-8">
            <video
              aria-label={`${scene.title}: a clip of the Engramma app`}
              className="block h-auto w-full"
              controls={still}
              height={1000}
              key={scene.id}
              muted
              onError={retry}
              onEnded={() => { if (!still) choose(active + 1); }}
              playsInline
              poster={clip(`tour/${scene.id}.jpg`)}
              preload="metadata"
              ref={video}
              src={clip(`tour/${scene.id}.webm`)}
              width={1600}
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
