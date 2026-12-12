import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProductId } from "@/data/homun-content";
import { CHANGELOG_ENTRIES, CHANGELOG_PAGES, PRODUCT_DIRECTIONS } from "@/data/vision-changelog-content";
import { ProductMascot } from "./Mascots";

const PRODUCT_STYLES: Record<
  ProductId,
  {
    text: string;
    bar: string;
    nowSurface: string;
    pill: string;
    dot: string;
  }
> = {
  homun: {
    text: "text-brand-homun",
    bar: "bg-brand-homun",
    nowSurface: "border-brand-homun/30 bg-brand-homun/[0.04]",
    pill: "bg-primary-soft text-foreground",
    dot: "bg-brand-homun",
  },
  engramma: {
    text: "text-brand-engramma",
    bar: "bg-brand-engramma",
    nowSurface: "border-brand-engramma/30 bg-brand-engramma/[0.04]",
    pill: "bg-brand-engramma/12 text-brand-engramma",
    dot: "bg-brand-engramma",
  },
  totum: {
    text: "text-brand-totum",
    bar: "bg-brand-totum",
    nowSurface: "border-brand-totum/35 bg-brand-totum-bright/15",
    pill: "bg-brand-totum-bright text-foreground",
    dot: "bg-brand-totum",
  },
};

export function ProductDirectionAndChangelog({
  product,
  children,
}: {
  product: ProductId;
  children?: ReactNode;
}) {
  const spec = PRODUCT_DIRECTIONS[product];
  const style = PRODUCT_STYLES[product];
  const recentEntries = CHANGELOG_ENTRIES.filter((entry) => entry.product === product).slice(0, 3);
  const productName = product.charAt(0).toUpperCase() + product.slice(1);

  return (
    <>
      <section className="border-t border-border bg-background py-24 sm:py-28" id={spec.sectionId}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className={`font-mono text-xs font-medium uppercase tracking-[0.16em] ${style.text}`}>{spec.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-semibold text-foreground sm:text-5xl">{spec.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{spec.description}</p>
            </div>
            <Button asChild size="sm" variant="surface">
              <a href="/vision/">
                Vision &amp; Changelog <ArrowRight className="size-3.5" />
              </a>
            </Button>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <article className={`panel-surface flex flex-col overflow-hidden rounded-3xl border lg:col-span-5 ${style.nowSurface}`}>
              <div className={`h-1.5 w-full ${style.bar}`} />
              <div className="flex flex-1 flex-col p-7 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${style.pill}`}>
                    <span aria-hidden="true" className={`size-1.5 rounded-full ${style.dot}`} />
                    Now
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">{spec.now.badge}</span>
                </div>

                <h3 className="mt-6 text-2xl font-semibold leading-tight text-foreground sm:text-3xl">
                  {spec.now.title}
                </h3>
                <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {spec.now.description}
                </p>

                {spec.now.steps && (
                  <ol className="mt-6 grid grid-cols-4 gap-2">
                    {spec.now.steps.map((step, index) => (
                      <li className="rounded-xl border border-border bg-card px-1.5 py-2.5 text-center" key={step}>
                        <span className={`font-mono text-[10px] ${style.text}`}>0{index + 1}</span>
                        <p className="mt-0.5 text-xs font-semibold text-foreground">{step}</p>
                      </li>
                    ))}
                  </ol>
                )}

                <ul className="mt-6 flex-1 space-y-2.5 border-t border-border pt-5">
                  {spec.now.highlights.map((item) => (
                    <li className="flex gap-2.5 text-sm leading-relaxed text-foreground" key={item}>
                      <Check className={`mt-1 size-3.5 shrink-0 ${style.text}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {spec.now.href && (
                  <a
                    className={`mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-medium hover:underline ${style.text}`}
                    href={spec.now.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {spec.now.hrefLabel ?? "Read details"} <ArrowUpRight className="size-3.5" />
                  </a>
                )}
              </div>
            </article>

            <div className="panel-surface flex flex-col rounded-3xl p-7 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                <span className={`font-mono text-xs font-semibold uppercase tracking-[0.16em] ${style.text}`}>
                  Next · What we want to build
                </span>
                <span className="shrink-0 font-mono text-[11px] text-muted-foreground">{spec.next.length} priorities</span>
              </div>

              <ol className="flex-1 divide-y divide-border">
                {spec.next.map((item, index) => (
                  <li className="py-5 first:pt-5 last:pb-0" key={item.title}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        0{index + 1} · {item.tag}
                      </span>
                      {item.href && (
                        <a
                          className={`inline-flex items-center gap-1 font-mono text-[11px] hover:underline ${style.text}`}
                          href={item.href}
                          rel="noreferrer"
                          target="_blank"
                        >
                          Details <ArrowUpRight className="size-3" />
                        </a>
                      )}
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-foreground sm:text-xl">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {children}
        </div>
      </section>

      <section className="border-t border-border bg-surface-1/60 py-24 sm:py-28" id={`${product}-changelog`}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className={`font-mono text-xs font-medium uppercase tracking-[0.16em] ${style.text}`}>{productName} changelog</p>
              <h2 className="mt-3 text-3xl font-semibold text-foreground sm:text-5xl">{spec.changelogTitle}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{spec.changelogDescription}</p>
            </div>
            <Button asChild size="sm" variant="surface">
              <a href={CHANGELOG_PAGES[product] ?? `/vision/?system=${product}#changelog`}>
                Full {productName} changelog <ArrowRight className="size-3.5" />
              </a>
            </Button>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {recentEntries.map((entry) => (
              <article className="panel-surface flex flex-col overflow-hidden rounded-2xl" key={entry.id} data-changelog-system={entry.product}>
                <div className={`h-[2px] w-full ${style.bar}`} />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <ProductMascot product={product} size={20} />
                      <span className={`font-mono text-xs font-semibold ${style.text}`}>{entry.version}</span>
                    </div>
                    <span className="font-mono text-[11px] text-muted-foreground">{entry.date}</span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground">{entry.title}</h3>
                  {entry.summary && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{entry.summary}</p>}

                  {entry.highlights.length > 0 && <ul className="mt-4 flex-1 space-y-2 border-t border-border pt-4">
                    {entry.highlights.slice(0, 2).map((point) => (
                      <li className="flex gap-2 text-xs leading-relaxed text-foreground" key={point}>
                        <Check className={`mt-0.5 size-3.5 shrink-0 ${style.text}`} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>}

                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {entry.status}
                    </span>
                    <a
                      className={`inline-flex items-center gap-1 font-mono text-[11px] font-medium hover:underline ${style.text}`}
                      href={entry.href}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {entry.status === "Milestone" ? "Source" : "Release notes"} <ArrowUpRight className="size-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
