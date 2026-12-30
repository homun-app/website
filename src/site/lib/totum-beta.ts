/**
 * The Totum beta list, without a server of our own.
 *
 * This site is static (nginx), so the browser calls one function of the Lovable Cloud
 * (Supabase) project, `join_totum_beta`, with the project's *publishable* key. That key is
 * meant to be public: the function checks the answers, adds the row and says nothing back,
 * not even that an address was already there.
 *
 * The function comes from docs/operations/totum-beta.sql: run its part 1 before this code
 * goes online, or every sign-up fails.
 */
const URL: string | undefined =
  import.meta.env.PUBLIC_TOTUM_WAITLIST_URL ?? "https://c--b63ba440-e609-4a92-bee1-eddc1fd8caeb-prod.lovable.cloud";
const KEY: string | undefined =
  import.meta.env.PUBLIC_TOTUM_WAITLIST_KEY ?? "sb_publishable_ytGyVY4DOR3snrqTLKoQdg_rY53EQga";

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

/** Same normalization the table's policy demands: trimmed, lower case, ≤ 254 chars. */
export function normalizeEmail(raw: string): string | null {
  const email = raw.trim().toLowerCase();
  if (email.length < 3 || email.length > 254) return null;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

export async function joinTotumBeta(request: BetaRequest, website: string): Promise<"saved" | "preview"> {
  // Honeypot: bots that fill the hidden field get a neutral success, nothing is stored.
  if (website) return "saved";
  if (!LIVE_HOSTS.includes(window.location.hostname)) return "preview";
  if (!URL || !KEY) throw new Error("Beta storage is not configured");

  const response = await fetch(`${URL}/rest/v1/rpc/join_totum_beta`, {
    method: "POST",
    headers: { apikey: KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      p_email: request.email,
      p_device: request.device,
      p_has_mac: request.hasMac,
      p_lang: request.lang,
      p_consent_version: CONSENT_VERSION,
    }),
  });

  if (response.ok) return "saved";
  throw new Error(`Beta insert failed (${response.status})`);
}
