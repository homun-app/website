/**
 * The object of "An idea for later", drawn in the page: it rests on the desk, then turns to
 * you when an agent waits. Colours, ring and words follow the Totum watch app (Anello.kt).
 * The movement is all in styles/totum-object.css; here there is only the pause button.
 */
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { TOTUM_COPY, type Lang } from "@/data/totum-content";

const LAYERS = Array.from({ length: 14 }, (_, i) => i);
const STATES = ["work", "wait", "done"] as const;

export function TotumObject({ lang }: { lang: Lang }) {
  const copy = TOTUM_COPY[lang].concept;
  const [paused, setPaused] = useState(false);
  return (
    <div className="totum-object relative aspect-square w-full overflow-hidden rounded-3xl border border-border sm:aspect-video" data-paused={paused}>
      <div aria-label={copy.label} className="absolute inset-0" role="img">
        {STATES.map((state) => <span className={`to-glow to-${state}`} key={state} />)}
        <span className="to-shadow" />
        <div className="to-stage">
          <div className="to-body">
            {LAYERS.map((i) => <span className="to-layer" key={i} style={{ transform: `translateZ(${i * 1.5 - 21}px)` }} />)}
            <svg aria-hidden="true" className="to-face" viewBox="0 0 480 480">
              <defs>
                {STATES.map((state) => (
                  <radialGradient cx="240" cy="240" gradientUnits="userSpaceOnUse" id={`to-in-${state}`} key={state} r="232">
                    <stop className={`to-stop-${state}`} offset=".64" stopOpacity="0" />
                    <stop className={`to-stop-${state}`} offset=".95" stopOpacity=".5" />
                  </radialGradient>
                ))}
              </defs>
              <circle cx="240" cy="240" fill="#000" r="240" />
              {STATES.map((state) => (
                <g className={`to-${state}`} key={state}>
                  <g className="to-ring">
                    <circle cx="240" cy="240" fill={`url(#to-in-${state})`} r="226" />
                    <circle className={`to-stroke-${state}`} cx="240" cy="240" fill="none" r="225" strokeWidth="19" />
                  </g>
                </g>
              ))}
              <g className="to-scene to-s1"><text className="to-number" x="240" y="268">2</text><text className="to-line" x="240" y="340">{copy.screen.working}</text></g>
              <g className="to-scene to-s2"><text className="to-number" x="240" y="268">1</text><text className="to-line" x="240" y="340">{copy.screen.waiting}</text></g>
              <g className="to-scene to-s3">
                <text className="to-small" x="240" y="108">Claude Code</text>
                <text className="to-small" x="240" y="150">{copy.screen.job}</text>
                <text className="to-ask" x="240" y="212">{copy.screen.ask[0]}</text>
                <text className="to-ask" x="240" y="260">{copy.screen.ask[1]}</text>
                <rect className="to-key to-yes" height="88" rx="44" width="150" x="84" y="300" /><text className="to-line" x="159" y="357">{copy.screen.yes}</text>
                <rect className="to-key" height="88" rx="44" width="150" x="246" y="300" /><text className="to-line" x="321" y="357">{copy.screen.no}</text>
              </g>
              <g className="to-scene to-s4"><path className="to-check" d="M168 246l50 50L312 192" /></g>
              <g className="to-scene to-s5"><text className="to-number" x="240" y="268">1</text><text className="to-line" x="240" y="340">{copy.screen.done}</text></g>
            </svg>
          </div>
        </div>
      </div>
      <button aria-label={paused ? copy.play : copy.pause} className="to-pause absolute bottom-3 right-3 grid size-10 place-items-center rounded-full border border-border bg-background text-foreground" onClick={() => setPaused(!paused)} type="button">
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
      </button>
    </div>
  );
}
