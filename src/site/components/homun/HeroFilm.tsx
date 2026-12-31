/**
 * The film that opens a page (/ and /totum/). The cover is a picture, so the page opens at once;
 * the film is fetched after it and plays muted, in a loop, only while it is on screen.
 * It waits for a click when the visitor asked for less movement or less data.
 * With a second framing (`tall`), upright screens get that one.
 */
import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

const UPRIGHT = "(orientation: portrait)";

export type FilmCopy = { label: string; play: string; pause: string; unmute: string; mute: string };

/**
 * `base` is the path of the files: <base>-wide.mp4 and .webp, plus <base>-tall.* when `tall`.
 * A new cut needs a new name: Cloudflare and browsers keep a file for hours under the old one.
 * `glow` paints the picture, blurred, behind the film where the page's style shows it: the home
 * does on upright screens, to colour the strip under the header.
 */
export function HeroFilm({ base, copy, tall = false, glow = false }: { base: string; copy: FilmCopy; tall?: boolean; glow?: boolean }) {
  const file = (upright: boolean) => `${base}-${tall && upright ? "tall" : "wide"}.mp4`;
  const video = useRef<HTMLVideoElement>(null);
  const cover = useRef<HTMLImageElement>(null);
  const light = useRef<HTMLCanvasElement>(null);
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
      if (!tall || !film.src) return;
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

  // Ten tiny frames a second are enough: the style blurs them.
  useEffect(() => {
    const paint = () => {
      const from = shown ? video.current : cover.current;
      const to = light.current;
      if (from && to?.offsetWidth) to.getContext("2d")?.drawImage(from, 0, 0, to.width, to.height);
    };
    if (!glow) return;
    const image = cover.current;
    if (image?.complete) paint();
    else image?.addEventListener("load", paint, { once: true });
    const timer = playing ? setInterval(paint, 100) : undefined;
    return () => {
      clearInterval(timer);
      image?.removeEventListener("load", paint);
    };
  }, [glow, playing, shown]);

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
      {glow && <canvas aria-hidden="true" className="tf-glow" height={18} ref={light} width={32} />}
      <picture>
        {tall && <source height={810} media={UPRIGHT} srcSet={`${base}-tall.webp`} width={720} />}
        <img alt="" className="tf-picture" fetchPriority="high" height={1080} ref={cover} src={`${base}-wide.webp`} width={1920} />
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
