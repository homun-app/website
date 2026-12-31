import { useState } from "react";
import { Github, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { docsHref } from "@/lib/docs-links";
import { LINKS, type ProductId } from "@/data/homun-content";
import { ProductMascot } from "./Mascots";
import { EngrammaInstallButton } from "./EngrammaInstallButton";
import { DownloadLink } from "./DownloadLink";
import type { DownloadOffer } from "@/lib/downloads";
import { detectPlatform } from "../../../scripts/downloads.mjs";

const ACTIVE_NAV = {
  homun: "bg-primary-soft text-foreground",
  engramma: "bg-brand-engramma text-primary-foreground",
  totum: "bg-brand-totum-bright text-foreground",
} as const;

const NAV_ITEMS = [
  { label: "Homun", to: "/" },
  { label: "Engramma", to: "/engramma" },
  { label: "Totum", to: "/totum" },
  { label: "Vision & Changelog", to: "/vision" },
  { label: "Docs", to: "/docs" },
] as const;

const PRODUCT_CTAS = {
  homun: { label: "Get Homun", mobileLabel: "Get Homun for your computer", href: LINKS.releases, repo: LINKS.repo, external: true },
  engramma: { label: "Get Engramma", mobileLabel: "Install Engramma", href: docsHref("engramma-install"), repo: "https://github.com/homun-app/engramma", external: false },
  totum: { label: "Join the beta", mobileLabel: "Join the Totum beta", href: "/totum/#totum-beta", repo: "https://github.com/homun-app/totum-daemon", external: false },
} as const;

// The Umami events of the header. The tracker is optional: a blocked, unavailable
// or not yet loaded one leaves every click exactly as it was.
function trackGetHomun(location: string) {
  window.umami?.track("get-homun", { location, platform: detectPlatform(navigator) });
}

function trackGithubStar(repo: string, location: string) {
  window.umami?.track("github-star", {
    repo: repo.replace(/^https?:\/\/github\.com\//, "").replace(/\/+$/, ""),
    location,
  });
}

export function productForPath(pathname: string): ProductId {
  const clean = pathname.replace(/\/+$/, "").replace(/^\/it(?=\/)/, "");
  if (clean === "/engramma" || clean.startsWith("/docs/engramma")) return "engramma";
  if (/^(\/docs)?\/totum(\/|$)/.test(clean)) return "totum";
  return "homun";
}

function isActive(to: string, pathname: string) {
  const clean = pathname.replace(/\/+$/, "").replace(/^\/it(?=\/)/, "") || "/";
  return clean === to || (to === "/totum" && clean.startsWith("/totum/")) || (to === "/docs" && clean.startsWith("/docs/"));
}

/**
 * The pathname comes from Astro at build time: the header has no client router. The offer
 * is the build-time Homun release, for the "Get Homun" download (see @/lib/downloads).
 */
export function SiteHeader({ pathname, offer, lang = "en", alternates }: { pathname: string; offer: DownloadOffer; lang?: "en" | "it"; alternates?: { en: string; it: string } }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const product = productForPath(pathname);
  const productLabel = product.charAt(0).toUpperCase() + product.slice(1);
  const italian = lang === "it";
  const cta = italian && product === "totum"
    ? { ...PRODUCT_CTAS.totum, label: "Iscriviti alla beta", mobileLabel: "Iscriviti alla beta di Totum", href: "/it/totum/#totum-beta" }
    : PRODUCT_CTAS[product];
  // Only Totum and the docs exist in Italian: the other links lead to the English pages.
  const hrefOf = (to: string) => `${italian && (to === "/totum" || to === "/docs") ? "/it" : ""}${to === "/" ? "" : to}/`;
  const labelOf = (item: (typeof NAV_ITEMS)[number]) => (italian && item.to === "/docs" ? "Guide" : item.label);
  const other = alternates && (italian ? { href: alternates.en, lang: "en", label: "English" } : { href: alternates.it, lang: "it", label: "Italiano" });

  return (
    <header className="sticky top-3 z-50 px-3" data-nav-product={product}>
      <div className="nav-surface mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 rounded-2xl px-4 sm:px-5">
        <a
          aria-label={`${productLabel} home`}
          className="nav-mark inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-foreground"
          href="/"
          onClick={() => setMobileOpen(false)}
        >
          <span className="mascot-swap inline-flex items-center gap-2.5" key={product}>
            <ProductMascot product={product} size={26} />
            <span>{product}</span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              className={`rounded-full px-3 py-2 font-mono text-[11px] uppercase tracking-wide transition-colors ${
                isActive(item.to, pathname)
                  ? ACTIVE_NAV[product]
                  : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"
              }`}
              href={hrefOf(item.to)}
              key={item.to}
            >
              {labelOf(item)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          {other ? <Button asChild size="sm" variant="ghost">
            <a href={other.href} hrefLang={other.lang} lang={other.lang}>{other.label}</a>
          </Button> : <Button asChild size="sm" variant="ghost">
            <a aria-label={`Star ${productLabel} on GitHub`} href={cta.repo} onClick={() => trackGithubStar(cta.repo, "navigation")} rel="noreferrer" target="_blank">
              <Github className="size-4" /> GitHub
            </a>
          </Button>}
          {product === "engramma" ? <EngrammaInstallButton /> : product === "homun" ? (
            <Button asChild size="sm" variant="signal">
              <DownloadLink label={cta.label} offer={offer} onDownload={() => trackGetHomun("navigation")} source="navigation" />
            </Button>
          ) : <Button asChild size="sm" variant="totum">
            <a href={cta.href} rel={cta.external ? "noreferrer" : undefined} target={cta.external ? "_blank" : undefined}>
              {cta.label}
            </a>
          </Button>}
        </div>

        <Button
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
          className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground md:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          type="button"
        >
          {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </Button>
      </div>

      {mobileOpen && (
        <div className="nav-surface mx-auto mt-2 max-w-7xl rounded-2xl bg-background px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                className={`rounded-lg px-3 py-2.5 font-mono text-xs uppercase tracking-wide ${isActive(item.to, pathname) ? ACTIVE_NAV[product] : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"}`}
                href={hrefOf(item.to)}
                key={item.to}
                onClick={() => setMobileOpen(false)}
              >
                {labelOf(item)}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
            {product === "engramma" ? <EngrammaInstallButton>{cta.mobileLabel}</EngrammaInstallButton> : product === "homun" ? (
              <Button asChild size="sm" variant="signal">
                <DownloadLink offer={offer} onDownload={() => trackGetHomun("navigation_mobile")} source="navigation" />
              </Button>
            ) : <Button asChild size="sm" variant="totum">
              <a href={cta.href} onClick={() => setMobileOpen(false)} rel={cta.external ? "noreferrer" : undefined} target={cta.external ? "_blank" : undefined}>
                {cta.mobileLabel}
              </a>
            </Button>}
            {other ? <Button asChild size="sm" variant="surface">
              <a href={other.href} hrefLang={other.lang} lang={other.lang}>{other.label}</a>
            </Button> : <Button asChild size="sm" variant="surface">
              <a href={cta.repo} onClick={() => trackGithubStar(cta.repo, "navigation_mobile")} rel="noreferrer" target="_blank">
                <Github className="size-3.5" /> Star on GitHub
              </a>
            </Button>}
          </div>
        </div>
      )}
    </header>
  );
}
