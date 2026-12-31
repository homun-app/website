/**
 * The Homun download, for the React islands. Every decision (which release is on offer,
 * which installer fits this computer, what a button may promise) stays in
 * src/scripts/downloads.mjs, which its own test covers; this file only gives it hooks.
 *
 * The offer arrives twice: at build time as a prop (from src/data/releases.json, so the
 * HTML already says "macOS beta · Apple Silicon"), then live from the GitHub API once the
 * visitor's platform is known, which can only know more (a stable release, a Windows build).
 */
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import {
  RELEASES_PAGE_URL,
  SITE_URL,
  detectPlatform,
  downloadLabel,
  loadCurrentOffer,
  platformBadge,
  platformRequirement,
  resolveDownloadPlan,
} from "../../scripts/downloads.mjs";
import { copyText } from "../../scripts/clipboard.mjs";

export { RELEASES_PAGE_URL, SITE_URL };

export type Platform = "macos" | "windows" | "linux";
export type DetectedPlatform = Platform | "unknown";

export type DownloadOffer = {
  release: { tag_name: string } | null;
  channel: "beta" | "stable" | null;
  installers: Record<Platform, { name: string; browser_download_url: string }[]>;
  available: Record<Platform, boolean>;
  macArch: "arm64" | "x64" | "universal" | null;
};

export const PLATFORMS: { platform: Platform; label: string }[] = [
  { platform: "macos", label: "macOS" },
  { platform: "windows", label: "Windows" },
  { platform: "linux", label: "Linux" },
];

/** What a platform chip says: its badge ("beta", "not yet") and which machines it fits. */
export function platformChips(offer: DownloadOffer) {
  return PLATFORMS.map(({ platform, label }) => ({
    platform,
    label,
    available: offer.available[platform],
    badge: platformBadge(platform, offer) as "beta" | "not yet" | null,
    requirement: platformRequirement(platform, offer) as string | null,
  }));
}

/**
 * The offer and the visitor's platform. On the server and on the first client render the
 * platform is null and the label generic, so hydration matches the static HTML.
 */
export function useDownloadOffer(buildOffer: DownloadOffer) {
  const [offer, setOffer] = useState(buildOffer);
  const [platform, setPlatform] = useState<DetectedPlatform | null>(null);

  useEffect(() => {
    const detected = detectPlatform(navigator) as DetectedPlatform;
    setPlatform(detected);
    // A phone cannot run an installer: no request on its behalf.
    if (detected === "unknown") return;
    let active = true;
    // loadCurrentOffer shares one request between every button of the page.
    loadCurrentOffer()
      .then((live: DownloadOffer) => active && setOffer(live))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const label = platform === null ? downloadLabel("unknown") : downloadLabel(platform, offer);
  return { offer, platform, label: label as string };
}

/**
 * The click of a download control. `onChoose` opens the chooser of the control, when it
 * has one: a phone or an unknown system goes there without touching the network, and so
 * does an Intel Mac while the beta ships an arm64 installer only. Without a chooser the
 * releases page is the answer. GitHub refuses an address after 60 questions in an hour, which
 * an office can reach: then the release the site was built with is the one to download.
 */
export function useDownloadClick(buildOffer: DownloadOffer, onChoose?: () => void) {
  const [busy, setBusy] = useState(false);

  const start = useCallback(
    async (event: MouseEvent<HTMLElement>, platform?: Platform) => {
      event.preventDefault();
      if (busy) return;
      const target = platform ?? (detectPlatform(navigator) as DetectedPlatform);
      if (target === "unknown" && onChoose) {
        onChoose();
        return;
      }
      setBusy(true);
      try {
        const offer = await loadCurrentOffer().catch(() => buildOffer);
        const plan = await resolveDownloadPlan(target, offer, navigator);
        if (plan.kind === "installer") window.location.assign(plan.asset?.browser_download_url ?? RELEASES_PAGE_URL);
        else if (onChoose && !platform) onChoose();
        else window.location.assign(RELEASES_PAGE_URL);
      } catch {
        window.location.assign(RELEASES_PAGE_URL);
      } finally {
        setBusy(false);
      }
    },
    [buildOffer, busy, onChoose],
  );

  return { busy, start };
}

/** Phone or unknown system: share the site to open it on a computer, or copy its link. */
export async function shareSiteLink(): Promise<"shared" | "copied" | "failed"> {
  try {
    if (typeof navigator.share === "function") {
      await navigator.share({ url: SITE_URL });
      return "shared";
    }
    return (await copyText(SITE_URL)) ? "copied" : "failed";
  } catch (error) {
    // Closing the share sheet is a choice, not a failure.
    return error instanceof DOMException && error.name === "AbortError" ? "shared" : "failed";
  }
}
