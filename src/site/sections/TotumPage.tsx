/**
 * /totum/ and /it/totum/, split at the islands (see src/pages/totum.astro). The words are in
 * data/totum-content.ts, the date in data/totum-release.mjs, the media in public/totum/.
 */
import { useEffect, useRef } from "react";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TotumCountdown } from "@/components/homun/TotumCountdown";
import { TOTUM_AGENTS, TOTUM_COPY, type Lang } from "@/data/totum-content";

const shot = (name: string, lang: Lang) => `/totum/app/${name}-${lang}.webp`;
export const totumDocs = (lang: Lang, page = "") => `${lang === "it" ? "/it" : ""}/docs/totum/${page}`;

function Intro({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-medium text-brand-totum">{eyebrow}</p>
      <h2 className="mt-2 text-balance text-3xl font-semibold text-foreground sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{text}</p>}
    </div>
  );
}

function MoreLink({ href, children }: { href: string; children: string }) {
  return (
    <a className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground underline decoration-brand-totum decoration-2 underline-offset-4 hover:text-brand-totum" href={href}>
      {children} <ArrowRight className="size-4" />
    </a>
  );
}

/** Hydrated: the countdown. */
export function TotumHero({ lang }: { lang: Lang }) {
  const copy = TOTUM_COPY[lang].hero;
  return (
    <section className="hero-atmosphere border-b border-border pb-16 pt-14 sm:pb-20 sm:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-6">
          <p className="text-sm font-medium text-brand-totum">{copy.eyebrow}</p>
          <h1 className="mt-4 text-5xl font-semibold leading-[1.03] tracking-[-0.05em] text-foreground sm:text-6xl">
            {copy.title}
            <span className="block text-brand-totum">{copy.accent}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{copy.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="totum"><a href="#totum-beta">{copy.beta} <ArrowRight /></a></Button>
            <Button asChild size="lg" variant="surface"><a href={totumDocs(lang)}>{copy.docs}</a></Button>
          </div>
          <div className="mt-10 max-w-md"><TotumCountdown lang={lang} /></div>
        </div>
        <div className="mx-auto grid w-full max-w-md grid-cols-2 items-start gap-4 lg:col-span-6 lg:max-w-none">
          <img alt={copy.homeAlt} className="w-full rounded-[1.75rem] border border-border-strong shadow-[var(--shadow-panel)]" fetchPriority="high" height={1488} src={shot("home", lang)} width={750} />
          <img alt={copy.permissionAlt} className="mt-14 w-full rounded-[1.75rem] shadow-[var(--shadow-panel)]" height={1488} src={shot("permission", lang)} width={750} />
        </div>
      </div>
    </section>
  );
}

/** The file is ours, so watching it contacts nobody and sets no cookie. */
export function TotumVideo({ lang }: { lang: Lang }) {
  const copy = TOTUM_COPY[lang].video;
  return (
    <section className="border-b border-border bg-surface-1 py-20 sm:py-24" id="totum-video">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Intro eyebrow={copy.eyebrow} text={copy.text} title={copy.title} />
        <video aria-label={copy.label} className="mt-10 aspect-video w-full rounded-3xl bg-foreground" controls height={1080} muted playsInline poster={`/totum/app/poster-${lang}.webp`} preload="none" src={`/totum/app/intro-${lang}.mp4`} width={1920} />
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">{copy.note}</p>
      </div>
    </section>
  );
}

export function TotumUses({ lang }: { lang: Lang }) {
  const copy = TOTUM_COPY[lang].uses;
  return (
    <section className="py-20 sm:py-24" id="totum-features">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Intro eyebrow={copy.eyebrow} text={copy.sample} title={copy.title} />
        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {copy.items.map((item) => (
            <article className="flex flex-col" key={item.image}>
              <div className="flex h-[26rem] justify-center overflow-hidden rounded-3xl bg-surface-2 px-6 pt-6 sm:px-5">
                {item.image === "flip" ? (
                  <img alt={item.alt} className="h-auto w-full max-w-64 self-center pb-6" height={736} loading="lazy" src={shot("flip", lang)} width={666} />
                ) : (
                  <img alt={item.alt} className={`h-full w-full max-w-64 rounded-t-2xl object-cover ${item.image === "question" ? "object-top" : "object-[50%_85%]"}`} height={1488} loading="lazy" src={shot(item.image, lang)} width={750} />
                )}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TotumAgents({ lang }: { lang: Lang }) {
  const copy = TOTUM_COPY[lang].agents;
  const mark = (can: "yes" | "no" | "own") => (
    <>
      <span className="sr-only">{copy.can[can]}</span>
      {can === "no" ? <Minus aria-hidden="true" className="size-4 text-muted-foreground/60" /> : <Check aria-hidden="true" className="size-5 text-brand-totum" />}
    </>
  );
  return (
    <section className="border-y border-border bg-surface-1 py-20 sm:py-24" id="totum-agents">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Intro eyebrow={copy.eyebrow} text={copy.text} title={copy.title} />
        <table className="mt-10 hidden w-full border-collapse text-left text-sm md:table">
          <thead>
            <tr className="border-b border-border-strong text-muted-foreground">
              <th className="py-3 pr-4 font-medium" scope="col">{copy.name}</th>
              {copy.columns.map((column) => <th className="w-28 px-2 py-3 font-medium" key={column} scope="col">{column}</th>)}
            </tr>
          </thead>
          <tbody>
            {TOTUM_AGENTS.map((agent) => (
              <tr className="border-b border-border align-top" key={agent.name}>
                <th className="py-4 pr-6 text-left font-normal" scope="row">
                  <span className="block text-base font-semibold text-foreground">{agent.name}</span>
                  <span className="mt-1 block max-w-md leading-relaxed text-muted-foreground">{agent.note[lang]}</span>
                </th>
                {agent.can.map((can, index) => <td className="px-2 py-4" key={copy.columns[index]}>{mark(can)}{can === "own" && <span aria-hidden="true" className="mt-1 block text-xs leading-snug text-muted-foreground">{copy.can.own}</span>}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="mt-8 divide-y divide-border border-y border-border md:hidden">
          {TOTUM_AGENTS.map((agent) => (
            <li className="py-4" key={agent.name}>
              <h3 className="text-base font-semibold text-foreground">{agent.name}</h3>
              <p className="mt-1 text-sm font-medium text-brand-totum">{copy.columns.filter((_, index) => agent.can[index] !== "no").join(" · ")}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{agent.note[lang]}</p>
            </li>
          ))}
        </ul>
        <MoreLink href={totumDocs(lang, "agents/")}>{copy.more}</MoreLink>
      </div>
    </section>
  );
}

function Facts({ items }: { items: { title: string; text: string }[] }) {
  return (
    <dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
      {items.map((item) => (
        <div className="border-t border-border-strong pt-4" key={item.title}>
          <dt className="font-display text-lg font-semibold tracking-tight text-foreground">{item.title}</dt>
          <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function TotumFacts({ lang }: { lang: Lang }) {
  const copy = TOTUM_COPY[lang];
  return (
    <>
      <section className="py-20 sm:py-24" id="totum-private">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Intro eyebrow={copy.private.eyebrow} title={copy.private.title} />
          <Facts items={copy.private.items} />
          <MoreLink href={`/totum/privacy/#${lang}`}>{copy.private.link}</MoreLink>
        </div>
      </section>
      <section className="border-t border-border bg-surface-1 py-20 sm:py-24" data-changelog-system="totum" id="totum-changelog">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Intro eyebrow={copy.news.eyebrow} title={copy.news.title} />
          <Facts items={copy.news.items} />
          <MoreLink href="/vision/?system=totum#changelog">{copy.news.link}</MoreLink>
        </div>
      </section>
      <section className="border-t border-border py-20 sm:py-24" id="totum-needs">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Intro eyebrow={copy.know.eyebrow} title={copy.know.title} />
          <Facts items={copy.know.items} />
          <MoreLink href={totumDocs(lang)}>{copy.know.link}</MoreLink>
        </div>
      </section>
    </>
  );
}

/** Hydrated: the video plays only for people who do not ask for less motion. */
export function TotumConcept({ lang }: { lang: Lang }) {
  const copy = TOTUM_COPY[lang].concept;
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => (reduce.matches ? video.current?.pause() : void video.current?.play().catch(() => undefined));
    apply();
    reduce.addEventListener("change", apply);
    return () => reduce.removeEventListener("change", apply);
  }, []);
  return (
    <section className="border-t border-border bg-surface-1 py-20 sm:py-24" id="totum-hardware">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5"><Intro eyebrow={copy.eyebrow} text={copy.text} title={copy.title} /></div>
        <figure className="lg:col-span-7">
          <video aria-label={copy.label} className="aspect-video w-full rounded-3xl object-cover" loop muted playsInline poster="/totum/totum-hardware-assembled.png" preload="none" ref={video} src="/totum/totum-hardware-assembly.mp4" />
          <figcaption className="mt-3 text-sm text-muted-foreground">{copy.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
