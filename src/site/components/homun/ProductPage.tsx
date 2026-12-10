import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isExternalHref } from "@/lib/utils";
import type { ProductId } from "@/data/homun-content";
import { EngrammaInstallButton } from "./EngrammaInstallButton";

const ACCENT_CLASS = {
  homun: "text-brand-homun",
  engramma: "text-brand-engramma",
  totum: "text-brand-totum",
} as const;

export function ProductHero({
  product,
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  primaryAction,
  children,
}: {
  product: ProductId;
  eyebrow: string;
  title: ReactNode;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  /** Replaces the primary link, e.g. the Homun download that picks its installer. */
  primaryAction?: ReactNode;
  secondaryLabel?: string;
  secondaryHref?: string;
  children: ReactNode;
}) {
  return (
    <section className="hero-atmosphere page-top border-b border-border">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className={`font-mono text-[11px] uppercase tracking-[0.16em] ${ACCENT_CLASS[product]}`}>
            {eyebrow}
          </p>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.03] tracking-[-0.05em] text-foreground sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {primaryAction ?? (product === "engramma" ? <EngrammaInstallButton size="lg">Get Engramma</EngrammaInstallButton> : <Button asChild size="lg" variant={product === "totum" ? "totum" : "signal"}>
              <a href={primaryHref} rel={isExternalHref(primaryHref) ? "noreferrer" : undefined} target={isExternalHref(primaryHref) ? "_blank" : undefined}>
                {primaryLabel} {isExternalHref(primaryHref) ? <ArrowUpRight className="size-4" /> : <ArrowRight className="size-4" />}
              </a>
            </Button>)}
            {secondaryLabel && secondaryHref && (
              <Button asChild size="lg" variant="surface">
                <a href={secondaryHref} rel={isExternalHref(secondaryHref) ? "noreferrer" : undefined} target={isExternalHref(secondaryHref) ? "_blank" : undefined}>
                  {secondaryLabel} {isExternalHref(secondaryHref) ? <ArrowUpRight className="size-4" /> : <ArrowRight className="size-4" />}
                </a>
              </Button>
            )}
          </div>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold text-foreground sm:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>}
    </div>
  );
}

export function PageCta({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  product = "homun",
  primaryAction,
}: {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  product?: ProductId;
  /** Replaces the primary link, e.g. the Homun download that picks its installer. */
  primaryAction?: ReactNode;
}) {
  return (
    <section className="border-t border-border bg-surface-1/60 px-4 py-20 sm:px-6 sm:py-24">
      <div className="panel-surface closing-atmosphere mx-auto max-w-6xl rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-16">
        <h2 className="mx-auto max-w-2xl text-3xl font-semibold text-foreground sm:text-5xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">{description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {primaryAction ?? (product === "engramma" ? <EngrammaInstallButton size="lg">Get Engramma</EngrammaInstallButton> : <Button asChild size="lg" variant={product === "totum" ? "totum" : "signal"}>
            <a href={primaryHref} rel={isExternalHref(primaryHref) ? "noreferrer" : undefined} target={isExternalHref(primaryHref) ? "_blank" : undefined}>{primaryLabel}</a>
          </Button>)}
          {secondaryLabel && secondaryHref && (
            <Button asChild size="lg" variant="surface">
              <a href={secondaryHref} rel={isExternalHref(secondaryHref) ? "noreferrer" : undefined} target={isExternalHref(secondaryHref) ? "_blank" : undefined}>{secondaryLabel}</a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
