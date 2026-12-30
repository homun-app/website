/**
 * The film behind the opening of /totum/. The cover is a picture, so the page opens at once;
 * the film is fetched after it and plays muted, in a loop, only while it is on screen.
 * It waits for a click when the visitor asked for less movement or less data.
 * Two framings (public/totum/app/film-*.mp4): wide, and an almost square one for upright
 * screens, where the wide one would cut hands and devices.
 */
import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { TOTUM_COPY, type Lang } from "@/data/totum-content";

const UPRIGHT = "(orientation: portrait)";
const file = (upright: boolean) => `/totum/app/film-${upright ? "tall" : "wide"}.mp4`;

export function TotumFilm({ lang }: { lang: Lang }) {
  const copy = TOTUM_COPY[lang].film;
  const video = useRef<HTMLVideoElement>(null);
  /** The visitor paused it: scrolling back must not start it again. */
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [shown, setShown] = useState(false);
  const [sound, setSound] = useState(false);

  const start = () => {
    const film = video.current;
    if (!film) return;
    if (!film.src) film.src = file(matchMedia(UPRIGHT).matches);
    // Refused by the browser, e.g. in low power mode: the cover and the play button stay.
    film.play().catch(() => {});
  };

  useEffect(() => {
    const film = video.current;
    if (!film) return;
    film.muted = true;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    stopped.current = matchMedia("(prefers-reduced-motion: reduce)").matches || saveData === true;

    let onScreen = true;
    const update = () => {
      if (onScreen && !stopped.current) start();
      else film.pause();
    };
    const seen = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); }, { threshold: 0.15 });
    const observe = () => seen.observe(film);
    if (document.readyState === "complete") observe();
    else addEventListener("load", observe, { once: true });

    const upright = matchMedia(UPRIGHT);
    const turn = () => {
      if (!film.src) return;
      const time = film.currentTime;
      film.src = file(upright.matches);
      film.currentTime = time;
      update();
    };
    upright.addEventListener("change", turn);
    return () => {
      seen.disconnect();
      removeEventListener("load", observe);
      upright.removeEventListener("change", turn);
    };
  }, []);

  const toggle = () => {
    stopped.current = playing;
    if (playing) video.current?.pause();
    else start();
  };
  const toggleSound = () => {
    const film = video.current;
    if (!film) return;
    film.muted = sound;
    setSound(!sound);
    if (!sound && film.paused) { stopped.current = false; start(); }
  };

  return (
    <div className="tf-film">
      <picture>
        <source height={810} media={UPRIGHT} srcSet="/totum/app/film-tall.webp" width={720} />
        <img alt="" className="tf-picture" fetchPriority="high" height={1080} src="/totum/app/film-wide.webp" width={1920} />
      </picture>
      <video aria-label={copy.label} className="tf-picture tf-video" data-shown={shown} loop muted onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} onPlaying={() => setShown(true)} playsInline preload="none" ref={video} />
      <div className="tf-shade" />
      <div className="tf-controls">
        <button className="tf-button" onClick={toggleSound} type="button">
          {sound ? <Volume2 aria-hidden="true" className="size-5" /> : <VolumeX aria-hidden="true" className="size-5" />}
          <span>{sound ? copy.mute : copy.unmute}</span>
        </button>
        <button aria-label={playing ? copy.pause : copy.play} className="tf-button tf-round" onClick={toggle} type="button">
          {playing ? <Pause aria-hidden="true" className="size-5" /> : <Play aria-hidden="true" className="size-5" />}
        </button>
      </div>
    </div>
  );
}
