import { ArrowUpRight } from "lucide-react";
import { LINKS } from "@/data/homun-content";
import { ProductMascot } from "./Mascots";

const ITALIAN: Record<string, string> = {
  "Open-source, local-first AI agents with shared memory and human approvals.": "Agenti AI open source sul tuo computer, con memoria condivisa e approvazioni umane.",
  Products: "Prodotti",
  Project: "Progetto",
  Docs: "Guide",
  "Homun release archive": "Archivio versioni di Homun",
  "All releases": "Tutte le versioni",
  "Suggest a feature": "Proponi una funzione",
  "Local-first · Human approvals": "Sul tuo computer · Decidi tu",
};

export function SiteFooter({ lang = "en" }: { lang?: "en" | "it" }) {
  const t = (text: string) => (lang === "it" ? (ITALIAN[text] ?? text) : text);
  const root = lang === "it" ? "/it" : "";
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <a className="inline-flex items-center gap-2 text-base font-semibold text-foreground" href="/">
              <ProductMascot product="homun" size={24} /> Homun
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t("Open-source, local-first AI agents with shared memory and human approvals.")}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm sm:grid-cols-3">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{t("Products")}</span>
              <a className="text-muted-foreground hover:text-foreground" href="/">Homun</a>
              <a className="text-muted-foreground hover:text-foreground" href="/engramma/">Engramma</a>
              <a className="text-muted-foreground hover:text-foreground" href={`${root}/totum/`}>Totum</a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{t("Project")}</span>
              <a className="text-muted-foreground hover:text-foreground" href="/vision/">Vision &amp; Changelog</a>
              <a className="text-muted-foreground hover:text-foreground" href={`${root}/docs/`}>{t("Docs")}</a>
              <a className="text-muted-foreground hover:text-foreground" href="/changelog/">{t("Homun release archive")}</a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Open source</span>
              <a className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground" href={LINKS.repo} rel="noreferrer" target="_blank">
                GitHub <ArrowUpRight className="size-3" />
              </a>
              <a className="text-muted-foreground hover:text-foreground" data-analytics-download-source="footer" href={LINKS.releases} rel="noreferrer" target="_blank">{t("All releases")}</a>
              <a className="text-muted-foreground hover:text-foreground" href={LINKS.coreIssue} rel="noreferrer" target="_blank">{t("Suggest a feature")}</a>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-5 font-mono text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          {/* Not in the Lovable design: the site uses Umami analytics, so every page
              links its privacy notice, and the license mention links its text.
              It names Homun: the footer is also on the pages of Engramma and Totum, which have their own. */}
          <span>
            Homun, open source · <a className="hover:text-foreground" href={`${root}/license/`}>AGPL-3.0</a> ·{" "}
            <a className="hover:text-foreground" href={`${root}/privacy/`}>Privacy</a>
          </span>
          <span>{t("Local-first · Human approvals")}</span>
        </div>
      </div>
    </footer>
  );
}
