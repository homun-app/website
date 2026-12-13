import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProductId } from "@/data/homun-content";
import { CHANGELOG_ENTRIES, CHANGELOG_PAGES, PRODUCT_CHANGELOGS } from "@/data/vision-changelog-content";
import { ProductMascot } from "./Mascots";

const PRODUCT_STYLES: Record<ProductId, { text: string; bar: string }> = {
  homun: {
    text: "text-brand-homun",
    bar: "bg-brand-homun",
  },
  engramma: {
    text: "text-brand-engramma",
    bar: "bg-brand-engramma",
  },
  totum: {
    text: "text-brand-totum",
    bar: "bg-brand-totum",
  },
};

export function ProductChangelog({ product }: { product: ProductId }) {
  const spec = PRODUCT_CHANGELOGS[product];
  const style = PRODUCT_STYLES[product];
  const recentEntries = CHANGELOG_ENTRIES.filter((entry) => entry.product === product).slice(0, 3);
  const productName = product.charAt(0).toUpperCase() + product.slice(1);

  return (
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
                    className={`inline-flex items-center gap-1 font-mono text-xs font-medium hover:underline ${style.text}`}
                    href={entry.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {entry.status === "Milestone" ? "Source" : "Release notes"} <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
