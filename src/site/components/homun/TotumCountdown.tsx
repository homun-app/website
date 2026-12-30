import { useEffect, useState } from "react";
import { TOTUM_RELEASE, totumReleaseDay, totumReleaseTime } from "../../../data/totum-release.mjs";
import { TOTUM_COPY, type Lang } from "@/data/totum-content";

const MINUTE = 60_000;

/**
 * The date is in the page itself; only the numbers need JavaScript, because a static page
 * does not know today's date. Nothing is announced while it ticks: a screen reader reads
 * the date, not a number that changes every minute.
 */
export function TotumCountdown({ lang }: { lang: Lang }) {
  const copy = TOTUM_COPY[lang].countdown;
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setLeft(totumReleaseTime() - Date.now());
    tick();
    const timer = setInterval(tick, 10_000);
    return () => clearInterval(timer);
  }, []);

  const minutes = left === null ? null : Math.ceil(left / MINUTE);
  const message = TOTUM_RELEASE.out ? copy.out : minutes !== null && minutes <= 0 ? copy.soon : null;
  const numbers = minutes === null ? [null, null, null] : [Math.floor(minutes / 1440), Math.floor(minutes / 60) % 24, minutes % 60];

  return (
    <div className="rounded-3xl bg-foreground p-6 text-background sm:p-7" id="totum-countdown">
      <p className="text-sm text-background/70">{copy.label}</p>
      <p className="mt-1 font-display text-2xl font-semibold tracking-tight">
        <time dateTime={TOTUM_RELEASE.date}>{totumReleaseDay(lang)}</time>
      </p>
      {message ? (
        <p className="mt-5 font-display text-4xl font-semibold text-brand-totum-bright">{message}</p>
      ) : (
        <div aria-hidden="true" className="mt-5 grid max-w-sm grid-cols-3 gap-2">
          {numbers.map((value, index) => (
            <div key={copy.units[index]}>
              <span className="block font-display text-5xl font-semibold tabular-nums tracking-tight text-brand-totum-bright sm:text-6xl">
                {value === null ? "–" : index === 0 ? value : String(value).padStart(2, "0")}
              </span>
              <span className="mt-1 block text-sm text-background/70">{copy.units[index]}</span>
            </div>
          ))}
        </div>
      )}
      {TOTUM_RELEASE.out ? (
        <a className="mt-5 inline-block text-sm underline underline-offset-4" href={lang === "it" ? "/it/totum/download/" : "/totum/download/"}>{copy.download}</a>
      ) : (
        <p className="mt-5 text-sm leading-relaxed text-background/70">{copy.note}</p>
      )}
    </div>
  );
}
