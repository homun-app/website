import { useEffect, useRef, useState } from "react";
import { clip } from "../../data/engramma-clips";

// The demonstration below the opening, and nothing else: the cut carries its own
// words (the intro, "1 · Claude proposes", "2 · You decide", "3 · ChatGPT
// remembers", the outro; scripts/capture/app-demo/VIDEO.md). The band is the
// colour of the video's own background, so the clip has no box around it.
// It plays muted while half of it is on screen and stops when it leaves; a
// small button pauses it. With reduced motion it waits, with its own controls.
export const ENGRAMMA_VIDEO = {
  src: clip("promo/across-assistants.mp4"),
  poster: clip("promo/across-assistants.jpg"),
} as const;

// The browser draws the video's background a shade off the page's: the edges
// fade out, so no box shows where the clip ends.
const FEATHER = "linear-gradient(to right, transparent, #000 4%, #000 96%, transparent), linear-gradient(to bottom, transparent, #000 6%, #000 94%, transparent)";
const EDGES = { maskImage: FEATHER, WebkitMaskImage: FEATHER, maskComposite: "intersect", WebkitMaskComposite: "source-in" } as const;

export function EngrammaVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);
  const [paused, setPaused] = useState(true);
  // Paused by the visitor: scrolling back does not start it again.
  const held = useRef(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(query.matches);
    const changed = () => setStill(query.matches);
    query.addEventListener("change", changed);
    return () => query.removeEventListener("change", changed);
  }, []);

  // No autoplay in the markup: it would start before the page knows the preference.
  useEffect(() => {
    const clip = video.current;
    if (!clip || still) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !held.current) void clip.play().catch(() => {});
        else if (!entry.isIntersecting) clip.pause();
      },
      { threshold: 0.5 },
    );
    watcher.observe(clip);
    return () => watcher.disconnect();
  }, [still]);

  const toggle = () => {
    const clip = video.current;
    if (!clip) return;
    held.current = !clip.paused;
    if (clip.paused) void clip.play().catch(() => {});
    else clip.pause();
  };

  return (
    <section aria-labelledby="engramma-video-title" className="bg-[#181816] pt-10 pb-6 sm:pt-14 sm:pb-8" id="engramma-video">
      <h2 className="sr-only" id="engramma-video-title">One memory for every assistant: Claude proposes, you decide, ChatGPT remembers</h2>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <video
          aria-label="Claude proposes a correction, you accept it in the Engramma app, ChatGPT answers with it. Recorded on a Mac with the released apps, on a memory of made-up notes."
          className="block h-auto w-full"
          controls={still}
          height={720}
          loop={!still}
          muted
          onPause={() => setPaused(true)}
          onPlay={() => setPaused(false)}
          playsInline
          poster={ENGRAMMA_VIDEO.poster}
          preload="metadata"
          ref={video}
          src={ENGRAMMA_VIDEO.src}
          style={EDGES}
          width={1280}
        />
        {!still && (
          <div className="mt-2 flex justify-end">
          <button
            aria-label={paused ? "Play the video" : "Pause the video"}
            className="flex size-9 items-center justify-center rounded-full bg-[#F4F1EE]/10 text-[#F4F1EE]/80 transition-colors hover:bg-[#F4F1EE]/20 hover:text-[#F4F1EE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#A5B6FF]"
            onClick={toggle}
            type="button"
          >
            {paused ? (
              <svg aria-hidden fill="currentColor" height="14" viewBox="0 0 14 14" width="14"><path d="M3 1.5v11l9.5-5.5z" /></svg>
            ) : (
              <svg aria-hidden fill="currentColor" height="14" viewBox="0 0 14 14" width="14"><path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" /></svg>
            )}
          </button>
          </div>
        )}
      </div>
    </section>
  );
}
