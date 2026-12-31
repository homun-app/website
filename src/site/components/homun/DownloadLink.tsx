import type { AnchorHTMLAttributes, ReactNode } from "react";
import { RELEASES_PAGE_URL, useDownloadClick, useDownloadOffer, type DownloadOffer } from "@/lib/downloads";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick" | "children"> & {
  offer: DownloadOffer;
  /** The analytics source of the click: hero, navigation, download_section. */
  source: "hero" | "navigation" | "download_section";
  /** A fixed label; without one the link says what it downloads ("Download the beta for macOS"). */
  label?: string;
  icon?: ReactNode;
  /** Called on click, before the download starts, for analytics: it must not change the click. */
  onDownload?: () => void;
};

/**
 * A Homun download link outside the hero: it fetches the installer that fits this
 * computer, or opens the releases page when none does. Works under <Button asChild>.
 */
export function DownloadLink({ offer: buildOffer, source, label, icon, onDownload, ...anchor }: Props) {
  const { label: offerLabel } = useDownloadOffer(buildOffer);
  const { busy, start } = useDownloadClick(buildOffer);
  return (
    <a
      {...anchor}
      aria-busy={busy || undefined}
      data-analytics-download-source={source}
      data-homun-download
      href={RELEASES_PAGE_URL}
      onClick={(event) => {
        onDownload?.();
        start(event);
      }}
    >
      {icon}
      {busy ? "Finding…" : (label ?? offerLabel)}
    </a>
  );
}
