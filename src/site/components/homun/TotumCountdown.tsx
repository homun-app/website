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
    <div className="flex flex-wrap items-end gap-x-6 gap-y-2" id="totum-countdown">
      <p>
        <span className="block text-sm text-white/75">{copy.label}</span>
        <time className="font-display text-xl font-semibold tracking-tight sm:text-2xl" dateTime={TOTUM_RELEASE.date}>{totumReleaseDay(lang)}</time>
      </p>
      {message ? (
        <p className="font-display text-2xl font-semibold text-brand-totum-bright">{message}</p>
      ) : (
        <div aria-hidden="true" className="flex gap-5">
          {numbers.map((value, index) => (
            <p key={copy.units[index]}>
              <span className="font-display text-3xl font-semibold tabular-nums leading-none tracking-tight text-brand-totum-bright sm:text-4xl">
                {value === null ? "–" : index === 0 ? value : String(value).padStart(2, "0")}
              </span>
              <span className="ml-1.5 text-sm text-white/75">{copy.units[index]}</span>
            </p>
          ))}
        </div>
      )}
      {TOTUM_RELEASE.out ? (
        <a className="text-sm underline underline-offset-4" href={lang === "it" ? "/it/totum/download/" : "/totum/download/"}>{copy.download}</a>
      ) : (
        <p className="tf-note w-full text-sm leading-relaxed text-white/75">{copy.note}</p>
      )}
    </div>
  );
}
