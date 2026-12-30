/**
 * The Totum beta list, on our own PocketBase.
 *
 * The browser only talks to this site: nginx/default.conf passes /api/totum/beta to
 * PocketBase over the server's private network. What happens there is in
 * server/pocketbase/totum-beta.pb.js, which answers the same to a new and to a known address.
 */
import { trackEvent } from "../../scripts/analytics.mjs";

/** Only the real site writes to the real list: a preview says that nothing was saved. */
const LIVE_HOSTS = ["homun.app", "www.homun.app"];

/** Which wording of the consent the person saw. Change it whenever that sentence changes. */
export const CONSENT_VERSION = "2026-12-30";

export const DEVICES = ["android", "android-foldable", "iphone"] as const;

export interface BetaRequest {
  email: string;
  device: (typeof DEVICES)[number];
  hasMac: boolean;
  lang: "en" | "it";
}

/** Same normalization as the server: trimmed, lower case, ≤ 254 chars. */
export function normalizeEmail(raw: string): string | null {
  const email = raw.trim().toLowerCase();
  if (email.length < 3 || email.length > 254) return null;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

export async function joinTotumBeta(request: BetaRequest, website: string): Promise<"saved" | "preview"> {
  // Honeypot: bots that fill the hidden field get a neutral success, nothing is stored.
  if (website) return "saved";
  if (!LIVE_HOSTS.includes(window.location.hostname)) return "preview";

  const response = await fetch("/api/totum/beta", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: request.email,
      device: request.device,
      has_mac: request.hasMac,
      lang: request.lang,
      consent_version: CONSENT_VERSION,
    }),
  });

  if (response.ok) {
    // Only that it happened: the event carries none of the answers.
    trackEvent("totum_beta_signup");
    return "saved";
  }
  throw new Error(`Beta insert failed (${response.status})`);
}
